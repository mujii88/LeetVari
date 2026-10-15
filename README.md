<div align="center">
  <a href="https://github.com/mujii88/LeetVari">
    <img src="assets/banner.svg" alt="LeetVari — The Competitive Hardware Programming Platform" width="100%"/>
  </a>

  <br/><br/>

  <a href="https://github.com/mujii88/LeetVari">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=2800&pause=900&color=F89F1B&center=true&vCenter=true&width=700&lines=%E2%9A%A1+LeetCode+for+Hardware+Engineers;%F0%9F%9A%80+Write+Verilog+in+Browser+%C2%B7+Instant+EDA+Verdicts;%F0%9F%9B%A0%EF%B8%8F+Zero+Vivado.+Zero+Quartus.+Docker+Sandboxed;%F0%9F%94%A5+v1.0+with+100%2B+Problems+%C2%B7+Add+Yours+via+PR!" alt="Typing SVG" />
  </a>

  <p>
    <strong>Write Verilog in your browser · Run automated testbenches · Get real silicon gate counts in milliseconds.</strong><br/>
    <em>Zero Vivado. Zero Quartus. Zero license daemons. Pure digital design speed.</em>
  </p>

  <p>
    <a href="https://github.com/mujii88/LeetVari/stargazers"><img src="https://img.shields.io/github/stars/mujii88/LeetVari?style=for-the-badge&logo=github&color=f89f1b&labelColor=0d1117" alt="GitHub Stars"/></a>
    <a href="https://github.com/mujii88/LeetVari/network/members"><img src="https://img.shields.io/github/forks/mujii88/LeetVari?style=for-the-badge&logo=git&color=61afef&labelColor=0d1117" alt="Forks"/></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-2cbb5d?style=for-the-badge&labelColor=0d1117" alt="MIT License"/></a>
    <a href="https://github.com/mujii88/LeetVari/issues"><img src="https://img.shields.io/github/issues/mujii88/LeetVari?style=for-the-badge&color=e06c75&labelColor=0d1117" alt="Issues"/></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Verilog-2005-4c1?style=flat-square&logo=microchip&logoColor=white&color=f89f1b" alt="Verilog 2005"/>
    <img src="https://img.shields.io/badge/Go-1.22+-00ADD8?style=flat-square&logo=go&logoColor=white" alt="Go 1.22"/>
    <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 15"/>
    <img src="https://img.shields.io/badge/Docker-Sandboxed-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker"/>
    <img src="https://img.shields.io/badge/Yosys-Synthesis-98c379?style=flat-square" alt="Yosys"/>
    <img src="https://img.shields.io/badge/Icarus_Verilog-Sim-61afef?style=flat-square" alt="Icarus Verilog"/>
  </p>

  <p>
    <a href="#-the-problem-vs-the-leetvari-way"><b>Why LeetVari</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#-how-it-works--architecture"><b>Architecture</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#-100-problems--10-hardware-tracks"><b>100+ Problems</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#-get-started-in-3-minutes"><b>Quick Start</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#-contribute--add-your-own-problems"><b>Contribute via PR</b></a>
  </p>

  <br/>
</div>

---

## ⚡ The Problem vs. The LeetVari Way

Software developers have **LeetCode**, **Codeforces**, and **HackerRank** to practice algorithms in seconds. 

Hardware engineers have historically been stuck downloading **40+ GB commercial EDA packages**, fighting license daemons, and spending hours writing boilerplate testbenches just to verify an adder or FIFO.

**LeetVari fixes this forever:**

| Feature | ❌ Traditional HDL Workflow | ⚡ The LeetVari Experience |
|:---|:---|:---|
| **Environment Setup** | 2–4 hours (40 GB download, licenses, drivers) | **0 seconds** — Open your browser and code |
| **Verification Loop** | Write 100-line testbenches by hand | **Automated** against hidden test vectors |
| **Feedback Speed** | 5–15 minutes compilation & waveform inspection | **~20 milliseconds** instant automated verdict |
| **Synthesis & Metrics** | Dig through 2,000-line terminal logs | **Instant cell, net, and wire count breakdown** |
| **Accessibility** | Requires high-end workstation | **Runs on any device** (even a phone or tablet) |

