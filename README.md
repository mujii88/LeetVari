<div align="center">
  <img src="assets/banner.svg" alt="LeetVari — Write Verilog, Get Instant Verdicts" width="100%"/>

  <br/><br/>

  <a href="https://github.com/mujii88/LeetVari">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=2800&pause=900&color=F89F1B&center=true&vCenter=true&width=680&lines=%E2%9A%A1+LeetCode+for+Hardware+Engineers;%F0%9F%9A%80+Write+Verilog+in+Browser+%C2%B7+Instant+EDA+Verdicts;%F0%9F%9B%A0%EF%B8%8F+Zero+Vivado.+Zero+Quartus.+Docker+Sandboxed;%F0%9F%94%A5+v1.0+with+100%2B+Problems+%C2%B7+Add+Yours+via+PR!" alt="Typing SVG" />
  </a>

  <p>Run testbenches instantly. Get real gate counts.<br/><strong>No Vivado. No Quartus. No setup. Just code.</strong></p>

  <p>
    <a href="https://github.com/mujii88/LeetVari/stargazers"><img src="https://img.shields.io/github/stars/mujii88/LeetVari?style=for-the-badge&logo=github&color=f89f1b&labelColor=1a1a2e" alt="Stars"/></a>
    <a href="https://github.com/mujii88/LeetVari/network/members"><img src="https://img.shields.io/github/forks/mujii88/LeetVari?style=for-the-badge&logo=git&color=61afef&labelColor=1a1a2e" alt="Forks"/></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-2cbb5d?style=for-the-badge&labelColor=1a1a2e" alt="MIT License"/></a>
    <a href="https://github.com/mujii88/LeetVari/issues"><img src="https://img.shields.io/github/issues/mujii88/LeetVari?style=for-the-badge&color=e06c75&labelColor=1a1a2e" alt="Issues"/></a>
  </p>

  <p>
    <a href="#-get-started-in-3-minutes">Get Started</a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#-how-it-works">How It Works</a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#-100-problems-and-growing">Problems</a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#-contributing--adding-problems">Contribute</a>
  </p>

  <br/>
</div>

<!-- ============================================================ -->

## 🧠 What is LeetVari?

> **The first open-source online judge built specifically for digital logic and Verilog.**

Traditional HDL practice means downloading 20+ GB EDA suites, fighting with license servers, and writing your own testbenches from scratch.

**LeetVari gives you everything in the browser:**

<table>
<tr>
<td width="50%" valign="top">

### ✍️ Write
- Monaco Editor with **Verilog syntax highlighting**
- 3 themes: **Midnight** 🌙 · **Paper** ☀️ · **Ember** 🔥
- Font zoom, reset-to-template, fullscreen mode

</td>
<td width="50%" valign="top">

### ⚡ Submit
- **Compile** → `iverilog` checks your syntax
- **Simulate** → `vvp` runs hidden testbenches
- **Synthesize** → `yosys` counts your gates

</td>
</tr>
</table>

Every submission runs inside an **isolated Docker sandbox** — your code can never touch the host system.

---

## 🏗️ How It Works

```
  You write Verilog          Hit Submit              Get Verdict + Metrics
 ┌──────────────┐       ┌───────────────────┐       ┌────────────────────┐
 │  module foo(  │       │  Docker Sandbox   │       │  ✅ Accepted       │
 │    input a,   │ ────▶ │  ┌─────────────┐  │ ────▶ │                    │
 │    output y   │       │  │ 1. iverilog  │  │       │  Cells:  42        │
 │  );           │       │  │ 2. vvp       │  │       │  Wires:  68        │
 │  assign y=~a; │       │  │ 3. yosys     │  │       │  Memory: 512 bits  │
 │  endmodule    │       │  └─────────────┘  │       │  Procs:  3         │
 └──────────────┘       └───────────────────┘       └────────────────────┘
```

Not just pass/fail — **LeetVari synthesizes your design into actual gates** and tells you exactly how efficient it is.

<details>
<summary><b>🔬 Technical Architecture (Click to expand)</b></summary>
<br/>

**Tech Stack**: Go backend · Next.js 15 + React 19 frontend · PostgreSQL · Docker

