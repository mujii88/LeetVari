package main

import (
	"backend_clone/auth"
	"backend_clone/db"
	problemsinfo "backend_clone/problems_info"
	"backend_clone/ratelimit"
	"fmt"
	"log"
	"math"
	"net/http"
	"os"
	"strconv"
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

// Judge endpoints occupy a sandbox worker for up to several seconds, so they
// are limited per visitor and, as a backstop, per connecting address (the
// Vercel proxy or a direct caller). See ratelimit.Keys.
var (
	perClient = ratelimit.New(ratelimit.Rule{PerMinute: 12, Burst: 12, MaxInFlight: 2})
	perPeer   = ratelimit.New(ratelimit.Rule{PerMinute: 240, Burst: 60, MaxInFlight: 10})
)

func rateLimited(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			next(w, r)
			return
		}
		client, peer := ratelimit.Keys(r)
		releasePeer, wait, ok := perPeer.Acquire(peer)
		if ok {
			releaseClient, w2, ok2 := perClient.Acquire(client)
			if ok2 {
				defer releasePeer()
				defer releaseClient()
				next(w, r)
				return
			}
			releasePeer()
			wait = w2
		}
		secs := int(math.Ceil(wait.Seconds()))
		if secs < 1 {
			secs = 1
		}
		w.Header().Set("Retry-After", strconv.Itoa(secs))
		http.Error(w, fmt.Sprintf("Too many runs or submissions. Please wait %d seconds and try again.", secs), http.StatusTooManyRequests)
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
	http.HandleFunc("/submit", corsMiddleware(rateLimited(problemsinfo.SubmitCode)))
	http.HandleFunc("/run", corsMiddleware(rateLimited(problemsinfo.RunCode)))
	go func() {
		for range time.Tick(5 * time.Minute) {
			perClient.Sweep(10 * time.Minute)
			perPeer.Sweep(10 * time.Minute)
		}
	}()
	http.HandleFunc("/login", corsMiddleware(auth.LoginHandler))
	http.HandleFunc("/profile", corsMiddleware(auth.ProfileHandler))
	port := os.Getenv("PORT")
	if port == "" {
		port = "80"
	}
	// HOST=127.0.0.1 keeps the backend reachable only through the local
	// reverse proxy (Caddy), which terminates TLS.
	host := os.Getenv("HOST")
	fmt.Printf("LeetVari backend listening on %s:%s...\n", host, port)

	srv := &http.Server{
		Addr:         host + ":" + port,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 30 * time.Second,
		IdleTimeout:  60 * time.Second,
	}
	if err := srv.ListenAndServe(); err != nil {
		log.Fatal("Server crashed: ", err)
	}
}
