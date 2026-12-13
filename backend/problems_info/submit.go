package problemsinfo

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"

	"backend_clone/db"
	"backend_clone/engine"

	"github.com/golang-jwt/jwt/v5"
)

type ProblemResponse struct {
	Id               int    `json:"id"`
	Title            string `json:"title"`
	Description      string `json:"description"`
	Difficulty       string `json:"difficulty"`
	StarterTemplate  string `json:"starter_template"`
	IsSolved         bool   `json:"is_solved"`
}

// GetProblem handles GET /problem?id=1 — returns problem details for the frontend
func GetProblem(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	idStr := r.URL.Query().Get("id")
	if idStr == "" {
		http.Error(w, "Missing id parameter", http.StatusBadRequest)
		return
	}

	id, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, "Invalid id parameter", http.StatusBadRequest)
		return
	}

	secureUserID := getUserIDFromAuth(r)

	var problem ProblemResponse
	query := "SELECT id, title, description, difficulty, starter_template FROM Problems WHERE id=$1"
	err = db.DB.QueryRow(query, id).Scan(
		&problem.Id,
		&problem.Title,
		&problem.Description,
		&problem.Difficulty,
		&problem.StarterTemplate,
	)
	if err != nil {
		http.Error(w, "Problem not found", http.StatusNotFound)
		return
	}

	if secureUserID != 0 {
		var solvedCount int
		err = db.DB.QueryRow("SELECT COUNT(*) FROM user_problem_solved WHERE user_id=$1 AND problem_id=$2", secureUserID, id).Scan(&solvedCount)
		if err == nil && solvedCount > 0 {
			problem.IsSolved = true
		}
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(problem)
}

type ProblemSummary struct {
	Id         int    `json:"id"`
	Title      string `json:"title"`
	Difficulty string `json:"difficulty"`
	Module     string `json:"module"`
	IsSolved   bool   `json:"is_solved"`
}

func GetAllProblems(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	secureUserID := getUserIDFromAuth(r)

	var solvedProblems map[int]bool
	if secureUserID != 0 {
		solvedProblems = make(map[int]bool)
		rows, err := db.DB.Query("SELECT problem_id FROM user_problem_solved WHERE user_id=$1", secureUserID)
		if err == nil {
			defer rows.Close()
			for rows.Next() {
				var pid int
				if err := rows.Scan(&pid); err == nil {
					solvedProblems[pid] = true
				}
			}
		}
	}

	query := "SELECT id, title, difficulty, module FROM Problems ORDER BY id ASC"
	rows, err := db.DB.Query(query)
	if err != nil {
		http.Error(w, "Database error", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var problems []ProblemSummary
	for rows.Next() {
		var p ProblemSummary
		// Use sql.NullString in case 'module' is null for some rows
		var module sql.NullString
		if err := rows.Scan(&p.Id, &p.Title, &p.Difficulty, &module); err != nil {
			continue
		}
		p.Module = module.String
		if p.Module == "" {
			p.Module = "Combinational Circuit"
		}
		if solvedProblems != nil && solvedProblems[p.Id] {
			p.IsSolved = true
		}
		problems = append(problems, p)
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(problems)
}

type SubmitRequest struct {
	Code   string            `json:"code"`
	Id     int               `json:"id"`
	UserId int               `json:"-"`
	Result chan engine.Result `json:"-"`
}

type RunRequest struct {
	Code   string            `json:"code"`
	Result chan engine.Result `json:"-"`
}

var JOB_Channel = make(chan SubmitRequest, 100)
var RUN_Channel = make(chan RunRequest, 100)

func getUserIDFromAuth(r *http.Request) int {
	authHeader := r.Header.Get("Authorization")
	if authHeader != "" && strings.HasPrefix(authHeader, "Bearer ") {
		tokenString := authHeader[7:]
		token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
			if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
				return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
			}
			secret := os.Getenv("JWT_SECRET")
			if secret == "" {
				return nil, fmt.Errorf("JWT_SECRET not configured")
			}
			return []byte(secret), nil
		},
			jwt.WithIssuer("leetvari"),
			jwt.WithExpirationRequired(),
		)

		if err == nil && token.Valid {
			if claims, ok := token.Claims.(jwt.MapClaims); ok {
				if userIDFloat, ok := claims["user_id"].(float64); ok {
					return int(userIDFloat)
				}
			}
		}
	}
	return 0
}

func SubmitCode(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	secureUserID := getUserIDFromAuth(r)

	var req SubmitRequest
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20) // 1 MB limit
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid request", http.StatusBadRequest)
		return
	}

	req.UserId = secureUserID
	req.Result = make(chan engine.Result, 1)

	select {
	case JOB_Channel <- req:
		// job queued successfully
	case <-time.After(10 * time.Second):
		http.Error(w, "Server busy, try again later", http.StatusServiceUnavailable)
		return
	}

	response := <-req.Result

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(response)
}

// RunCode handles the /run endpoint — elaborates the design to check for syntax errors only
func RunCode(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req RunRequest
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20) // 1 MB limit
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid request", http.StatusBadRequest)
		return
	}

	req.Result = make(chan engine.Result, 1)

	select {
	case RUN_Channel <- req:
		// job queued successfully
	case <-time.After(10 * time.Second):
		http.Error(w, "Server busy, try again later", http.StatusServiceUnavailable)
		return
	}

	response := <-req.Result

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(response)
}

func StartWorker(workerName string) {
	for {
		select {
		case job := <-JOB_Channel:
			tb, err := get_testbench(job.Id)
			if err != nil {
				job.Result <- engine.Result{Status: "Error", Error: "Problem not found", Output: ""}
				continue
			}
			result := engine.Evaluate(job.Code, tb, workerName)
			updateUserStats(job.UserId, job.Id, result.Status)
			job.Result <- result

		case runJob := <-RUN_Channel:
			result := engine.Elaborate(runJob.Code, workerName)
			runJob.Result <- result
		}
	}
}

func updateUserStats(userID int, problemID int, status string) {
	if userID == 0 {
		return // Do not update stats for unauthenticated guest users
	}

	updateTotalQuery := "UPDATE Users SET total_submissions = total_submissions + 1 WHERE id = $1"
	if _, err := db.DB.Exec(updateTotalQuery, userID); err != nil {
		log.Printf("Failed to update total_submissions for user %d: %v", userID, err)
	}

	if status == "Accepted" {
		insertSolvedQuery := "INSERT INTO user_problem_solved (user_id, problem_id) VALUES ($1, $2) ON CONFLICT DO NOTHING"
		result, err := db.DB.Exec(insertSolvedQuery, userID, problemID)
		if err != nil {
			log.Printf("Failed to record problem %d as solved for user %d: %v", problemID, userID, err)
			return
		}

		rowsAffected, err := result.RowsAffected()
		if err == nil && rowsAffected > 0 {
			updateSolvedQuery := "UPDATE Users SET problems_solved = problems_solved + 1 WHERE id = $1"
			if _, err := db.DB.Exec(updateSolvedQuery, userID); err != nil {
				log.Printf("Failed to update problems_solved for user %d: %v", userID, err)
			}
		}
	}
}

func get_testbench(id int) (string, error) {
	var testbench string
	query := "SELECT testbench FROM Problems WHERE id=$1"
	err := db.DB.QueryRow(query, id).Scan(&testbench)
	if err != nil {
		return "", err
	}
	return testbench, nil
}
