<div align="center">
  <img src="https://raw.githubusercontent.com/mujii88/LeetVari/main/backend/assets/banner.svg" alt="LeetVari Banner" width="100%"/>
  <br/>
  <h1>🚀 LeetVari</h1>
  <p><strong>The ultimate judge system & practicing platform for Hardware Description Languages (HDL). Think LeetCode, but for Digital Logic & Verilog!</strong></p>
  
  <p>
    <img src="https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white" alt="Go"/>
    <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"/>
    <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker"/>
    <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
    <img src="https://img.shields.io/badge/Yosys-FF69B4?style=for-the-badge&logo=yosys&logoColor=white" alt="Yosys"/>
  </p>
</div>

---

## ⚡ What is LeetVari?

You shouldn't need to install a massive, gigabyte-heavy FPGA toolchain on your machine just to practice writing a simple multiplexer or an FSM. 

**LeetVari** allows you to write Verilog directly in your browser, hit submit, and get immediate feedback. The platform securely compiles, simulates, and synthesizes your digital logic inside a Docker sandbox, returning your testbench verdicts alongside real hardware synthesis metrics.

### 🌟 Road to Launch
> **Currently hosting 22 curated hardware problems!** We are aggressively expanding the problem set and will feature **100+ problems** covering Combinational Logic, Sequential Circuits, FSMs, and more on our final **Open Source Launch Day**! 

---

## ✨ Features

- 💻 **Stunning In-Browser Editor**: Powered by Monaco Editor with custom themes (`Midnight`, `Paper`, `Ember`), syntax highlighting, and hardware-specific configurations.
- ⚡ **Lightning Fast Feedback**: Submissions are evaluated in seconds through an optimized Go concurrency worker pool.
- 🛠️ **Hardware Metrics**: Not just Pass/Fail! LeetVari runs **Yosys** synthesis on your code to tell you exactly how many cells, wires, and memories your design synthesized into.
- 🔒 **Secure Sandboxing**: Every user submission is strictly isolated inside locked-down Docker containers with CPU and memory limits.
- 📈 **Animated & Premium UI**: Featuring custom SVG hardware diagrams, buttery smooth dropdowns, and an immersive dark-mode aesthetic.

---

## 🏗️ Architecture

```mermaid
graph TD
    A[Frontend: Next.js + Monaco] -->|Submit Code| B(Go Backend API)
    B --> C{Job Queue / Worker Pool}
    C -->|Spawn| D[Docker Sandbox]
    D --> E[1. Icarus Verilog Compile]
    E --> F[2. VVP Simulate]
    F --> G[3. Yosys Synthesize]
    G --> H[Return JSON Metrics]
    H --> B
    B -->|Save State| I[(PostgreSQL)]
    B -->|Verdict| A
```

Each submission goes through three stages:
1. **Compile**: `iverilog` checks for syntax and semantic errors.
2. **Simulate**: `vvp` runs the hidden testbench against your design to verify logical correctness.
3. **Synthesize**: `yosys` maps your design to hardware elements and extracts gate/wire counts.

---

## 🚀 Getting Started

You need Go 1.22+, Node.js, Docker, and PostgreSQL installed on your machine.

### 1. Clone the repository
```bash
git clone https://github.com/mujii88/LeetVari.git
cd LeetVari
```

### 2. Backend Setup
Set up your `.env` in the `backend/` directory:
```env
DATABASE_URL=postgres://user:password@localhost:5432/leetvari?sslmode=disable
JWT_SECRET=your_jwt_secret_here_must_be_at_least_32_chars
GOOGLE_CLIENT_ID=your_google_client_id_here
FRONTEND_ORIGIN=http://localhost:3000
```
Build the sandbox and start the Go server:
```bash
cd backend
docker build -t leetvari-sandbox .
docker run -d --name worker1 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
go mod tidy
go run main.go
```

### 3. Frontend Setup
Set up your `.env.local` in the `frontend/` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id_here
```
Run the Next.js development server:
```bash
cd frontend
npm install
npm run dev
```

---

## 🎯 Verdicts

| Status | Meaning |
|--------|---------|
| ✅ `Accepted` | Tests passed perfectly! Synthesis metrics are included. |
| ❌ `WRONG_ANSWER` | Code compiled and ran, but the logic output was incorrect. |
| ⚠️ `Compile Error` | Syntax error. `iverilog` could not compile the code. |
| ⏳ `Time Limit Exceeded` | Simulation took longer than the 5-second limit (likely an infinite loop). |
| 💥 `Run time error` | The simulation crashed unexpectedly. |

---

## ✅ Roadmap

- [x] Evaluation engine (`iverilog` → `vvp` → `yosys` pipeline)
- [x] Go Worker pool with buffered channels
- [x] Timeouts for compile and simulation
- [x] Hardware synthesis metrics extraction
- [x] PostgreSQL integration for problems & testbenches
- [x] Secure Docker sandboxing
- [x] Google OAuth & JWT Authentication
- [x] Premium Next.js Frontend (Monaco editor, custom animated UI)
- [x] **22 Core Problems** (Combinational & Sequential)
- [ ] **Road to 100 Problems** (In Progress!)
- [ ] **V1 Open Source Launch** 🚀

---

<div align="center">
  <p>Built with ❤️ for Hardware Engineers by <a href="https://github.com/mujii88">@mujii88</a></p>
</div>
