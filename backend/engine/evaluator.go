package engine

import (
	"archive/tar"
	"bytes"
	"context"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os/exec"
	"regexp"
	"strconv"
	"strings"
	"syscall"
	"time"
)

// DockerBin is the docker CLI the engine shells out to. Tests point it at a stub.
var DockerBin = "docker"

const (
	maxOutputBytes = 64 * 1024 // 64 KB output cap

	// sandboxRoot is a tmpfs mounted inside each worker container
	// (see backend/scripts/start-workers.sh). Each job gets its own
	// /sandbox/<job_id> directory, removed when the job finishes.
	sandboxRoot = "/sandbox"

	// In-container limits, enforced with `timeout -s KILL` so a runaway
	// process is killed inside the container, not just the docker CLI.
	compileLimit = 3 * time.Second
	simLimit     = 5 * time.Second
	synthLimit   = 5 * time.Second

	// hostGrace is how long past the in-container limit the Go side waits
	// before giving up on `docker exec` itself and restarting the worker.
	hostGrace = 3 * time.Second

	// passMarker is what problem testbenches print on success. It is
	// replaced with a per-job random token before the testbench is run.
	passMarker = "LEETVARI_PASS"

	// killedExitCode is what `timeout -s KILL` (and the OOM killer) produce.
	killedExitCode = 128 + 9
)

var validWorkerName = regexp.MustCompile(`^[a-zA-Z0-9_-]+$`)

// forbiddenTasks are system tasks a submitted design may not use: file and
// process access, simulation control and plusarg probing belong to the testbench.
var forbiddenTasks = []string{
	"$fopen", "$fclose", "$fread", "$fscanf", "$fgets", "$fgetc", "$ungetc",
	"$fseek", "$ftell", "$rewind", "$fwrite", "$fdisplay", "$fstrobe", "$fmonitor", "$fflush",
	"$readmemh", "$readmemb", "$writememh", "$writememb",
	"$system", "$finish", "$stop",
	"$value$plusargs", "$test$plusargs",
}

var forbiddenTaskRe = func() *regexp.Regexp {
	quoted := make([]string, len(forbiddenTasks))
	for i, t := range forbiddenTasks {
		quoted[i] = regexp.QuoteMeta(t)
	}
	// A system task name ends where identifier characters end.
	return regexp.MustCompile(`(` + strings.Join(quoted, "|") + `)(?:[^A-Za-z0-9_$]|$)`)
}()

var includeRe = regexp.MustCompile("`\\s*include\\b")

type Result struct {
	Status  string `json:"status"`
	Output  string `json:"output"`
	Error   string `json:"error,omitempty"`
	Metrics Metric `json:"metrics,omitempty"`
}

type Metric struct {
	Number_of_wires            int `json:"number_of_wires"`
	Number_of_wire_bits        int `json:"number_of_wire_bits"`
	Number_of_public_wires     int `json:"number_of_public_wires"`
	Number_of_public_wire_bits int `json:"number_of_public_wire_bits"`
	Number_of_memories         int `json:"number_of_memories"`
	Number_of_memory_bits      int `json:"number_of_memory_bits"`
	Number_of_processes        int `json:"number_of_processes"`
	Number_of_cells            int `json:"number_of_cells"`
}

type YosysJSON struct {
	Design struct {
		NumWires       int `json:"num_wires"`
		NumWireBits    int `json:"num_wire_bits"`
		NumPubWires    int `json:"num_pub_wires"`
		NumPubWireBits int `json:"num_pub_wire_bits"`
		NumMemories    int `json:"num_memories"`
		NumMemoryBits  int `json:"num_memory_bits"`
		NumProcesses   int `json:"num_processes"`
		NumCells       int `json:"num_cells"`
	} `json:"design"`
}

// ── job workspace ─────────────────────────────────────────────────────────

// job is one submission's private directory inside a worker's tmpfs.
type job struct {
	worker string
	id     string
}

func (j job) dir() string { return sandboxRoot + "/" + j.id }

