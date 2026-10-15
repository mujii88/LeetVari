<div align="center">
  <img src="backend/assets/banner.svg" alt="LeetVari Banner" width="100%"/>
  <br/><br/>
  <h1>🚀 LeetVari</h1>
  <p><strong>The premier open-source judge system and interactive practice platform for Hardware Description Languages (HDL). Think LeetCode, but engineered from the ground up for Digital Logic, Computer Architecture, and Verilog!</strong></p>
  
  <p>
    <a href="https://golang.org"><img src="https://img.shields.io/badge/Go-1.22+-00ADD8?style=for-the-badge&logo=go&logoColor=white" alt="Go"/></a>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-15+-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"/></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19"/></a>
    <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5+-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/></a>
    <a href="https://www.docker.com"><img src="https://img.shields.io/badge/Docker-Sandboxed-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker"/></a>
    <a href="https://www.postgresql.org"><img src="https://img.shields.io/badge/PostgreSQL-15+-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/></a>
    <a href="https://yosyshq.net/yosys/"><img src="https://img.shields.io/badge/Yosys-Synthesizer-FF69B4?style=for-the-badge&logo=yosys&logoColor=white" alt="Yosys"/></a>
    <a href="http://iverilog.icarus.com/"><img src="https://img.shields.io/badge/Icarus_Verilog-Simulator-4A90E2?style=for-the-badge" alt="Icarus Verilog"/></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-success?style=for-the-badge" alt="MIT License"/></a>
  </p>

  <p>
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-system-architecture">Architecture</a> •
    <a href="#-problem-curriculum-100-problems">100 Problems</a> •
    <a href="#-hardware-synthesis-metrics">Synthesis Metrics</a> •
    <a href="#-api-reference">API Reference</a> •
    <a href="#-contributing">Contributing</a> •
    <a href="LICENSE">License</a>
  </p>
</div>

---

## ⚡ Why LeetVari?

Preparing for digital design, FPGA, and ASIC interviews traditionally forces engineers to endure a painful setup: downloading multi-gigabyte proprietary EDA suites (Vivado, Quartus, ModelSim), wrestling with licensing daemons, configuring custom Makefiles, and manually inspecting waveform dumps.

**LeetVari eliminates that friction entirely.** 

Write synthesizable Verilog directly in your browser, test your circuit against rigorous automated testbenches, and inspect real hardware synthesis gate counts — all in milliseconds.

```
       [ Monaco Web IDE ] ──── Verilog Source ────┐
                                                  ▼
[ Real Gate Counts ] ◄── Yosys Synthesis ◄── [ Isolated Docker Sandbox ]
[ Waveform Verdict ] ◄── Icarus / VVP    ◄── [ Compile & Testbench Run ]
```

---

## 🌟 Key Highlights

- 💻 **Monaco-Powered Hardware IDE**: Syntax highlighting for Verilog/SystemVerilog, automatic indentation, font zoom (`Ctrl +` / `Ctrl -`), reset to template, and full-screen workspace mode.
- 🎨 **Adaptive Schematics & Custom Themes**: Features 3 tailor-made color schemes (**Midnight**, **Paper**, and **Ember**). Over **100 handcrafted SVG circuit schematics** adapt dynamically to your theme via CSS variables without hardcoded colors.
- ⚡ **Dual Evaluation Pipeline**:
  - **Run (`/run`)**: Sub-second elaboration and linting via Yosys hierarchy checking and Icarus `-Wall` warnings.
  - **Submit (`/submit`)**: Full behavioral simulation against testbenches in VVP, followed by standard cell synthesis in Yosys.
- 🛠️ **Real Hardware Synthesis Metrics**: Goes beyond trivial Boolean pass/fail. Synthesizes accepted designs into gate primitives and reports exact counts for **cells**, **wires**, **wire bits**, **public wires**, **memories**, and **processes**.
- 🔒 **Fortified Docker Sandbox**: Every compilation runs inside a secure, non-root Docker container on ephemeral `/dev/shm` RAM disks with strict CPU limits, memory quotas, and a 64 KB output truncation guard.
- 🚦 **Concurrent Go Worker Pool**: Job queue architecture utilizing buffered Go channels (`JOB_Channel`, `RUN_Channel`) driving dedicated worker instances for high-throughput evaluation.
- 👤 **Google OAuth & User Tracking**: Track your solved challenges, total submissions, and acceptance rates with secure JWT session handling.

