package main

import (
	"backend_clone/auth"
	"backend_clone/db"
	problemsinfo "backend_clone/problems_info"
	"fmt"
	"log"
	"net/http"

	"github.com/joho/godotenv"
)

// corsMiddleware adds CORS headers so the frontend can make requests
func corsMiddleware(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		// Handle preflight requests
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		next(w, r)
	}
}

func main() {
	if err := godotenv.Load(); err != nil {
		log.Fatal("Error loading .env file:", err)
	}

	conn := db.Dbinit()
	if conn.Error != nil {
		log.Fatal("Failed to connect to database:", conn.Error)
	}
	fmt.Println("Database connection successful")

	go problemsinfo.StartWorker("leetvari-worker-1")
	go problemsinfo.StartWorker("leetvari-worker-2")
	go problemsinfo.StartWorker("leetvari-worker-3")
	fmt.Println("3 Background workers started...")

	http.HandleFunc("/problems", corsMiddleware(problemsinfo.GetAllProblems))
	http.HandleFunc("/problem", corsMiddleware(problemsinfo.GetProblem))
	http.HandleFunc("/submit", corsMiddleware(problemsinfo.SubmitCode))
	http.HandleFunc("/run", corsMiddleware(problemsinfo.RunCode))
	http.HandleFunc("/login", corsMiddleware(auth.LoginHandler))
	http.HandleFunc("/profile", corsMiddleware(auth.ProfileHandler))
	fmt.Println("LeetVari backend running on port 80...")
	if err := http.ListenAndServe(":80", nil); err != nil {
		log.Fatal("Server crashed: ", err)
	}
}