// execResult is the outcome of one `docker exec`.
type execResult struct {
	stdout   string
	stderr   string
	exitCode int
	elapsed  time.Duration
	hostKill bool // the Go-side backstop fired: docker exec itself hung
}

func randomHex(nBytes int) (string, error) {
	b := make([]byte, nBytes)
	if _, err := rand.Read(b); err != nil {
		return "", err
	}
	return hex.EncodeToString(b), nil
}

// newJob uploads files into a fresh /sandbox/<job_id> on the worker.
func newJob(worker string, files map[string]string) (job, error) {
	if !validWorkerName.MatchString(worker) {
		return job{}, errors.New("invalid worker name")
	}
	id, err := randomHex(16)
	if err != nil {
		return job{}, err
	}
	j := job{worker: worker, id: id}

	archive, err := buildJobTar(id, files)
	if err != nil {
		return job{}, err
	}
	// tar is extracted by the container's own unprivileged user, straight into its tmpfs.
	res := dockerExec(worker, sandboxRoot, archive, 5*time.Second, "tar", "-x", "-f", "-", "-C", sandboxRoot)
	if res.exitCode != 0 {
		j.cleanup()
		return job{}, fmt.Errorf("upload to worker failed: %s", strings.TrimSpace(res.stderr))
	}
	return j, nil
}

// cleanup removes the job directory. Safe to call from defer.
func (j job) cleanup() {
	dockerExec(j.worker, sandboxRoot, nil, 5*time.Second, "rm", "-rf", "--", j.dir())
}

// run executes argv inside the job directory under `timeout -s KILL limit`.
func (j job) run(limit time.Duration, argv ...string) execResult {
	secs := strconv.FormatFloat(limit.Seconds(), 'f', -1, 64)
	full := append([]string{"timeout", "-s", "KILL", secs}, argv...)
	res := dockerExec(j.worker, j.dir(), nil, limit+hostGrace, full...)
	if res.hostKill {
		// The in-container timeout should always fire first. If docker exec
		// itself hung, restart the worker: that kills everything in it and
		// wipes its tmpfs.
		restartWorker(j.worker)
	}
	return res
}

// timedOut reports whether the command was killed for running past limit.
func (r execResult) timedOut(limit time.Duration) bool {
	return r.hostKill || (r.exitCode == killedExitCode && r.elapsed >= limit)
}

// killed reports a SIGKILL; before the time limit that means the OOM killer.
func (r execResult) killed() bool {
	return r.exitCode == killedExitCode
}

func dockerExec(worker, workdir string, stdin []byte, deadline time.Duration, argv ...string) execResult {
	ctx, cancel := context.WithTimeout(context.Background(), deadline)
	defer cancel()

	args := []string{"exec"}
	if stdin != nil {
		args = append(args, "-i")
	}
	args = append(args, "-w", workdir, worker)
	args = append(args, argv...)

	cmd := exec.CommandContext(ctx, DockerBin, args...)
	if stdin != nil {
		cmd.Stdin = bytes.NewReader(stdin)
	}
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &limitedWriter{buf: &stdout, limit: maxOutputBytes}
	cmd.Stderr = &limitedWriter{buf: &stderr, limit: maxOutputBytes}

	start := time.Now()
	err := cmd.Run()
	res := execResult{stdout: stdout.String(), stderr: stderr.String(), elapsed: time.Since(start)}

	var exitErr *exec.ExitError
	switch {
	case ctx.Err() == context.DeadlineExceeded:
		res.hostKill = true
		res.exitCode = -1
	case errors.As(err, &exitErr):
		res.exitCode = exitErr.ExitCode()
		// `timeout -s KILL` signals its whole process group, itself included.
		// Report death by signal as 128+signal, as a shell (and docker) does.
		if ws, ok := exitErr.Sys().(syscall.WaitStatus); ok && ws.Signaled() {
			res.exitCode = 128 + int(ws.Signal())
		}
	case err != nil:
		res.exitCode = -1
		res.stderr += err.Error()
	}
	return res
}

func restartWorker(worker string) {
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	_ = exec.CommandContext(ctx, DockerBin, "restart", "-t", "0", worker).Run()
}