---

## 🏗️ System Architecture

```mermaid
sequenceDiagram
    autonumber
    actor User as Engineer (Browser)
    participant UI as Next.js 15 Frontend
    participant API as Go Backend API
    participant Q as Buffered Job Queue
    participant W as Worker Pool
    participant D as Docker Sandbox
    participant DB as PostgreSQL

    User->>UI: Write Verilog and Click Submit
    UI->>API: POST /submit with JWT
    API->>DB: Fetch Hidden Testbench
    API->>Q: Enqueue SubmitRequest
    Q->>W: Assign to leetvari-worker
    W->>D: 1. iverilog compile (3s timeout)
    W->>D: 2. vvp simulate testbench (5s timeout)
    alt Testbench Passes (LEETVARI_PASS)
        W->>D: 3. yosys synthesis and stat-json (5s timeout)
        D-->>W: Extract Hardware Metrics JSON
        W->>DB: Update user stats
        W-->>API: Status Accepted + Metrics
    else Logic Failed
        W-->>API: Status WRONG_ANSWER + Sim Output
    else Syntax Error
        W-->>API: Status Compile Error + Compiler Logs
    end
    API-->>UI: Return JSON Verdict
    UI-->>User: Render Status Badge and Gate Statistics
```

### The 3-Stage Sandbox Execution Pipeline

| Stage | Engine | Purpose | Timeout |
|:---|:---|:---|:---:|
| **1. Elaboration & Syntax** | `iverilog -t null` & `yosys check` | Validates syntax, identifies undeclared nets, detects latch inference warnings | 3.0s |
| **2. Simulation** | `iverilog` + `vvp` | Runs the problem's comprehensive testbench in a dedicated container directory | 5.0s |
| **3. Gate Synthesis** | `yosys synth -auto-top` | Maps RTL to generic gates, calculates wire/cell counts, outputs `stats.json` | 5.0s |

---

## 📚 Problem Curriculum (100 Problems)

LeetVari includes **100 curated problems** complete with circuit diagrams, module specifications, starter templates, and testbenches spanning 10 core disciplines:

```
LeetVari 100-Problem Hardware Track
├── 1. Combinational Logic & Gates    (AND, OR, XOR, MUX, Demux, Encoders, Decoders, Adders, ALU)
├── 2. Sequential Circuits           (Latches, D-FF, JK-FF, T-FF, Shift Regs, Counters, LFSR)
├── 3. Finite State Machines (FSM)    (Mealy/Moore Detectors, Traffic Lights, Vending, Arbiters, PWM)
├── 4. Memory & FIFOs                 (Single-Port RAM, Dual-Port RAM, Sync FIFO, Sync LIFO / Stack)
├── 5. Clock Domain Crossing (CDC)    (2-FF Synchronizer, Pulse Sync, Gray Counters, Async FIFO)
├── 6. Interfaces & Bus Protocols     (UART TX/RX, Baud Gen, SPI Master/Slave, I2C TX, AXI4-Stream, AXI-Lite)
├── 7. DSP & Pipelined Datapaths      (Pipelined Multiplier, MAC, FIR Filter, Moving Avg, CRC-8, Adder Trees)
├── 8. Computer Architecture & RISC-V (32-bit RegFile, RISC-V ALU, ImmGen, Decoder, Hazard Unit, Bypass)
├── 9. Caches & Memory Hierarchy      (Tag Comparator, Direct-Mapped, 2-Way Set Associative, Write Buffers)
└── 10. System Accelerators & NPU     (Processing Elements, Systolic Arrays, ReLU, MaxPool, BRAM LUT, SIMD)
```

<details>
<summary><strong>🔍 Click to view the full breakdown of all 10 modules</strong></summary>

<br/>

### 1. Combinational Logic & Gates
- Fundamental Boolean Gates (`NOT`, `AND`, `OR`, `NAND`, `NOR`, `XOR`, `XNOR`)
- Multiplexers & Demultiplexers (`2-to-1 MUX`, `4-to-1 MUX`, `1-to-2 DEMUX`)
- Decoders & Priority Encoders (`2-to-4 Decoder`, `4-to-2 Priority Encoder`, `7-Segment Display Decoder`)
- Arithmetic Datapaths (`Half Adder`, `Full Adder`, `4-bit Ripple Carry Adder`, `4-bit Magnitude Comparator`, `4-bit ALU`)