---

## 🏗️ How It Works & Architecture

Every time you hit **Submit**, your Verilog code is dispatched through a concurrent Go worker pool into an isolated, ephemeral Docker container operating entirely in RAM:

<p align="center">
  <img src="assets/architecture.svg" alt="LeetVari Execution Architecture" width="100%"/>
</p>

### The 3-Engine Hardware Verification Pipeline

```
 ┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
 │   1. iverilog   │ ────▶ │     2. vvp      │ ────▶ │    3. yosys     │
 │  Elaboration    │       │   Simulation    │       │    Synthesis    │
 └─────────────────┘       └─────────────────┘       └─────────────────┘
   • Syntax Check            • 100 Test Vectors        • Map to Tech Gates
   • Port Mapping            • Timing Checks           • Extract Cell Counts
   • Timeout: 3s             • Timeout: 5s             • Wires & Memory Bits
```

- **`iverilog` (AST & Elaboration)**: Performs strict Verilog-2005 syntax validation, hierarchy elaboration, and port-width checking.
- **`vvp` (Simulation Sandbox)**: Executes the hidden problem testbench in a RAM-only `/dev/shm` sandbox with strict memory and CPU caps.
- **`yosys` (Gate-Level Synthesis)**: Synthesizes your RTL directly into standard logic cells (`AND`, `OR`, `XOR`, `MUX`, `DFF`), reporting the exact silicon footprint of your design.

---

## 🔬 Silicon Metrics: Beyond Just "Pass / Fail"

Software online judges only measure execution time and memory footprint. **LeetVari measures silicon reality:**

<table>
<tr>
<td width="50%" valign="top">

### ⏱️ Timing & Verification
- **Execution Latency**: Wall-clock time to pass all test vectors.
- **Vector Coverage**: Exact count of passing test vectors (e.g. `100/100`).
- **Assertion Failure Tracing**: Immediate feedback if a state machine locks up or an edge is missed.

</td>
<td width="50%" valign="top">

### 📐 Silicon Area & Synthesis
- **Cell Count**: How many raw logic gates your Verilog synthesized into.
- **D-Flip-Flop (DFF) Count**: State and pipeline register cost.
- **Wire & Net Complexity**: Interconnect and routing density.
- **Memory Footprint**: Registers vs. synthesized Block RAM bits.

</td>
</tr>
</table>

---

## 📚 100+ Problems & 10 Hardware Tracks

> 🚀 **v1.0 ships with 100 curated challenges** spanning fundamental digital logic up to neural network accelerators.  
> **And this is just the beginning.** LeetVari is open-source and community-driven — anyone can propose and add new problems!

| # | Domain Track | Challenges | Difficulty | Core Topics |
|:---:|:---|:---:|:---:|:---|
| **01** | **Combinational Logic** | `17` | Easy · Med | MUX, ALU, Adders, Priority Encoders, Decoders |
| **02** | **Sequential Circuits** | `11` | Easy · Med | Flip-Flops, Shift Registers, Counters, LFSR |
| **03** | **Finite State Machines** | `9` | Medium | Mealy/Moore Detectors, Traffic Lights, Arbiters, PWM |
| **04** | **Memory & FIFOs** | `4` | Med · Hard | Single/Dual-Port RAM, Sync FIFO, Stack (LIFO) |
| **05** | **Clock Domain Crossing (CDC)** | `5` | Med · Hard | 2-FF Sync, Pulse Synchronizer, Gray Code, Async FIFO |
| **06** | **Interfaces & Protocols** | `13` | Med · Hard | UART TX/RX, SPI Master/Slave, I2C, AXI4-Lite, AXI-Stream |
| **07** | **DSP & Pipelined Datapaths** | `10` | Med · Hard | Pipelined Multiplier, MAC Unit, FIR Filter, CRC-8 |
| **08** | **RISC-V Architecture** | `10` | Med · Hard | 32-bit RegFile, ALU, Branch Target, Hazard & Forwarding |
| **09** | **Caches & Memory Hierarchy** | `8` | Med · Hard | Direct-Mapped, 2-Way Set-Assoc, Pseudo-LRU, TLB Entry |
| **10** | **System Accelerators & NPU** | `13` | Hard | Processing Elements (PE), 2x2 Systolic Array, SIMD, Quantizer |

