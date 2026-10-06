package auth

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"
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
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20) // 1 MB limit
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
		return "", fmt.Errorf("JWT_SECRET environment variable is not set")
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": userID,
		"email":   email,
		"iss":     "leetvari",
		"iat":     time.Now().Unix(),
		"exp":     time.Now().Add(time.Hour * 24).Unix(),
	})

	return token.SignedString(jwtSecretKey)
}

type ProfileResponse struct {
	Name             string `json:"name"`
	Email            string `json:"email"`
	ProblemsSolved   int    `json:"problems_solved"`
	TotalSubmissions int    `json:"total_submissions"`
}

func ProfileHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	authHeader := r.Header.Get("Authorization")
	if authHeader == "" || !strings.HasPrefix(authHeader, "Bearer ") {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}
	tokenString := strings.TrimPrefix(authHeader, "Bearer ")

	jwtSecretKey := []byte(os.Getenv("JWT_SECRET"))
	if len(jwtSecretKey) == 0 {
		http.Error(w, "Server configuration error", http.StatusInternalServerError)
		return
	}

	token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
		}
		return jwtSecretKey, nil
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

	email, _ := claims["email"].(string)
	userIDFloat, _ := claims["user_id"].(float64)
	userID := int(userIDFloat)

	var name string
	var problemsSolved, totalSubmissions int
	err = db.DB.QueryRow("SELECT name, COALESCE(problems_solved, 0), COALESCE(total_submissions, 0) FROM Users WHERE id = $1", userID).Scan(&name, &problemsSolved, &totalSubmissions)
	if err != nil {
		name = email // fallback
	}

	response := ProfileResponse{
		Name:             name,
		Email:            email,
		ProblemsSolved:   problemsSolved,
		TotalSubmissions: totalSubmissions,
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(response)
}
