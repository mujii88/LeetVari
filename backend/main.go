package main

import (
	"backend_clone/auth"
	"backend_clone/db"
	problemsinfo "backend_clone/problems_info"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/joho/godotenv"
)

// getAllowedOrigins returns the list of allowed CORS origins from the
// FRONTEND_ORIGIN env var (comma-separated) plus a localhost fallback for dev.
func getAllowedOrigins() []string {
	raw := os.Getenv("FRONTEND_ORIGIN")
	if raw == "" {
		return []string{"http://localhost:3000"}
	}
	var origins []string
	for _, o := range strings.Split(raw, ",") {
		o = strings.TrimSpace(o)
		if o != "" {
			origins = append(origins, o)
		}
	}
	return origins
}

// corsMiddleware adds CORS headers restricted to the configured frontend origins
func corsMiddleware(next http.HandlerFunc) http.HandlerFunc {
	allowed := getAllowedOrigins()

	return func(w http.ResponseWriter, r *http.Request) {
		// Security headers — always set regardless of origin
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("Referrer-Policy", "strict-origin-when-cross-origin")

		origin := r.Header.Get("Origin")
		for _, ao := range allowed {
			if origin == ao {
				w.Header().Set("Access-Control-Allow-Origin", origin)
				w.Header().Set("Access-Control-Allow-Credentials", "true")
				w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
				w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
				break
			}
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
	// Load .env if present (non-fatal — production sets env vars directly)
	_ = godotenv.Load()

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
	port := os.Getenv("PORT")
	if port == "" {
		port = "80"
	}
	fmt.Printf("LeetVari backend running on port %s...\n", port)

	srv := &http.Server{
		Addr:         ":" + port,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 30 * time.Second,
		IdleTimeout:  60 * time.Second,
	}
	if err := srv.ListenAndServe(); err != nil {
		log.Fatal("Server crashed: ", err)
	}
}
