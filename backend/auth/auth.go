package auth

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"time"

	"backend_clone/db"

	"github.com/golang-jwt/jwt/v5"
	"google.golang.org/api/idtoken"
)

type LoginRequest struct {
	Token string `json:"token"`
}

type AuthResponse struct {
	Token   string `json:"token"`
	Message string `json:"message"`
}

func LoginHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req LoginRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid request", http.StatusBadRequest)
		return
	}

	clientID := os.Getenv("GOOGLE_CLIENT_ID")
	if clientID == "" {
		http.Error(w, "Server configuration error", http.StatusInternalServerError)
		return
	}

	payload, err := idtoken.Validate(context.Background(), req.Token, clientID)
	if err != nil {
		http.Error(w, "Invalid Google token", http.StatusUnauthorized)
		return
	}

	email, ok := payload.Claims["email"].(string)
	if !ok || email == "" {
		http.Error(w, "Missing email in Google token", http.StatusBadRequest)
		return
	}
	name, ok := payload.Claims["name"].(string)
	if !ok {
		name = email // fallback to email if name is missing
	}

	userID, err := getOrCreateUser(email, name)
	if err != nil {
		http.Error(w, "Database error", http.StatusInternalServerError)
		return
	}

	leetvariToken, err := generateJWT(userID, email)
	if err != nil {
		http.Error(w, "Failed to generate token", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(AuthResponse{
		Token:   leetvariToken,
		Message: "Welcome " + name + "!",
	})
}

func getOrCreateUser(email, name string) (int, error) {
	var id int
	query := `
		INSERT INTO Users (email, name) 
		VALUES ($1, $2) 
		ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name 
		RETURNING id;
	`
	err := db.DB.QueryRow(query, email, name).Scan(&id)
	if err != nil {
		return 0, err
	}
	return id, nil
}

func generateJWT(userID int, email string) (string, error) {
	jwtSecretKey := []byte(os.Getenv("JWT_SECRET"))
	if len(jwtSecretKey) == 0 {
		log.Println("WARNING: JWT_SECRET not set, using fallback key — do NOT use in production")
		jwtSecretKey = []byte("default_fallback_secret_key_change_in_production")
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": userID,
		"email":   email,
		"exp":     time.Now().Add(time.Hour * 24).Unix(),
	})

	return token.SignedString(jwtSecretKey)
}