func buildJobTar(id string, files map[string]string) ([]byte, error) {
	var buf bytes.Buffer
	tw := tar.NewWriter(&buf)
	now := time.Now()
	if err := tw.WriteHeader(&tar.Header{Name: id + "/", Typeflag: tar.TypeDir, Mode: 0o700, ModTime: now}); err != nil {
		return nil, err
	}
	for name, content := range files {
		hdr := &tar.Header{Name: id + "/" + name, Typeflag: tar.TypeReg, Mode: 0o600, Size: int64(len(content)), ModTime: now}
		if err := tw.WriteHeader(hdr); err != nil {
			return nil, err
		}
		if _, err := tw.Write([]byte(content)); err != nil {
			return nil, err
		}
	}
	if err := tw.Close(); err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}

// ── anti-cheat ────────────────────────────────────────────────────────────

func newPassToken() (string, error) {
	h, err := randomHex(16)
	if err != nil {
		return "", err
	}
	return "LV_PASS_" + h, nil
}

// injectPassToken swaps the testbench's pass marker for this job's token, so
// a design that prints the well-known marker itself cannot fake a pass.
func injectPassToken(testbench, token string) (string, error) {
	if !strings.Contains(testbench, passMarker) {
		return "", errors.New("testbench does not print " + passMarker)
	}
	return strings.ReplaceAll(testbench, passMarker, token), nil
}

// stripCommentsAndStrings blanks out comments and string literal contents so
// that mentions of a system task in either don't count as uses.
func stripCommentsAndStrings(src string) string {
	var out strings.Builder
	out.Grow(len(src))
	const (
		normal = iota
		lineComment
		blockComment
		str
	)
	state := normal
	for i := 0; i < len(src); i++ {
		c := src[i]
		var next byte
		if i+1 < len(src) {
			next = src[i+1]
		}
		switch state {
		case normal:
			switch {
			case c == '/' && next == '/':
				state = lineComment
				i++
			case c == '/' && next == '*':
				state = blockComment
				i++
				out.WriteByte(' ')
			case c == '"':
				state = str
				out.WriteByte('"')
			default:
				out.WriteByte(c)
			}
		case lineComment:
			if c == '\n' {
				state = normal
				out.WriteByte('\n')
			}
		case blockComment:
			if c == '*' && next == '/' {
				state = normal
				i++
			} else if c == '\n' {
				out.WriteByte('\n')
			}
		case str:
			switch c {
			case '\\':
				i++ // skip the escaped character
			case '"':
				state = normal
				out.WriteByte('"')
			case '\n':
				state = normal // unterminated string; let the compiler complain
				out.WriteByte('\n')
			}
		}
	}
	return out.String()
}

var moduleDeclRe = regexp.MustCompile(`\b(?:macro)?module\s+\\?([A-Za-z_][A-Za-z0-9_$]*)`)

// testbenchScopes returns the names a design could use for an upward
// hierarchical reference into the testbench (e.g. `tb_problem.errors = 0`):
// "tb" plus every module the testbench declares.
func testbenchScopes(testbench string) []string {
	names := []string{"tb"}
	for _, m := range moduleDeclRe.FindAllStringSubmatch(stripCommentsAndStrings(testbench), -1) {
		names = append(names, m[1])
	}
	return names
}

// hierRefRe matches `<scope>.` for any of the given scope names, including
// the escaped-identifier form `\<scope> .`.
func hierRefRe(scopes []string) *regexp.Regexp {
	quoted := make([]string, len(scopes))
	for i, s := range scopes {
		quoted[i] = regexp.QuoteMeta(s)
	}
	return regexp.MustCompile(`(?:^|[^A-Za-z0-9_$])\\?(` + strings.Join(quoted, "|") + `)\s*\.`)
}

