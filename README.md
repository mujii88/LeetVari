<div align="center">
  <a href="https://github.com/mujii88/LeetVari">
    <img src="assets/banner.svg" alt="LeetVari — The Open Source RTL Verification Platform" width="100%"/>
  </a>

  <br/><br/>

  <a href="https://github.com/mujii88/LeetVari">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=17&duration=3000&pause=1000&color=F59E0B&center=true&vCenter=true&width=740&lines=The+Open-Source+Verification+Judge+for+Hardware+Engineers;Automated+Verilog+Simulation+%26+Gate+Synthesis+in+RAM;Zero+Vivado.+Zero+Quartus.+100%25+Docker+Sandboxed;v1.0+Ships+with+100%2B+Problems+%C2%B7+Community+Driven" alt="Typing SVG" />
  </a>

  <p>
    <strong>The browser-native online judge for digital logic, FPGA engineers, and computer architects.</strong><br/>
    <em>Zero Vivado. Zero Quartus. Zero license daemons. Real silicon gate counts in milliseconds.</em>
  </p>

  <p>
    <a href="https://github.com/mujii88/LeetVari/stargazers"><img src="https://img.shields.io/badge/GitHub-Star-18181b?style=flat-square&logo=github&logoColor=white" alt="GitHub Star"/></a>
    <a href="https://github.com/mujii88/LeetVari"><img src="https://img.shields.io/badge/Release-v1.0.0-18181b?style=flat-square&logo=git&logoColor=f59e0b" alt="Release v1.0.0"/></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-18181b?style=flat-square&logo=open-source-initiative&logoColor=22c55e" alt="MIT License"/></a>
    <a href="https://github.com/mujii88/LeetVari/pulls"><img src="https://img.shields.io/badge/PRs-Welcome-18181b?style=flat-square&logo=github&logoColor=60a5fa" alt="PRs Welcome"/></a>
    <img src="https://img.shields.io/badge/Verilog-IEEE_1364--2005-18181b?style=flat-square&logo=microchip&logoColor=f59e0b" alt="Verilog 2005"/>
    <img src="https://img.shields.io/badge/Go-1.22+-18181b?style=flat-square&logo=go&logoColor=38bdf8" alt="Go 1.22"/>
    <img src="https://img.shields.io/badge/Next.js-15-18181b?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 15"/>
    <img src="https://img.shields.io/badge/Docker-RAM_Sandbox-18181b?style=flat-square&logo=docker&logoColor=38bdf8" alt="Docker RAM Sandbox"/>
  </p>

  <p>
    <a href="#why-leetvari"><b>Why LeetVari</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#architecture"><b>Architecture</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#problems"><b>100+ Problems</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#quickstart"><b>Quick Start</b></a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#contribute"><b>Contribute via PR</b></a>
  </p>

  <br/>
</div>

---

<a id="why-leetvari"></a>
## ⚖️ The Paradigm Shift: Traditional EDA vs. LeetVari

Software developers have long enjoyed platforms like **LeetCode** and **Codeforces** to test algorithms interactively in seconds. 

In contrast, digital logic designers have historically been burdened by **40+ GB commercial EDA packages**, fragile license servers, and hours of boilerplate testbench writing just to evaluate basic sequential circuits or bus converters.

**LeetVari transforms digital design practice into an instant, browser-native experience:**

| Workflow Dimension | Traditional Commercial EDA (Vivado / Quartus) | The LeetVari Environment |
|:---|:---|:---|
| **Environment Setup** | 40+ GB download, license daemons, OS restrictions | **Zero install** — Immediate execution in any modern browser |
| **Verification Loop** | Write boilerplate testbenches & file I/O by hand | **Automated** against hidden test vector suites |
| **Iteration Speed** | 5–15 minutes compilation & waveform generation | **~20 milliseconds** sub-second feedback loop |
| **Synthesis Feedback** | Dig through thousands of lines of terminal logs | **Real-time silicon metrics**: Cell, Net & Memory counts |
| **Hardware Footprint** | Demands a high-end multi-core workstation | **Runs anywhere**: Desktop, laptop, or mobile browser |

