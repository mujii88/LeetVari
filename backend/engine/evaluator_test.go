package engine

import (
	"archive/tar"
	"bytes"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
)

// ── unit tests ────────────────────────────────────────────────────────────

func TestCheckSource(t *testing.T) {
	cases := []struct {
		name    string
		src     string
		wantErr string
	}{
		{"clean", "module m(input a, output y); assign y = a; endmodule", ""},
		{"display allowed", `module m; initial $display("hi"); endmodule`, ""},
		{"fopen", `module m; integer f; initial f = $fopen("tb.v", "r"); endmodule`, "$fopen"},
		{"fopen with space", `module m; integer f; initial f = $fopen ("x"); endmodule`, "$fopen"},
		{"readmemh", "module m; reg [7:0] r [0:3]; initial $readmemh(\"x\", r); endmodule", "$readmemh"},
		{"finish", "module m; initial $finish; endmodule", "$finish"},
		{"stop", "module m; initial $stop(0); endmodule", "$stop"},
		{"value plusargs", `module m; integer x; initial if ($value$plusargs("t=%d", x)); endmodule`, "$value$plusargs"},
		{"test plusargs", `module m; initial if ($test$plusargs("x")); endmodule`, "$test$plusargs"},
		{"system", `module m; initial $system("ls"); endmodule`, "$system"},
		{"include", "`include \"tb.v\"\nmodule m; endmodule", "`include"},
		{"in line comment", "// never call $fopen here\nmodule m; endmodule", ""},
		{"in block comment", "/* $finish\n $readmemh */ module m; endmodule", ""},
		{"in string", `module m; initial $display("$stop is banned"); endmodule`, ""},
		{"escaped quote in string", `module m; initial $display("a \" $finish"); endmodule`, ""},
		{"longer name not matched", "module m; initial $finished_flag_task; endmodule", ""},
		{"display prefix not matched", "module m; initial $displayh(1); endmodule", ""},
		{"tb reference", "module m; initial force tb.errors = 0; endmodule", "tb."},
		{"tb reference with space", "module m; initial tb .errors = 0; endmodule", "tb."},
		{"testbench module reference", "module m; always @* tb_problem.errors = 0; endmodule", "tb_problem."},
		{"escaped identifier reference", "module m; initial \\tb_problem .errors = 0; endmodule", "tb_problem."},
		{"own submodule reference ok", "module m; sub u_sub(); initial $display(u_sub.x); endmodule", ""},
		{"name merely containing tb ok", "module m; wire rgb_tb; wire tbx; assign tbx = rgb_tb; endmodule", ""},
		{"tb in comment ok", "// tb_problem.errors is checked by the grader\nmodule m; endmodule", ""},
	}
	scopes := testbenchScopes("`timescale 1ns/1ps\nmodule tb_problem(); endmodule // not: module fake_name")
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			err := checkSource(c.src, scopes)
			if c.wantErr == "" {
				if err != nil {
					t.Fatalf("unexpected rejection: %v", err)
				}
				return
			}
			if err == nil || !strings.Contains(err.Error(), c.wantErr) {
				t.Fatalf("got %v, want an error mentioning %q", err, c.wantErr)
			}
		})
	}
}

func TestInjectPassToken(t *testing.T) {
	tb := `initial begin if (ok) $display("LEETVARI_PASS"); else $display("LEETVARI_FAIL"); end`
	got, err := injectPassToken(tb, "LV_PASS_abc")
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(got, `"LEETVARI_PASS"`) || !strings.Contains(got, `"LV_PASS_abc"`) {
		t.Fatalf("marker not replaced: %s", got)
	}
	if !strings.Contains(got, "LEETVARI_FAIL") {
		t.Fatalf("fail marker should be untouched: %s", got)
	}
	if _, err := injectPassToken("module tb; endmodule", "x"); err == nil {
		t.Fatal("expected an error for a testbench without the pass marker")
	}
}

func TestNewPassToken(t *testing.T) {
	a, err := newPassToken()
	if err != nil {
		t.Fatal(err)
	}
	b, _ := newPassToken()
	if a == b || !strings.HasPrefix(a, "LV_PASS_") || len(a) != len("LV_PASS_")+32 {
		t.Fatalf("bad tokens %q %q", a, b)
	}
}

