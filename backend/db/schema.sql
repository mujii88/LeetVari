-- LeetVari database schema (PostgreSQL 14+).
--
-- Create a database and load this file, then load sample_seed.sql:
--   createdb leetvari
--   psql "$DATABASE_URL" -f backend/db/schema.sql
--   psql "$DATABASE_URL" -f backend/db/sample_seed.sql
--
-- Safe to re-run: every table is created only if it doesn't exist.

-- Users, created on first Google sign-in (backend/auth/auth.go).
CREATE TABLE IF NOT EXISTS users (
    id                SERIAL PRIMARY KEY,
    email             VARCHAR(255) NOT NULL UNIQUE,
    name              VARCHAR(255) NOT NULL,
    total_submissions INTEGER DEFAULT 0,
    problems_solved   INTEGER DEFAULT 0,
    created_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Problems. `testbench` is hidden from users: the API never returns it, and
-- the judge only runs it inside the sandbox (backend/engine/evaluator.go).
CREATE TABLE IF NOT EXISTS problems (
    id               SERIAL PRIMARY KEY,
    title            VARCHAR(255) NOT NULL CONSTRAINT unique_problem_title UNIQUE,
    description      TEXT NOT NULL,          -- Markdown shown on the problem page
    testbench        TEXT NOT NULL,          -- must print LEETVARI_PASS only on success
    difficulty       VARCHAR(50) DEFAULT 'Easy',
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    starter_template TEXT,                   -- module skeleton shown in the editor
    module           VARCHAR(255)            -- curriculum track, e.g. 'Combinational Circuit'
);

-- Which user has solved which problem (also created by the backend at startup).
CREATE TABLE IF NOT EXISTS user_problem_solved (
    user_id    INTEGER NOT NULL,
    problem_id INTEGER NOT NULL,
    PRIMARY KEY (user_id, problem_id)
);