### 2. Sequential Logic & Flip-Flops
- Latches (`SR Latch`, `D Latch`)
- Flip-Flops (`D Flip-Flop`, `D-FF with Asynchronous Reset`, `JK Flip-Flop`, `T Flip-Flop`, `SR Flip-Flop`)
- Registers & Counters (`4-bit Shift Register`, `4-bit Up/Down Counter`, `Clock Divider /2`, `Linear Feedback Shift Register`)

### 3. Finite State Machines (FSM)
- Pattern Detectors (`1011 Sequence Detector (Mealy)`, `1011 Sequence Detector (Moore)`)
- System Controllers (`Vending Machine Controller`, `Traffic Light Controller`, `Button Debouncer`)
- Arbiters & Generators (`Priority Arbiter`, `Round-Robin Arbiter`, `PWM Generator`, `Synchronous Edge Detector`)

### 4. Memory & FIFOs
- RAM Architectures (`Single-Port Synchronous RAM`, `Dual-Port RAM with Independent Clocks`)
- Queue Buffers (`Synchronous FIFO with Status Flags`, `Synchronous LIFO / Hardware Stack`)

### 5. Clock Domain Crossing (CDC)
- Synchronization Primitives (`2-Flip-Flop Synchronizer`, `Fast-to-Slow Pulse Synchronizer`)
- Code Converters (`Binary to Gray Code Converter`, `Gray to Binary Code Converter`)
- Multi-Clock Queues (`Dual-Clock Asynchronous FIFO with Gray Pointers`)

### 6. Interfaces & Bus Protocols
- Serial Protocols (`UART Transmitter`, `UART Receiver`, `Baud Rate Generator`, `SPI Master Mode 0`, `SPI Slave Mode 0`, `I2C Master Transmitter`)
- Standard On-Chip Buses:
  - `AXI4-Lite Write Channel Controller` & `AXI4-Lite Read Channel Controller`
  - `AXI4-Stream Broadcaster`, `AXI4-Stream Multiplexer`, `AXI4-Stream Skid Buffer`
  - `AXI4-Stream Width Downconverter (16b to 8b)` & `Width Upconverter (8b to 16b)`

### 7. DSP & Pipelined Datapaths
- Fast Arithmetic (`Pipelined Multiplier`, `Multiply-Accumulate (MAC) Unit`, `8-Input Pipelined Adder Tree`)
- Digital Filtering (`4-Tap FIR Filter`, `4-Sample Moving Average Filter`, `Phase Accumulator / DDS NCO`)
- Data Integrity (`LFSR PRBS Scrambler`, `CRC-8 Serial Frame Generator`, `Even Parity Generator`, `Parity Checker`)

### 8. Computer Architecture & RISC-V
- Register Files (`32-bit x 32 Register File with x0 Hardwired to Zero`)
- Execution Units (`32-bit RISC-V RV32I ALU`, `Immediate Generator (I/S/B/U/J types)`, `Branch Target Calculator`)
- Pipeline Hazards (`Hazard Detection Unit`, `Data Forwarding / Bypass Unit`, `Instruction Decoder`, `Control Unit`)
- Branch Prediction (`2-bit Saturating Branch Counter`, `Next-PC Instruction Fetch Unit`)

### 9. Caches & Memory Hierarchy
- Cache Organization (`Cache Tag Comparator`, `Direct-Mapped Cache Hit/Miss Unit`, `2-Way Set-Associative Cache`)
- Memory Subsystems (`Cache Controller FSM`, `Write Buffer FIFO`, `Tree Pseudo-LRU Replacement Engine`, `Hardware Stream Prefetcher`, `TLB Entry Matcher`)

### 10. System Accelerators & NPU
- Systolic Datapaths (`Processing Element (PE) with Multiply-Accumulate`, `2x2 Systolic Array Grid`)
- Neural Layers (`ReLU Activation Unit`, `2x2 Spatial Max Pooling Unit`, `LUT-based Sigmoid Activation BRAM`)
- Vector Processing (`4-Lane 32-bit SIMD Vector Adder`, `2x2 Matrix Transpose Unit`, `4-Element Dot Product Engine`)
- Memory & Interfaces (`Linear Quantization Unit`, `NPU Weight Buffer`, `NPU Controller FSM`, `AXI-Stream Packetizer`, `AXI4-Stream NPU Wrapper`)

