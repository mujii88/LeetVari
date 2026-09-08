package problemsinfo

import (
	"encoding/json"
	"net/http"
	"os"
	"strings"

	"backend_clone/db"
	"backend_clone/engine"

	"github.com/golang-jwt/jwt/v5"
)

type SubmitRequest struct {
	Code   string             `json:"code"`
	Id     int                `json:"id"`
	UserId int                `json:"-"`
	Result chan engine.Result `json:"-"`
}

var JOB_Channel = make(chan SubmitRequest, 100)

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

	secureUserID := int(claims["user_id"].(float64))

	var req SubmitRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid request", http.StatusBadRequest)
		return
	}

	req.UserId = secureUserID
	req.Result = make(chan engine.Result, 1)

	JOB_Channel <- req

	response := <-req.Result

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(response)
}

func StartWorker(workerName string) {
	for job := range JOB_Channel {
		tb := get_testbench(job.Id)
		result := engine.Evaluate(job.Code, tb, workerName)
		
		updateUserStats(job.UserId, result.Status)
		
		job.Result <- result
	}
}

func updateUserStats(userID int, status string) {
	updateTotalQuery := "UPDATE users SET total_submissions = total_submissions + 1 WHERE id = $1"
	db.DB.Exec(updateTotalQuery, userID)

	if status == "Accepted" {
		updateSolvedQuery := "UPDATE users SET problems_solved = problems_solved + 1 WHERE id = $1"
		db.DB.Exec(updateSolvedQuery, userID)
	}
}

func get_testbench(id int) string {
	var testbench string
	query := "SELECT testbench FROM problems WHERE id=$1"
	err := db.DB.QueryRow(query, id).Scan(&testbench)
	if err != nil {
		return ""
	}
	return testbench
}