```mermaid
graph LR
    A[Browser] -->|POST /submit| B[Go API]
    B -->|Fetch Testbench| C[(PostgreSQL)]
    B -->|Job Queue| D[Worker Pool]
    D -->|docker exec| E[Sandbox]
    E -->|iverilog + vvp + yosys| F[Verdict + Metrics]
    F --> B --> A
```

| Stage | Engine | What It Does | Timeout |
|:---|:---|:---|:---:|
| **Compile** | `iverilog` | Syntax check + elaboration | 3s |
| **Simulate** | `vvp` | Run hidden testbench | 5s |
| **Synthesize** | `yosys` | Map to gates, extract metrics | 5s |

**Security:** Non-root containers · `/dev/shm` RAM-only filesystem · 64 KB output cap · CPU/memory limits

</details>

---

## 📚 100+ Problems and Growing

LeetVari **v1.0** ships with **100 curated problems** — from basic gates to NPU accelerators. Each problem includes a description, circuit schematic, starter template, and a rigorous testbench.

**But this is just the beginning.** The problem set is community-driven — anyone can submit new problems via pull requests!

<table>
<tr>
<td>

| # | Module | Problems |
|---|--------|----------|
| 1 | **Combinational Logic** | AND, MUX, ALU, Adders... |
| 2 | **Sequential Circuits** | Flip-Flops, Counters, LFSR... |
| 3 | **Finite State Machines** | Mealy/Moore, Traffic Light... |
| 4 | **Memory & FIFOs** | RAM, FIFO, Stack... |
| 5 | **Clock Domain Crossing** | 2-FF Sync, Async FIFO... |

</td>
<td>

| # | Module | Problems |
|---|--------|----------|
| 6 | **Interfaces & Protocols** | UART, SPI, I2C, AXI... |
| 7 | **DSP & Datapaths** | FIR Filter, MAC, CRC... |
| 8 | **RISC-V Architecture** | RegFile, ALU, Hazards... |
| 9 | **Caches & Memory** | Direct-Mapped, LRU, TLB... |
| 10 | **NPU & Accelerators** | Systolic Array, SIMD... |

</td>
</tr>
</table>

<details>
<summary><b>📋 Full problem list (all 10 modules)</b></summary>
<br/>

**1. Combinational Logic** — NOT, AND, OR, NAND, NOR, XOR, XNOR, 2-to-1 MUX, 4-to-1 MUX, 1-to-2 DEMUX, 2-to-4 Decoder, 4-to-2 Encoder, 7-Segment Decoder, Half Adder, Full Adder, 4-bit Comparator, 4-bit ALU

**2. Sequential Circuits** — SR Latch, D Latch, D-FF, D-FF (Async Reset), JK-FF, T-FF, SR-FF, Shift Register, Up/Down Counter, Clock Divider, LFSR

**3. Finite State Machines** — 1011 Mealy Detector, 1011 Moore Detector, Vending Machine, Traffic Light, Debouncer, Priority Arbiter, Round-Robin Arbiter, PWM Generator, Edge Detector

**4. Memory & FIFOs** — Single-Port RAM, Dual-Port RAM, Sync FIFO, Sync LIFO (Stack)

**5. Clock Domain Crossing** — 2-FF Synchronizer, Pulse Synchronizer, Binary-to-Gray, Gray-to-Binary, Async FIFO

**6. Interfaces & Protocols** — UART TX, UART RX, Baud Generator, SPI Master, SPI Slave, I2C TX, AXI-Lite Write, AXI-Lite Read, AXI-Stream Broadcaster, AXI-Stream MUX, AXI-Stream Skid Buffer, AXI-Stream Downconverter, AXI-Stream Upconverter

**7. DSP & Datapaths** — Pipelined Multiplier, MAC Unit, Adder Tree, FIR Filter, Moving Average, Phase Accumulator, LFSR Scrambler, CRC-8, Parity Generator, Parity Checker

**8. RISC-V Architecture** — 32x32 Register File, RISC-V ALU, Immediate Generator, Branch Target, Hazard Unit, Forwarding Unit, Instruction Decoder, Control Unit, Saturating Counter, Fetch Unit

**9. Caches & Memory** — Tag Comparator, Direct-Mapped Cache, 2-Way Set-Associative, Cache FSM, Write Buffer, Pseudo-LRU, Prefetcher, TLB Entry