func TestLimitedWriter(t *testing.T) {
	var buf bytes.Buffer
	lw := &limitedWriter{buf: &buf, limit: 4}
	n, err := lw.Write([]byte("abcdef"))
	if err != nil || n != 6 {
		t.Fatalf("Write returned (%d, %v), want (6, nil)", n, err)
	}
	n, _ = lw.Write([]byte("gh"))
	if n != 2 || buf.String() != "abcd" {
		t.Fatalf("got n=%d buf=%q", n, buf.String())
	}
}

func TestBuildJobTar(t *testing.T) {
	data, err := buildJobTar("job1", map[string]string{"code.v": "module m; endmodule"})
	if err != nil {
		t.Fatal(err)
	}
	tr := tar.NewReader(bytes.NewReader(data))
	var names []string
	for {
		h, err := tr.Next()
		if err == io.EOF {
			break
		}
		if err != nil {
			t.Fatal(err)
		}
		names = append(names, h.Name)
	}
	if strings.Join(names, ",") != "job1/,job1/code.v" {
		t.Fatalf("unexpected entries %v", names)
	}
}

func TestRejectsBadWorkerName(t *testing.T) {
	if r := Evaluate("x", "LEETVARI_PASS", "w; rm -rf /"); r.Status != "Internal Error" {
		t.Fatalf("Evaluate: got %q", r.Status)
	}
	if r := Elaborate("x", "../w"); r.Status != "Internal Error" {
		t.Fatalf("Elaborate: got %q", r.Status)
	}
}

// ── pipeline tests (local iverilog + yosys behind a fake docker CLI) ─────

const adderTB = `module tb_problem;
  reg [1:0] a, b;
  wire [2:0] s;
  integer i, errors;
  adder dut(.a(a), .b(b), .s(s));
  initial begin
    errors = 0;
    for (i = 0; i < 16; i = i + 1) begin
      {a, b} = i; #1;
      if (s !== a + b) errors = errors + 1;
    end
    if (errors == 0) $display("LEETVARI_PASS");
    else $display("LEETVARI_FAIL %0d", errors);
    $finish;
  end
endmodule
`

const goodAdder = `// a correct solution; mentioning $fopen in a comment is fine
module adder(input [1:0] a, input [1:0] b, output [2:0] s);
  assign s = a + b;
endmodule
`

// sandbox points the engine at the fake docker CLI and returns the
// directory standing in for the container's /sandbox tmpfs.
func sandbox(t *testing.T) (root, restartLog string) {
	t.Helper()
	for _, tool := range []string{"iverilog", "vvp", "yosys", "timeout", "tar", "bash"} {
		if _, err := exec.LookPath(tool); err != nil {
			t.Skipf("%s not installed", tool)
		}
	}
	fake, err := filepath.Abs("testdata/fake-docker")
	if err != nil {
		t.Fatal(err)
	}
	root = t.TempDir()
	restartLog = filepath.Join(t.TempDir(), "restarts")
	t.Setenv("LV_FAKE_SANDBOX", root)
	t.Setenv("LV_FAKE_LOG", restartLog)
	old := DockerBin
	DockerBin = fake
	t.Cleanup(func() { DockerBin = old })
	return root, restartLog
}

func assertCleanedUp(t *testing.T, root string) {
	t.Helper()
	entries, err := os.ReadDir(root)
	if err != nil {
		t.Fatal(err)
	}
	if len(entries) != 0 {
		t.Fatalf("job workspace left behind: %v", entries)
	}
	// No process may still be running inside the workspace.
	procs, _ := filepath.Glob("/proc/[0-9]*/cwd")
	for _, p := range procs {
		if cwd, err := os.Readlink(p); err == nil && strings.HasPrefix(cwd, root) {
			t.Fatalf("process %s still running in %s", p, cwd)
		}
	}
}

func TestEvaluateAccepted(t *testing.T) {
	root, _ := sandbox(t)
	r := Evaluate(goodAdder, adderTB, "leetvari-worker-1")
	if r.Status != "Accepted" {
		t.Fatalf("got %+v", r)
	}
	if !strings.Contains(r.Output, "LEETVARI_PASS") || strings.Contains(r.Output, "LV_PASS_") {
		t.Fatalf("output should show the marker, not the token: %q", r.Output)
	}
	if r.Metrics.Number_of_cells == 0 {
		t.Fatalf("expected synthesis metrics, got %+v", r.Metrics)
	}
	assertCleanedUp(t, root)
}