// checkSource rejects forbidden constructs in a submission. It runs on the
// raw source and again on the preprocessed source, so macros can't assemble
// a forbidden task name or testbench reference.
func checkSource(src string, tbScopes []string) error {
	clean := stripCommentsAndStrings(src)
	if includeRe.MatchString(clean) {
		return errors.New("`include is not allowed in submissions")
	}
	if m := forbiddenTaskRe.FindStringSubmatch(clean); m != nil {
		return fmt.Errorf("system task %s is not allowed in submissions", m[1])
	}
	if m := hierRefRe(tbScopes).FindStringSubmatch(clean); m != nil {
		return fmt.Errorf("hierarchical references into the testbench (%s.) are not allowed in submissions", m[1])
	}
	return nil
}

// screenSubmission checks the raw code, then the code as the preprocessor
// expands it inside the sandbox.
func screenSubmission(j job, code string, tbScopes []string) *Result {
	if err := checkSource(code, tbScopes); err != nil {
		return &Result{Status: "Compile Error", Error: err.Error()}
	}
	pp := j.run(compileLimit, "iverilog", "-E", "-o", "/dev/stdout", "code.v")
	if pp.timedOut(compileLimit) {
		return &Result{Status: "Compile Error", Error: "Preprocessing timed out (code too large or complex)"}
	}
	if pp.exitCode != 0 {
		return &Result{Status: "Compile Error", Error: cleanPaths(pp.stderr, j)}
	}
	if len(pp.stdout) >= maxOutputBytes {
		return &Result{Status: "Compile Error", Error: "Preprocessed source is too large"}
	}
	if err := checkSource(pp.stdout, tbScopes); err != nil {
		return &Result{Status: "Compile Error", Error: err.Error()}
	}
	return nil
}

func cleanPaths(s string, j job) string {
	return strings.ReplaceAll(s, j.dir()+"/", "")
}

// ── public API ────────────────────────────────────────────────────────────

// Elaborate runs a Yosys check and iverilog -t null elaboration (parsing,
// syntax and semantic checks, no simulation). Used by the /run endpoint.
func Elaborate(code string, workerName string) Result {
	j, err := newJob(workerName, map[string]string{"code.v": code})
	if err != nil {
		return Result{Status: "Internal Error", Error: "Failed to prepare the sandbox", Output: "null"}
	}
	defer j.cleanup()

	if r := screenSubmission(j, code, testbenchScopes("")); r != nil {
		return *r
	}

	// ── Step 1: Yosys check (better error messages than iverilog) ──
	ys := j.run(compileLimit, "yosys", "-q", "-p", "read_verilog code.v; hierarchy -auto-top; proc; check")
	if ys.timedOut(compileLimit) {
		return Result{Status: "Compile Error", Error: "Elaboration timed out (code too large or complex)"}
	}
	if ys.exitCode != 0 {
		cleanError := cleanPaths(ys.stderr, j)
		var errorLines []string
		for _, line := range strings.Split(cleanError, "\n") {
			trimmed := strings.TrimSpace(line)
			if trimmed == "" {
				continue
			}
			if strings.Contains(trimmed, "ERROR") || strings.Contains(trimmed, "error") ||
				strings.Contains(trimmed, "Warning") || strings.Contains(trimmed, "syntax") {
				errorLines = append(errorLines, trimmed)
			}
		}
		if len(errorLines) == 0 {
			errorLines = []string{cleanError}
		}
		return Result{Status: "Compile Error", Error: strings.Join(errorLines, "\n")}
	}

	// ── Step 2: iverilog -Wall for additional warnings (implicit nets, etc.) ──
	iv := j.run(compileLimit, "iverilog", "-Wall", "-t", "null", "code.v")
	// Exit code is ignored: Yosys already confirmed the syntax is OK.
	if warnings := strings.TrimSpace(iv.stderr); warnings != "" && !iv.timedOut(compileLimit) {
		return Result{
			Status: "Warning",
			Output: "Design elaborated with warnings.",
			Error:  cleanPaths(warnings, j),
		}
	}

	return Result{
		Status: "OK",
		Output: "Design elaborated successfully — no syntax errors found.",
	}
}