<details>
<summary><b>🔍 Click here to view the complete problem curriculum (100 Problems)</b></summary>
<br/>

#### 1. Combinational Logic (17)
`NOT Gate` · `AND Gate` · `OR Gate` · `NAND Gate` · `NOR Gate` · `XOR Gate` · `XNOR Gate` · `2-to-1 Multiplexer` · `4-to-1 Multiplexer` · `1-to-2 Demultiplexer` · `2-to-4 Decoder` · `4-to-2 Priority Encoder` · `7-Segment Display Decoder` · `Half Adder` · `Full Adder` · `4-bit Comparator` · `4-bit Arithmetic Logic Unit (ALU)`

#### 2. Sequential Circuits (11)
`SR Latch` · `D Latch` · `D Flip-Flop` · `D Flip-Flop with Async Reset` · `JK Flip-Flop` · `T Flip-Flop` · `SR Flip-Flop` · `4-bit Shift Register` · `4-bit Up/Down Counter` · `Clock Divider by 2` · `4-bit LFSR`

#### 3. Finite State Machines (9)
`1011 Sequence Detector (Mealy)` · `1011 Sequence Detector (Moore)` · `Vending Machine FSM` · `Traffic Light Controller` · `Debouncer Circuit` · `Priority Arbiter` · `Round-Robin Arbiter` · `PWM Generator` · `Edge Detector (Rising/Falling)`

#### 4. Memory & FIFOs (4)
`Single-Port RAM` · `Simple Dual-Port RAM` · `Synchronous FIFO` · `Synchronous LIFO (Stack)`

#### 5. Clock Domain Crossing (5)
`2-FF Synchronizer` · `Pulse Synchronizer` · `Binary-to-Gray Converter` · `Gray-to-Binary Converter` · `Asynchronous FIFO`

#### 6. Interfaces & Bus Protocols (13)
`UART Transmitter (TX)` · `UART Receiver (RX)` · `Baud Rate Generator` · `SPI Master (Mode 0)` · `SPI Slave` · `I2C Master Transmitter` · `AXI4-Lite Write Master` · `AXI4-Lite Read Master` · `AXI-Stream Broadcaster` · `AXI-Stream Multiplexer` · `AXI-Stream Skid Buffer` · `AXI-Stream Downconverter (32b to 8b)` · `AXI-Stream Upconverter (8b to 32b)`

#### 7. DSP & Pipelined Datapaths (10)
`Pipelined Multiplier (2-stage)` · `Multiply-Accumulate (MAC) Unit` · `4-Input Adder Tree` · `3-Tap FIR Filter` · `Moving Average Filter (4-sample)` · `Phase Accumulator (NCO/DDS)` · `LFSR Pseudo-Random Scrambler` · `CRC-8 Generator` · `Even Parity Generator` · `Parity Checker with Error Flag`

#### 8. RISC-V Computer Architecture (10)
`32-bit Register File (32x32)` · `RISC-V 32-bit ALU` · `Immediate Generator (I/S/B/J-type)` · `Branch Target Calculator` · `Hazard Detection Unit` · `Forwarding Unit` · `Instruction Decoder` · `Main Control Unit` · `2-bit Saturating Branch Predictor` · `Instruction Fetch Unit (PC + 4)`

#### 9. Caches & Memory Hierarchy (8)
`Cache Tag Comparator` · `Direct-Mapped Cache Controller` · `2-Way Set-Associative Cache Tag Array` · `Cache Controller FSM` · `Write Buffer (FIFO-backed)` · `Pseudo-LRU (Tree PLRU)` · `Stream Buffer Prefetcher` · `Translation Lookaside Buffer (TLB) Entry`