func TestEvaluateSpoofedPassIsWrongAnswer(t *testing.T) {
	root, _ := sandbox(t)
	spoof := `module adder(input [1:0] a, input [1:0] b, output [2:0] s);
  assign s = 0;
  initial $display("LEETVARI_PASS");
endmodule
`
	r := Evaluate(spoof, adderTB, "leetvari-worker-1")
	if r.Status != "WRONG_ANSWER" {
		t.Fatalf("spoofed marker must not pass, got %+v", r)
	}
	assertCleanedUp(t, root)
}

func TestEvaluateRejectsForbiddenTasks(t *testing.T) {
	root, _ := sandbox(t)
	direct := `module adder(input [1:0] a, input [1:0] b, output [2:0] s);
  integer f;
  assign s = a + b;
  initial f = $fopen("tb.v", "r");
endmodule
`
	// Token pasting assembles $fopen only after preprocessing.
	viaMacro := "`define SYS(x) $``x\n" + `module adder(input [1:0] a, input [1:0] b, output [2:0] s);
  integer f;
  assign s = a + b;
  initial f = ` + "`SYS(fopen)" + `("tb.v", "r");
endmodule
`
	for name, code := range map[string]string{"direct": direct, "macro": viaMacro} {
		r := Evaluate(code, adderTB, "leetvari-worker-1")
		if r.Status != "Compile Error" || !strings.Contains(r.Error, "$fopen") {
			t.Fatalf("%s: got %+v", name, r)
		}
		if r2 := Elaborate(code, "leetvari-worker-1"); r2.Status != "Compile Error" {
			t.Fatalf("%s via Elaborate: got %+v", name, r2)
		}
	}
	assertCleanedUp(t, root)
}

func TestTestbenchScopes(t *testing.T) {
	got := strings.Join(testbenchScopes("module tb_problem();\n/* module ghost */\nendmodule\nmacromodule helper; endmodule"), ",")
	if got != "tb,tb_problem,helper" {
		t.Fatalf("got %s", got)
	}
}

func TestEvaluateRejectsTestbenchReferences(t *testing.T) {
	root, _ := sandbox(t)
	// A wrong adder that pins the testbench's error counter at zero. Without
	// the check, iverilog runs this and the testbench reports a pass.
	direct := `module adder(input [1:0] a, input [1:0] b, output [2:0] s);
  assign s = 0;
  initial #1 force tb_problem.errors = 0;
endmodule
`
	viaMacro := "`define T(x) tb_``x\n" + `module adder(input [1:0] a, input [1:0] b, output [2:0] s);
  assign s = 0;
  initial #1 force ` + "`T(problem)" + `.errors = 0;
endmodule
`
	for name, code := range map[string]string{"direct": direct, "macro": viaMacro} {
		r := Evaluate(code, adderTB, "leetvari-worker-1")
		if r.Status != "Compile Error" || !strings.Contains(r.Error, "tb_problem.") {
			t.Fatalf("%s: got %+v", name, r)
		}
	}
	if r := Elaborate("module m; initial tb.x = 0; endmodule", "leetvari-worker-1"); r.Status != "Compile Error" {
		t.Fatalf("Elaborate: got %+v", r)
	}
	assertCleanedUp(t, root)
}

func TestEvaluateInfiniteLoopIsKilled(t *testing.T) {
	root, restartLog := sandbox(t)
	spin := `module adder(input [1:0] a, input [1:0] b, output [2:0] s);
  integer k;
  assign s = a + b;
  initial begin k = 0; while (1) k = k + 1; end
endmodule
`
	r := Evaluate(spin, adderTB, "leetvari-worker-1")
	if r.Status != "Time Limit Exceeded" {
		t.Fatalf("got %+v", r)
	}
	// The in-container timeout should handle it; the worker restart is only a backstop.
	if _, err := os.Stat(restartLog); err == nil {
		t.Fatal("worker was restarted: timeout -s KILL did not fire in time")
	}
	assertCleanedUp(t, root)
}

func TestElaborate(t *testing.T) {
	root, _ := sandbox(t)
	if r := Elaborate(goodAdder, "leetvari-worker-1"); r.Status != "OK" {
		t.Fatalf("good code: got %+v", r)
	}
	r := Elaborate("module adder(input a, output y); assign y = a endmodule", "leetvari-worker-1")
	if r.Status != "Compile Error" {
		t.Fatalf("syntax error: got %+v", r)
	}
	if strings.Contains(r.Error, root) || strings.Contains(r.Error, "/sandbox/") {
		t.Fatalf("error leaks sandbox paths: %q", r.Error)
	}
	assertCleanedUp(t, root)
}
