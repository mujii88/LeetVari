package main

import (
	"backend_clone/auth"
	"backend_clone/db"
	problemsinfo "backend_clone/problems_info"
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/joho/godotenv"
)

// corsMiddleware adds CORS headers restricted to the configured frontend origin
func corsMiddleware(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		allowedOrigin := os.Getenv("FRONTEND_ORIGIN")
		if allowedOrigin == "" {
			allowedOrigin = "http://localhost:3000"
		}

		// Security headers — always set regardless of origin
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("Referrer-Policy", "strict-origin-when-cross-origin")
		w.Header().Set("X-XSS-Protection", "0") // Disabled; CSP is the modern replacement
		w.Header().Set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'")
		w.Header().Set("Strict-Transport-Security", "max-age=63072000; includeSubDomains")

		origin := r.Header.Get("Origin")
		if origin == allowedOrigin {
			w.Header().Set("Access-Control-Allow-Origin", allowedOrigin)
			w.Header().Set("Access-Control-Allow-Credentials", "true")
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		}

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

	// Validate critical environment variables at startup
	if os.Getenv("JWT_SECRET") == "" {
		log.Fatal("FATAL: JWT_SECRET environment variable must be set")
	}
	if len(os.Getenv("JWT_SECRET")) < 32 {
		log.Fatal("FATAL: JWT_SECRET must be at least 32 characters long")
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
	fmt.Println("LeetVari backend running on port 8080...")

	srv := &http.Server{
		Addr:         ":8080",
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 30 * time.Second,
		IdleTimeout:  60 * time.Second,
	}
	if err := srv.ListenAndServe(); err != nil {
		log.Fatal("Server crashed: ", err)
	}
}