</details>

---

## 📊 Hardware Synthesis Metrics

When a submission passes the functional testbench, LeetVari automatically executes a generic technology mapping via **Yosys**. The resulting JSON telemetry gives you deep insight into circuit area and complexity:

```json
{
  "status": "Accepted",
  "metrics": {
    "number_of_cells": 42,
    "number_of_wires": 68,
    "number_of_wire_bits": 124,
    "number_of_public_wires": 18,
    "number_of_public_wire_bits": 46,
    "number_of_memories": 1,
    "number_of_memory_bits": 512,
    "number_of_processes": 3
  }
}
```

- **Cells**: Total synthesized logic gates and flip-flops (e.g. `$_AND_`, `$_DFF_P_`).
- **Wires & Bits**: Total internal routing lines and multi-bit signal buses.
- **Public Wires**: Named signals preserved from your top-level module ports.
- **Memories & Memory Bits**: Inferred BRAM primitives or multi-dimensional register arrays.
- **Processes**: Synthesized behavioral procedural blocks (`always @(posedge clk)` or `always @*`).

---

## 🚀 Quick Start

### Prerequisites
- **Go**: Version `1.22+`
- **Node.js**: Version `18.18+` (or `20+`)
- **Docker**: For running sandbox containers
- **PostgreSQL**: Version `14+`

---

### Step 1: Clone the Repository
```bash
git clone https://github.com/mujii88/LeetVari.git
cd LeetVari
```

---

### Step 2: Database Setup
Create a PostgreSQL database and initialize the tables:

```sql
CREATE DATABASE leetvari;
\c leetvari;

CREATE TABLE IF NOT EXISTS Users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    total_submissions INTEGER DEFAULT 0,
    problems_solved INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS Problems (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    module VARCHAR(255) NOT NULL,
    difficulty VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    starter_template TEXT NOT NULL,
    testbench TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS user_problem_solved (
    user_id INTEGER REFERENCES Users(id),
    problem_id INTEGER REFERENCES Problems(id),
    PRIMARY KEY (user_id, problem_id)
);
```

---

### Step 3: Docker Sandbox Setup
Build the lightweight Docker evaluation image containing `iverilog` and `yosys`:

```bash
cd backend
docker build -t leetvari-sandbox .
```

Spawn the 3 persistent worker containers sharing the host's `/dev/shm` RAM disk:
```bash
docker run -d --name leetvari-worker-1 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
docker run -d --name leetvari-worker-2 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
docker run -d --name leetvari-worker-3 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
```

---

### Step 4: Backend Configuration & Launch
Create `backend/.env`:
```env
DATABASE_URL=postgres://postgres:password@localhost:5432/leetvari?sslmode=disable
JWT_SECRET=your_super_secret_jwt_key_at_least_32_characters_long
GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
FRONTEND_ORIGIN=http://localhost:3000
PORT=8080
```

Start the Go server:
```bash
go mod tidy
go run main.go
```
The backend will boot up, verify database connectivity, and attach to the 3 Docker worker sandboxes.

---

### Step 5: Frontend Configuration & Launch
In a new terminal window:
```bash
cd frontend
```

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
```

Install dependencies and start the Next.js development server:
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

---

## 📁 Repository Layout

```
LeetVari/
├── backend/
│   ├── assets/              # SVG banners and waveform artwork
│   ├── auth/                # Google OAuth ID-token validation & JWT issuing
│   ├── db/                  # PostgreSQL pool initialization & migrations
│   ├── engine/
│   │   └── evaluator.go     # Docker sandbox caller (iverilog, vvp, yosys)
│   ├── problems_info/
│   │   └── submit.go        # HTTP handlers, worker loop, problem endpoints
│   ├── Dockerfile           # Minimal Debian image with verilog & yosys
│   ├── go.mod / go.sum      # Go dependencies
│   └── main.go              # Server bootstrap, CORS middleware, worker dispatch
│
├── frontend/
│   ├── public/
│   │   └── diagrams/        # 100 theme-adaptive SVG circuit schematics
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx     # Main dual-pane IDE (Editor + Markdown + Logs)
│   │   │   ├── layout.tsx   # Root layout & font injection
│   │   │   ├── globals.css  # CSS theme design tokens (Midnight, Paper, Ember)
│   │   │   └── problems/
│   │   │       └── page.tsx # Problem catalog with Module/Difficulty filters
│   │   ├── components/
│   │   │   ├── code-editor.tsx    # Monaco Editor with Verilog language support
│   │   │   ├── theme-provider.tsx # Theme context switcher
│   │   │   ├── auth-provider.tsx  # Auth state & token storage
│   │   │   └── profile-button.tsx # User profile popup & stats modal
│   │   └── lib/
│   │       ├── config.ts    # API URL resolution
│   │       └── utils.ts     # Classname merging helper
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