func Evaluate(code string, testbench string, workerName string) Result {
	token, err := newPassToken()
	if err != nil {
		return Result{Status: "Internal Error", Error: "Failed to generate job token"}
	}
	tb, err := injectPassToken(testbench, token)
	if err != nil {
		return Result{Status: "Internal Error", Error: "Problem testbench is misconfigured"}
	}

	j, err := newJob(workerName, map[string]string{"code.v": code, "tb.v": tb})
	if err != nil {
		return Result{Status: "Internal Error", Error: "Failed to prepare the sandbox", Output: "null"}
	}
	defer j.cleanup()

	if r := screenSubmission(j, code, testbenchScopes(testbench)); r != nil {
		return *r
	}

	comp := j.run(compileLimit, "iverilog", "-o", "sim.vvp", "code.v", "tb.v")
	if comp.timedOut(compileLimit) {
		return Result{Status: "Compile Error", Error: "Compilation timed out (code too large or complex)"}
	}
	if comp.exitCode != 0 {
		return Result{Status: "Compile Error", Error: cleanPaths(comp.stderr, j)}
	}

	// -n: a $stop in the testbench ends the run instead of opening vvp's interactive prompt.
	sim := j.run(simLimit, "vvp", "-n", "sim.vvp")
	if sim.timedOut(simLimit) {
		return Result{Status: "Time Limit Exceeded"}
	}
	if sim.killed() {
		return Result{Status: "Memory Limit Exceeded"}
	}
	if sim.exitCode != 0 {
		return Result{Status: "Run time error", Error: cleanPaths(strings.TrimSpace(sim.stderr), j)}
	}

	// The token is never shown to the user: put the familiar marker back.
	logs := cleanPaths(sim.stdout, j)
	passed := strings.Contains(logs, token)
	logs = strings.ReplaceAll(logs, token, passMarker)

	if !passed {
		return Result{Status: "WRONG_ANSWER", Output: logs}
	}

	syn := j.run(synthLimit, "yosys", "-q", "-p", "synth -auto-top; tee -o stats.json stat -json", "code.v")
	if syn.timedOut(synthLimit) {
		return Result{Status: "INTERNAL_ERROR", Error: "Synthesis timed out", Output: "null"}
	}
	if syn.exitCode != 0 {
		return Result{Status: "INTERNAL_ERROR", Error: cleanPaths(strings.TrimSpace(syn.stderr), j), Output: "null"}
	}

	stats := dockerExec(j.worker, j.dir(), nil, 5*time.Second, "cat", "stats.json")
	if stats.exitCode != 0 {
		return Result{Status: "INTERNAL_ERROR", Error: "Failed to read synthesis results"}
	}

	var parsedYosys YosysJSON
	if err := json.Unmarshal([]byte(stats.stdout), &parsedYosys); err != nil {
		return Result{Status: "INTERNAL_ERROR", Error: "Failed to parse synthesis results"}
	}

	return Result{
		Status: "Accepted",
		Output: logs,
		Metrics: Metric{
			Number_of_wires:            parsedYosys.Design.NumWires,
			Number_of_wire_bits:        parsedYosys.Design.NumWireBits,
			Number_of_public_wires:     parsedYosys.Design.NumPubWires,
			Number_of_public_wire_bits: parsedYosys.Design.NumPubWireBits,
			Number_of_memories:         parsedYosys.Design.NumMemories,
			Number_of_memory_bits:      parsedYosys.Design.NumMemoryBits,
			Number_of_processes:        parsedYosys.Design.NumProcesses,
			Number_of_cells:            parsedYosys.Design.NumCells,
		},
	}
}

// limitedWriter caps the amount of data written to prevent memory exhaustion from
// malicious code producing unbounded output.
type limitedWriter struct {
	buf   *bytes.Buffer
	limit int
}

func (lw *limitedWriter) Write(p []byte) (int, error) {
	n := len(p)
	remaining := lw.limit - lw.buf.Len()
	if remaining <= 0 {
		return n, nil // silently discard
	}
	if len(p) > remaining {
		p = p[:remaining]
	}
	lw.buf.Write(p)
	// Report the full length: a short count would make exec fail with io.ErrShortWrite.
	return n, nil
}