**10. NPU & Accelerators** — Processing Element, 2x2 Systolic Array, ReLU, Max Pool, LUT Sigmoid, SIMD Adder, Matrix Transpose, Dot Product, Quantizer, Weight Buffer, NPU Controller FSM, AXI-Stream Packetizer, NPU Wrapper

</details>

---

## 🚀 Get Started in 3 Minutes

**Prerequisites:** Go 1.22+ · Node.js 18+ · Docker · PostgreSQL

```bash
# 1. Clone
git clone https://github.com/mujii88/LeetVari.git && cd LeetVari

# 2. Build the sandbox
cd backend && docker build -t leetvari-sandbox .
docker run -d --name leetvari-worker-1 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
docker run -d --name leetvari-worker-2 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
docker run -d --name leetvari-worker-3 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity

# 3. Start backend (set .env first — see below)
go mod tidy && go run main.go

# 4. Start frontend (in a new terminal)
cd frontend && npm install && npm run dev
```

<details>
<summary><b>📝 Environment variables</b></summary>

**`backend/.env`**
```env
DATABASE_URL=postgres://postgres:password@localhost:5432/leetvari?sslmode=disable
JWT_SECRET=your_super_secret_jwt_key_at_least_32_characters_long
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
FRONTEND_ORIGIN=http://localhost:3000
PORT=8080
```

**`frontend/.env.local`**
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

**Database Schema**
```sql
CREATE DATABASE leetvari;

CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    total_submissions INTEGER DEFAULT 0,
    problems_solved INTEGER DEFAULT 0
);

CREATE TABLE Problems (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL, module VARCHAR(255) NOT NULL,
    difficulty VARCHAR(50) NOT NULL, description TEXT NOT NULL,
    starter_template TEXT NOT NULL, testbench TEXT NOT NULL
);

CREATE TABLE user_problem_solved (
    user_id INTEGER, problem_id INTEGER,
    PRIMARY KEY (user_id, problem_id)
);
```

</details>

---

## 🤝 Contributing & Adding Problems

**LeetVari is built to grow.** We want hundreds of problems covering every corner of digital design — and we need your help!

### 🆕 How to Add a New Problem

1. **Write the problem description** in Markdown (inputs, outputs, behavior, edge cases)
2. **Create an SVG schematic** in `frontend/public/diagrams/`
   - ⚠️ **Use `var(--lv-text)` and `var(--lv-text-2)` for colors** — never hardcode hex values!
3. **Write a starter template** (module header with ports)
4. **Write a testbench** that prints `LEETVARI_PASS` on success:
   ```verilog
   if (errors == 0) $display("LEETVARI_PASS");
   else $display("FAIL: %0d errors", errors);
   $finish;
   ```
5. **Insert into the Problems table** and open a PR!

> 💡 **Not a Verilog expert?** You can also contribute by improving documentation, reporting bugs, or suggesting problem ideas in [Issues](https://github.com/mujii88/LeetVari/issues).

---

## 📁 Project Structure

```
LeetVari/
├── backend/
│   ├── engine/evaluator.go   # Sandbox execution (iverilog → vvp → yosys)
│   ├── problems_info/        # HTTP handlers & worker pool
│   ├── auth/                 # Google OAuth + JWT
│   ├── db/                   # PostgreSQL connection
│   ├── Dockerfile            # Sandbox image (Debian + iverilog + yosys)
│   └── main.go               # Server entrypoint
│
├── frontend/
│   ├── public/diagrams/      # 100+ SVG circuit schematics (theme-adaptive)
│   └── src/
│       ├── app/page.tsx      # Main IDE workspace
│       ├── app/problems/     # Filterable problem catalog
│       └── components/       # Monaco editor, themes, auth, profile
│
└── README.md
```

---

<div align="center">
  <h3>⭐ If LeetVari helps you learn hardware design, give it a star!</h3>
  <p>It helps others discover the project and motivates us to keep building.</p>

  <a href="https://github.com/mujii88/LeetVari/stargazers"><img src="https://img.shields.io/github/stars/mujii88/LeetVari?style=for-the-badge&logo=github&color=f89f1b&labelColor=1a1a2e" alt="Star LeetVari"/></a>

  <br/><br/>

  <p>
    <a href="LICENSE"><strong>MIT Licensed</strong></a> — use it, modify it, ship it.
  </p>

  <sub>Engineered with ❤️ for Hardware Engineers by <a href="https://github.com/mujii88">@mujii88</a></sub>
</div>