---

<a id="architecture"></a>
## 🏗️ Execution Architecture

Every submission is dispatched asynchronously via Go buffered worker channels into an ephemeral, memory-isolated Docker sandbox:

<p align="center">
  <img src="assets/architecture.svg" alt="LeetVari Execution Architecture" width="100%"/>
</p>

### The Three-Stage Hardware Verification Pipeline

- **`iverilog` (AST & Elaboration)**: Performs strict Verilog-2005 syntax validation, hierarchy elaboration, and port-width checking within a **3-second execution cap**.
- **`vvp` (Simulation Sandbox)**: Executes the hidden problem testbench in a RAM-only `/dev/shm` sandbox with strict memory and CPU limits within a **5-second cap**.
- **`yosys` (Gate-Level Synthesis)**: Synthesizes your RTL directly into standard logic cells (`AND`, `OR`, `XOR`, `MUX`, `DFF`), reporting the exact silicon footprint of your design within a **5-second cap**.

---

## 🔬 Silicon Metrics: Beyond Just "Pass / Fail"

Software online judges only measure execution latency and heap allocation. **LeetVari measures silicon reality:**

<table>
<tr>
<td width="50%" valign="top">

### ⏱️ Timing & Verification
- **Execution Latency**: Wall-clock time to pass all test vectors.
- **Vector Coverage**: Exact count of passing test vectors (e.g. `256/256`).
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

<a id="problems"></a>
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
<summary><b>🔍 Click here to view the complete problem curriculum (First 100 Problems)</b></summary>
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

<a id="quickstart"></a>
## 🚀 Quick Start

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

Open [`http://localhost:3000`](http://localhost:3000) to begin writing and verifying RTL.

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

<a id="contribute"></a>
## 🤝 Contribute & Add Your Own Problems

**LeetVari is designed to be a living, community-expanded platform.** We welcome problems across every domain — from basic logic gates to PCIe, NVMe, RISC-V extensions, and DSP cores!

### Adding a New Problem in 3 Steps

1. **Problem Specification**: Define interface ports, behavior, clocking rules, and edge cases.
2. **Circuit Diagram**: Add an SVG schematic to `frontend/public/diagrams/`.
3. **Hidden Testbench**: Write a Verilog testbench that outputs `LEETVARI_PASS` upon success:
   ```verilog
   initial begin
     // Test stimulus...
     if (errors == 0) begin
       $display("LEETVARI_PASS");
     end else begin
       $display("FAIL: %0d vector mismatch(es)", errors);
     end
     $finish;
   end
   ```
4. **Submit a Pull Request**: Add your problem to the `Problems` seed table and open a PR!

---

## 🗺️ Roadmap

- [ ] **Interactive Waveform Viewer**: In-browser VCD/GTKWave waveform viewer directly inside the submission modal.
- [ ] **SystemVerilog Support**: Full SystemVerilog-2012 syntax checking and assertion verification.
- [ ] **Leaderboard & Silicon Optimization Contests**: Compete for lowest gate count and highest fMax on standard benchmarks.
- [ ] **FPGA Bitstream Target**: NextPNR flow to generate bitstreams for open-source FPGA targets (Ice40 / ECP5).

---

<div align="center">
  <br/>
  <h3>⭐ Star LeetVari on GitHub</h3>
  <p>If LeetVari helps you sharpen your digital design skills or prepare for silicon engineering interviews,<br/>give the project a star — it helps the open-source hardware community grow.</p>

  <a href="https://github.com/mujii88/LeetVari/stargazers">
    <img src="https://img.shields.io/badge/⭐_Star_LeetVari-on_GitHub-18181b?style=for-the-badge&logo=github&logoColor=f59e0b&labelColor=090a0f" alt="Star LeetVari on GitHub"/>
  </a>

  <br/><br/>

  <p>
    Distributed under the <strong><a href="LICENSE">MIT License</a></strong>.<br/>
    Crafted with precision for hardware engineers, FPGA designers, and computer architects by <a href="https://github.com/mujii88">@mujii88</a>.
  </p>
</div>