---

## 🎯 Verdicts Reference

| Verdict | Badge | Description | Troubleshooting |
|:---|:---:|:---|:---|
| **Accepted** | `✅ Accepted` | Testbench passed all assertions and synthesis succeeded. | Check synthesis metrics to optimize cell and wire counts! |
| **Wrong Answer** | `❌ WRONG_ANSWER` | Code compiled and ran, but one or more test vectors failed. | Inspect the execution log output to see failed input/output vectors. |
| **Compile Error** | `⚠️ Compile Error` | `iverilog` or `yosys` encountered a syntax or elaboration error. | Review the compiler diagnostics pointing to the exact line number. |
| **Time Limit Exceeded** | `⏳ Time Limit Exceeded` | Simulation exceeded the 5.0-second sandbox ceiling. | Check for accidental infinite loops (e.g. `while` loop without `@(posedge clk)` or delay). |
| **Run Time Error** | `💥 Run time error` | Simulation terminated abruptly during execution. | Check for division-by-zero, out-of-bounds array access, or memory allocation bugs. |
| **Warning** | `⚡ Warning` | Elaboration succeeded with warnings (implicit nets, unused signals). | Check `-Wall` warnings in the Run tab before full submission. |

---

## 🔌 API Reference

### 1. `GET /problems`
Returns a list of all problems. If an `Authorization: Bearer <JWT>` header is included, indicates `is_solved: true` for completed problems.

```json
[
  {
    "id": 1,
    "title": "Inverter (NOT Gate)",
    "difficulty": "Easy",
    "module": "Combinational Logic",
    "is_solved": true
  }
]
```

### 2. `GET /problem?id={id}`
Returns the full problem metadata, including the markdown description, module name, starter code template, and solve status.

### 3. `POST /run`
Performs rapid elaboration and linting without executing a testbench.
```json
{
  "code": "module not_gate(input in, output out); assign out = ~in; endmodule"
}
```

### 4. `POST /submit`
Evaluates the design against the hidden testbench in Docker and triggers Yosys synthesis on success.
```json
{
  "code": "module not_gate(input in, output out); assign out = ~in; endmodule",
  "id": 1
}
```

### 5. `POST /login`
Exchanges a Google OAuth ID Token for a secure LeetVari JWT.
```json
{
  "token": "eyJhbGciOiJSUzI1NiIs..."
}
```

### 6. `GET /profile`
Returns user account metrics (`total_submissions`, `problems_solved`, `email`, `name`). Requires Bearer authentication.

---

## 🤝 Contributing

We welcome contributions from the open-source hardware community! Whether you want to add new problems, enhance the testbenches, or improve the UI, here is how you can help:

### Adding a New Problem
1. **Module & Title**: Pick one of the 10 core hardware domains.
2. **Problem Markdown**: Describe the circuit inputs, outputs, operational behavior, and edge cases.
3. **SVG Schematic**: Add a clean SVG diagram to `frontend/public/diagrams/`.
   - **Crucial Rule**: Use CSS theme variables `var(--lv-text)` and `var(--lv-text-2)` with `fill="none"` — **do not hardcode hex or RGB colors** so that all themes render beautifully!
4. **Starter Template**: Provide clean Verilog module header with input/output port lists.
5. **Testbench**: Write a self-checking testbench that outputs the magic string `LEETVARI_PASS` upon completion:
   ```verilog
   if (errors == 0) begin
       $display("LEETVARI_PASS");
   end else begin
       $display("FAIL: %0d vector(s) failed", errors);
   end
   $finish;
   ```

---

## 📜 License

This project is open-source and available under the terms of the [MIT License](LICENSE) — feel free to use, modify, and distribute it for personal, educational, or commercial projects. See the [LICENSE](LICENSE) file for the full text.

<div align="center">
  <br/>
  <p>Engineered with ❤️ for Hardware Engineers by <a href="https://github.com/mujii88">@mujii88</a></p>
</div>