#### 10. System Accelerators & NPU (13)
`Processing Element (PE)` · `2x2 Systolic Array Core` · `ReLU Activation Unit` · `Max Pooling Unit (2x2)` · `LUT-based Sigmoid Activation` · `SIMD 8-bit Vector Adder (4-lane)` · `4x4 Matrix Transpose Unit` · `Dot Product Engine (4-element)` · `Weight Quantizer (FP16 to INT8)` · `Weight Double-Buffer (Ping-Pong)` · `NPU Controller FSM` · `AXI-Stream to Matrix Packetizer` · `NPU Core Top Wrapper`

</details>

---

## 🚀 Get Started in 3 Minutes

### Prerequisites
- **Go 1.22+**
- **Node.js 18+** & npm
- **Docker**
- **PostgreSQL**

```bash
# 1. Clone the repository
git clone https://github.com/mujii88/LeetVari.git
cd LeetVari

# 2. Build & launch the Docker sandboxes (RAM-backed /dev/shm)
cd backend && docker build -t leetvari-sandbox .
docker run -d --name leetvari-worker-1 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
docker run -d --name leetvari-worker-2 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity
docker run -d --name leetvari-worker-3 -v /dev/shm:/dev/shm leetvari-sandbox sleep infinity

# 3. Start the Go backend
go run main.go

# 4. Start the Next.js frontend (in a separate terminal)
cd ../frontend && npm install && npm run dev
```

Visit [`http://localhost:3000`](http://localhost:3000) and start writing Verilog!

<details>
<summary><b>🔧 Configuration & Environment (.env)</b></summary>
<br/>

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

</details>

---

## 🤝 Contribute & Add Your Own Problems

**LeetVari is designed to be a living, community-expanded platform.** We welcome problems across every domain — from basic logic gates to PCIe, NVMe, RISC-V extensions, and DSP cores!

### Adding a New Problem in 3 Steps

1. **Problem Description**: Describe the interface ports, behavior, clocking rules, and edge cases.
2. **Circuit Diagram**: Add an SVG schematic to `frontend/public/diagrams/`.
3. **Hidden Testbench**: Write a Verilog testbench that outputs `LEETVARI_PASS` upon success:
   ```verilog
   initial begin
     // Test sequence...
     if (errors == 0) begin
       $display("LEETVARI_PASS");
     end else begin
       $display("FAIL: %0d vector mismatch(es)", errors);
     end
     $finish;
   end
   ```
4. **Submit a Pull Request**: Submit your problem to the `Problems` seed table and open a PR!

---

## 🗺️ Roadmap & What's Next

- [ ] **Interactive Waveform Viewer**: In-browser VCD/GTKWave waveform viewer directly inside the submission modal.
- [ ] **SystemVerilog Support**: Full SystemVerilog-2012 syntax checking and assertion verification.
- [ ] **Leaderboard & Silicon Optimization Contests**: Compete for the lowest gate count and highest fMax on standard benchmark problems.
- [ ] **FPGA Bitstream Target**: One-click NextPNR flow to generate bitstreams for open-source FPGA targets (e.g. Ice40 / ECP5).

---

<div align="center">
  <br/>
  <h3>⭐ If LeetVari helps you sharpen your digital design skills, star the repository!</h3>
  <p>Every star helps more hardware engineers discover the platform and motivates new problem additions.</p>

  <a href="https://github.com/mujii88/LeetVari/stargazers">
    <img src="https://img.shields.io/github/stars/mujii88/LeetVari?style=for-the-badge&logo=github&color=f89f1b&labelColor=0d1117" alt="Star LeetVari"/>
  </a>

  <br/><br/>

  <p>
    Distributed under the <strong><a href="LICENSE">MIT License</a></strong>.<br/>
    Built with ❤️ for digital design engineers, FPGA hackers, and silicon architects worldwide by <a href="https://github.com/mujii88">@mujii88</a>.
  </p>
</div>
