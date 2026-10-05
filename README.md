<p align="center">
  <img src="backend/assets/banner.svg" alt="LeetVari" width="100%"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Go-1.22-grey?logo=go" alt="Go"/>
  <img src="https://img.shields.io/badge/Docker-sandboxed-grey?logo=docker" alt="Docker"/>
  <img src="https://img.shields.io/badge/PostgreSQL-database-grey?logo=postgresql" alt="PostgreSQL"/>
</p>

---

LeetVari is a judge system for Verilog. You submit HDL code, it compiles, simulates, and synthesizes it inside a Docker sandbox, then gives you back results and hardware metrics. Think of it as LeetCode but for digital design.

The whole point: you shouldn't need a full FPGA toolchain on your machine just to practice writing combinational logic or FSMs. Write your Verilog in the browser, hit submit, get feedback in seconds.

## How it works

```
User logs in (Google OAuth)
       │
       ▼
┌─────────────┐     ┌────────────────────────────────────┐
│  Go server  │────▶│  Docker container                  │
│  port 8080  │     │                                    │
│             │     │  1. iverilog  (compile, 3s limit)   │
│  3 workers  │     │  2. vvp      (simulate, 5s limit)  │
│  job queue  │     │  3. yosys    (synthesize + metrics) │
└─────────────┘     └────────────────────────────────────┘
       │                            │
       ▼                            ▼
┌─────────────┐              JSON response
│ PostgreSQL  │              with verdict +
│ (users,     │              synthesis stats
│  problems,  │
│  testbench) │
└─────────────┘
```

Each submission goes through three stages. If compilation fails, you get the error. If simulation runs but the output doesn't match, it's a wrong answer. If everything passes, yosys runs synthesis and you get metrics like wire count, cell count, etc.

## Project structure

```
backend/
├── main.go              # starts db, workers, routes, http server
├── Dockerfile           # sandbox image (iverilog + yosys)
├── auth/
│   └── auth.go          # google oauth login, jwt generation
├── db/
│   └── db_init.go       # postgres connection
├── engine/
│   └── evaluator.go     # the core: compile → sim → synth
└── problems_info/
    └── submit.go        # http handler, worker pool, job channel
```

## Running it

You need Go 1.22+, Docker, and PostgreSQL.

```bash
git clone https://github.com/mujii88/LeetVari.git
cd LeetVari/backend
```

Set up your `.env`:

```
DATABASE_URL=postgres://user:password@localhost:5432/leetvari?sslmode=disable
JWT_SECRET=your_jwt_secret_here_must_be_at_least_32_chars
GOOGLE_CLIENT_ID=your_google_client_id_here
FRONTEND_ORIGIN=http://localhost:3000
```

> **Security:** `JWT_SECRET` must be at least 32 characters. The server will refuse to start otherwise.

For the frontend, create `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Build the sandbox and spin up workers:

```bash
docker build -t leetvari-sandbox .

docker run -d --name worker1 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
docker run -d --name worker2 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
docker run -d --name worker3 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
```

Run:

```bash
go mod tidy
go run main.go
```

## API

### POST `/login`

Send a Google ID token, get back a JWT.

```bash
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{"token": "<google_id_token>"}'
```

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "message": "Welcome John!"
}
```

### POST `/submit`

Submit Verilog code for evaluation.

```bash
curl -X POST http://localhost:8080/submit \
  -H "Content-Type: application/json" \
  -d '{"id": 1, "code": "module and_gate(input a, input b, output y); assign y = a & b; endmodule"}'
```

If it passes:

```json
{
  "status": "Accepted",
  "output": "LEETVARI_PASS: All test cases passed\n",
  "metrics": {
    "number_of_wires": 4,
    "number_of_wire_bits": 4,
    "number_of_public_wires": 4,
    "number_of_public_wire_bits": 4,
    "number_of_memories": 0,
    "number_of_memory_bits": 0,
    "number_of_processes": 0,
    "number_of_cells": 1
  }
}
```

If it doesn't compile:

```json
{
  "status": "Compile Error",
  "error": "code.v:3: syntax error"
}
```

### Verdicts

| Status | What happened |
|--------|---------------|
| `Accepted` | Tests passed, synthesis metrics included |
| `WRONG_ANSWER` | Ran fine but output didn't have the pass marker |
| `Compile Error` | iverilog couldn't compile it |
| `Time Limit Exceeded` | Simulation took longer than 5 seconds |
| `Run time error` | vvp crashed |
| `INTERNAL_ERROR` | Something broke on our end (yosys, file I/O, etc.) |

## What's done, what's next

- [x] Evaluation engine (iverilog → vvp → yosys pipeline)
- [x] Worker pool with buffered channels
- [x] Timeouts for compile and simulation
- [x] Synthesis metrics from yosys
- [x] PostgreSQL for problems and testbenches
- [x] Docker sandboxing
- [x] Google OAuth login
- [x] JWT authentication
- [x] CORS middleware
- [ ] Frontend (code editor, problem viewer)

---

<p align="center">
  <sub>built by <a href="https://github.com/mujii88">@mujii88</a></sub>
</p>
