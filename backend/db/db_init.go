package db

import (
	"database/sql"
	"errors"
	"os"
	"time"

	_ "github.com/lib/pq"
)

var DB *sql.DB

type DB_conn struct {
	Error error
}

func Dbinit() DB_conn {
	connStr := os.Getenv("DATABASE_URL")
	if connStr == "" {
		return DB_conn{
			Error: errors.New("DATABASE_URL is not set in .env"),
		}
	}

	var err error
	DB, err = sql.Open("postgres", connStr)
	if err != nil {
		return DB_conn{
			Error: err,
		}
	}

	// Connection pool limits to prevent resource exhaustion
	DB.SetMaxOpenConns(25)
	DB.SetMaxIdleConns(10)
	DB.SetConnMaxLifetime(5 * time.Minute)
	DB.SetConnMaxIdleTime(2 * time.Minute)

	if err := DB.Ping(); err != nil {
		return DB_conn{
			Error: err,
		}
	}

	createTableQuery := `
	CREATE TABLE IF NOT EXISTS user_problem_solved (
		user_id INTEGER,
		problem_id INTEGER,
		PRIMARY KEY (user_id, problem_id)
	);`
	if _, err := DB.Exec(createTableQuery); err != nil {
		return DB_conn{Error: err}
	}

	return DB_conn{
		Error: nil,
	}

}
