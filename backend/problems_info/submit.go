package problemsinfo

import (
	"encoding/json"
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

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(problem)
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

func SubmitCode(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	authHeader := r.Header.Get("Authorization")
	if authHeader == "" || !strings.HasPrefix(authHeader, "Bearer ") {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}
	tokenString := authHeader[7:]

	token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		secret := os.Getenv("JWT_SECRET")
		if secret == "" {
			secret = "default_fallback_secret_key_change_in_production"
		}
		return []byte(secret), nil
	})

	if err != nil || !token.Valid {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	claims, ok := token.Claims.(jwt.MapClaims)
	if !ok {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	userIDFloat, ok := claims["user_id"].(float64)
	if !ok {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}
	secureUserID := int(userIDFloat)

	var req SubmitRequest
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

	authHeader := r.Header.Get("Authorization")
	if authHeader == "" || !strings.HasPrefix(authHeader, "Bearer ") {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}
	tokenString := authHeader[7:]

	token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		secret := os.Getenv("JWT_SECRET")
		if secret == "" {
			secret = "default_fallback_secret_key_change_in_production"
		}
		return []byte(secret), nil
	})

	if err != nil || !token.Valid {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	var req RunRequest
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
			updateUserStats(job.UserId, result.Status)
			job.Result <- result

		case runJob := <-RUN_Channel:
			result := engine.Elaborate(runJob.Code, workerName)
			runJob.Result <- result
		}
	}
}

func updateUserStats(userID int, status string) {
	updateTotalQuery := "UPDATE Users SET total_submissions = total_submissions + 1 WHERE id = $1"
	if _, err := db.DB.Exec(updateTotalQuery, userID); err != nil {
		log.Printf("Failed to update total_submissions for user %d: %v", userID, err)
	}

	if status == "Accepted" {
		updateSolvedQuery := "UPDATE Users SET problems_solved = problems_solved + 1 WHERE id = $1"
		if _, err := db.DB.Exec(updateSolvedQuery, userID); err != nil {
			log.Printf("Failed to update problems_solved for user %d: %v", userID, err)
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
