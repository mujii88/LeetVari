<div align="center">
  <a href="https://github.com/mujii88/LeetVari">
    <img src="assets/banner.svg" alt="LeetVari — The Open Source RTL Verification Platform" width="100%"/>
  </a>

  <br/><br/>

  <a href="https://github.com/mujii88/LeetVari">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=3000&pause=1000&color=F59E0B&center=true&vCenter=true&width=800&lines=The+Open-Source+Verification+Judge+for+Hardware+Engineers;Automated+Verilog+Simulation+%26+Gate+Synthesis+in+RAM;Zero+Vivado.+Zero+Quartus.+100%25+Docker+Sandboxed;LeetCode+for+RTL+Designers+%E2%80%94+256%2F256+Vectors+in+1.4ms;v1.0+Ships+with+100%2B+Problems+%C2%B7+Community+Driven" alt="Typing SVG" />
  </a>

  <br/>

  <p>
    <a href="https://github.com/mujii88/LeetVari/stargazers">
      <img src="https://img.shields.io/github/stars/mujii88/LeetVari?style=for-the-badge&logo=github&logoColor=white&color=f59e0b&labelColor=090a0f" alt="GitHub Stars"/>
    </a>
    <a href="https://github.com/mujii88/LeetVari/network/members">
      <img src="https://img.shields.io/github/forks/mujii88/LeetVari?style=for-the-badge&logo=github&logoColor=white&color=38bdf8&labelColor=090a0f" alt="GitHub Forks"/>
    </a>
    <a href="https://github.com/mujii88/LeetVari/issues">
      <img src="https://img.shields.io/github/issues/mujii88/LeetVari?style=for-the-badge&logo=github&logoColor=white&color=c084fc&labelColor=090a0f" alt="Open Issues"/>
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge&logo=open-source-initiative&logoColor=white&labelColor=090a0f" alt="MIT License"/>
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Verilog-IEEE_1364--2005-f59e0b?style=flat-square&logo=microchip&logoColor=white&labelColor=090a0f" alt="Verilog 2005"/>
    <img src="https://img.shields.io/badge/Go-1.22+-38bdf8?style=flat-square&logo=go&logoColor=white&labelColor=090a0f" alt="Go 1.22"/>
    <img src="https://img.shields.io/badge/Next.js-15-ffffff?style=flat-square&logo=next.js&logoColor=white&labelColor=090a0f" alt="Next.js 15"/>
    <img src="https://img.shields.io/badge/Docker-RAM_Sandbox-38bdf8?style=flat-square&logo=docker&logoColor=white&labelColor=090a0f" alt="Docker RAM Sandbox"/>
    <img src="https://img.shields.io/badge/Simulation-~20ms_feedback-22c55e?style=flat-square&logoColor=white&labelColor=090a0f" alt="20ms feedback"/>
    <img src="https://img.shields.io/badge/PRs-Welcome-c084fc?style=flat-square&logo=github&logoColor=white&labelColor=090a0f" alt="PRs Welcome"/>
  </p>

  <p>
    <a href="#why-leetvari"><b>⚖️ Why LeetVari</b></a> &nbsp;·&nbsp;
    <a href="#demo"><b>🎬 Live Demo</b></a> &nbsp;·&nbsp;
    <a href="#architecture"><b>🏗️ Architecture</b></a> &nbsp;·&nbsp;
    <a href="#problems"><b>📚 100+ Problems</b></a> &nbsp;·&nbsp;
    <a href="#quickstart"><b>🚀 Quick Start</b></a> &nbsp;·&nbsp;
    <a href="#roadmap"><b>🗺️ Roadmap</b></a> &nbsp;·&nbsp;
    <a href="#star"><b>⭐ Star Us</b></a>
  </p>

  <br/>
</div>

---

> **💡 TL;DR** — LeetVari is **"LeetCode for RTL designers"**. Write Verilog in your browser, get real silicon gate counts, waveform feedback, and 256-vector coverage in under 20 milliseconds. No installs. No licenses. Just hardware engineering, perfected.

---

<a id="why-leetvari"></a>
## ⚖️ The Paradigm Shift: Traditional EDA → LeetVari

Software developers have **LeetCode, Codeforces, HackerRank**. They test algorithms in milliseconds.

Hardware engineers have been stuck with **40+ GB commercial EDA packages**, license daemons that expire at 3 AM, and hours of boilerplate testbench writing — just to verify a single 4-bit adder.

**LeetVari ends that. Forever.**

<table>
<tr>
<td width="50%" valign="top">

### ❌ Before LeetVari
```
1. Download 47 GB of Vivado
2. Fight with the license server
3. Write 200-line testbench boilerplate
4. Wait 15 minutes for synthesis
5. Parse 4000-line terminal log
6. Quit and go touch grass
```

</td>
<td width="50%" valign="top">

### ✅ With LeetVari
```
1. Open browser
2. Write RTL
3. Click "Submit"
4. 256/256 vectors ✓ in 18ms
5. Silicon metrics: instant
6. Star the repo 😄
```

</td>
</tr>
</table>

| Workflow Dimension | Traditional EDA (Vivado / Quartus) | **LeetVari** |
|:---|:---|:---|
| **Environment Setup** | 40+ GB download, license daemons | **Zero install** — browser-native |
| **Verification Loop** | Hand-written boilerplate testbenches | **Automated** hidden test vector suites |
| **Iteration Speed** | 5–15 minute compile + waveform | **~20 milliseconds** sub-second loop |
| **Synthesis Feedback** | 4000-line terminal log parsing | **Real-time** Cell / DFF / Wire counts |
| **Hardware Footprint** | High-end multi-core workstation | **Runs anywhere** — desktop, laptop, mobile |
| **Cost** | $$$$ commercial license | **Free. Open-source. Forever.** |

---

<a id="demo"></a>
## 🎬 See It In Action

<div align="center">
  <img src="assets/demo.jpg" alt="LeetVari Platform Demo — Verilog editor, waveform analyzer, and silicon metrics in one browser view" width="95%"/>
  <br/>
  <sub><b>Real LeetVari UI</b> · Monaco editor · GTKWave timing strobe · Docker sandbox · Yosys synthesis — all in your browser</sub>
</div>

<br/>

<div align="center">

### 🚀 The Numbers That Matter

<table>
<tr>
<td align="center" width="25%">

**`~18 ms`**

Average submission
verdict time

</td>
<td align="center" width="25%">

**`100+`**

Curated RTL
challenges

</td>
<td align="center" width="25%">

**`256/256`**

Hidden test vectors
per problem

</td>
<td align="center" width="25%">

**`0`**

EDA tools you
need to install

</td>
</tr>
</table>

</div>

---

<a id="architecture"></a>
## 🏗️ Execution Architecture

Every submission is dispatched asynchronously via **Go buffered worker channels** into an **ephemeral, memory-isolated Docker sandbox**:

<p align="center">
  <img src="assets/architecture.svg" alt="LeetVari Execution Architecture" width="100%"/>
</p>

### The Three-Stage Hardware Verification Pipeline

```
  Your Verilog Code
        │
        ▼
┌──────────────────────────────────────────────────────────────────┐
│  Stage 1 · iverilog  ──  AST & Elaboration                      │
│  • Strict Verilog-2005 syntax validation                         │
│  • Full hierarchy elaboration & port-width checking             │
│  • Hard cap: 3-second execution limit                           │
└──────────────────────────────────────────────────────────────────┘
        │  ✓ Compile clean
        ▼
┌──────────────────────────────────────────────────────────────────┐
│  Stage 2 · vvp  ──  RAM-backed Simulation Sandbox               │
│  • Executes hidden problem testbench (256+ vectors)             │
│  • Runs in /dev/shm with strict memory & CPU quotas             │
│  • Hard cap: 5-second execution limit                           │
└──────────────────────────────────────────────────────────────────┘
        │  ✓ 256/256 vectors
        ▼
┌──────────────────────────────────────────────────────────────────┐
│  Stage 3 · yosys  ──  Gate-Level Synthesis                      │
│  • Synthesizes RTL into standard logic cells (LUT4/DFF/MUX)    │
│  • Reports exact silicon footprint of your design               │
│  • Hard cap: 5-second execution limit                           │
└──────────────────────────────────────────────────────────────────┘
        │
        ▼
   VERIFIED & ACCEPTED ✓
   Cells: 14 LUT4 · DFF: 0 · Wires: 32 · Coverage: 100%
```

---

## 🔬 Silicon Metrics: Beyond Just "Pass / Fail"

Software judges measure execution latency and heap allocation. **LeetVari measures silicon reality:**

<table>
<tr>
<td width="50%" valign="top">

### ⏱️ Timing & Verification
- **Execution Latency**: Wall-clock time to pass all test vectors
- **Vector Coverage**: Exact count of passing vectors (`256/256`)
- **Assertion Failure Tracing**: Pinpoints exactly which vector failed and why
- **Waveform Snapshots**: Timing diagram for failing vectors

</td>
<td width="50%" valign="top">

### 📐 Silicon Area & Synthesis
- **Cell Count**: Raw logic gates your Verilog synthesized into
- **D-Flip-Flop (DFF) Count**: State and pipeline register cost
- **Wire & Net Complexity**: Interconnect and routing density
- **Memory Footprint**: Registers vs. synthesized Block RAM bits

</td>
</tr>
</table>

> **🏆 Optimization Mode**: Can you implement the same circuit in fewer gates? Silicon efficiency leaderboard coming in v1.1.

---

<a id="problems"></a>
## 📚 100+ Problems Across 10 Hardware Tracks

> 🚀 **v1.0 ships with 100 curated challenges** spanning fundamental digital logic all the way to neural network accelerators.
> **And this is just the beginning.** LeetVari is open-source and community-driven — anyone can propose new problems!

<div align="center">

| # | Domain Track | Challenges | Difficulty | Core Topics |
|:---:|:---|:---:|:---:|:---|
| 🟢 **01** | **Combinational Logic** | `17` | Easy · Med | MUX, ALU, Adders, Priority Encoders, Decoders |
| 🟢 **02** | **Sequential Circuits** | `11` | Easy · Med | Flip-Flops, Shift Registers, Counters, LFSR |
| 🟡 **03** | **Finite State Machines** | `9` | Medium | Mealy/Moore, Traffic Lights, Arbiters, PWM |
| 🟡 **04** | **Memory & FIFOs** | `4` | Med · Hard | Single/Dual-Port RAM, Sync FIFO, Stack (LIFO) |
| 🟡 **05** | **Clock Domain Crossing** | `5` | Med · Hard | 2-FF Sync, Pulse Synchronizer, Gray Code, Async FIFO |
| 🟠 **06** | **Interfaces & Protocols** | `13` | Med · Hard | UART, SPI, I2C, AXI4-Lite, AXI-Stream |
| 🟠 **07** | **DSP & Pipelined Datapaths** | `10` | Med · Hard | Pipelined Multiplier, MAC Unit, FIR Filter, CRC-8 |
| 🔴 **08** | **RISC-V Architecture** | `10` | Hard | 32-bit RegFile, ALU, Branch, Hazard & Forwarding |
| 🔴 **09** | **Caches & Memory Hierarchy** | `8` | Hard | Direct-Mapped, Set-Assoc, Pseudo-LRU, TLB Entry |
| 🔴 **10** | **System Accelerators & NPU** | `13` | Hard | Systolic Array, SIMD, Quantizer, NPU Controller |

</div>

<details>
<summary><b>🔍 Click to expand the complete problem curriculum (all 100 problems)</b></summary>
<br/>

#### 🟢 1. Combinational Logic (17)
`NOT Gate` · `AND Gate` · `OR Gate` · `NAND Gate` · `NOR Gate` · `XOR Gate` · `XNOR Gate` · `2-to-1 Multiplexer` · `4-to-1 Multiplexer` · `1-to-2 Demultiplexer` · `2-to-4 Decoder` · `4-to-2 Priority Encoder` · `7-Segment Display Decoder` · `Half Adder` · `Full Adder` · `4-bit Comparator` · `4-bit Arithmetic Logic Unit (ALU)`

#### 🟢 2. Sequential Circuits (11)
`SR Latch` · `D Latch` · `D Flip-Flop` · `D Flip-Flop with Async Reset` · `JK Flip-Flop` · `T Flip-Flop` · `SR Flip-Flop` · `4-bit Shift Register` · `4-bit Up/Down Counter` · `Clock Divider by 2` · `4-bit LFSR`

#### 🟡 3. Finite State Machines (9)
`1011 Sequence Detector (Mealy)` · `1011 Sequence Detector (Moore)` · `Vending Machine FSM` · `Traffic Light Controller` · `Debouncer Circuit` · `Priority Arbiter` · `Round-Robin Arbiter` · `PWM Generator` · `Edge Detector (Rising/Falling)`

#### 🟡 4. Memory & FIFOs (4)
`Single-Port RAM` · `Simple Dual-Port RAM` · `Synchronous FIFO` · `Synchronous LIFO (Stack)`

#### 🟡 5. Clock Domain Crossing (5)
`2-FF Synchronizer` · `Pulse Synchronizer` · `Binary-to-Gray Converter` · `Gray-to-Binary Converter` · `Asynchronous FIFO`

#### 🟠 6. Interfaces & Bus Protocols (13)
`UART Transmitter (TX)` · `UART Receiver (RX)` · `Baud Rate Generator` · `SPI Master (Mode 0)` · `SPI Slave` · `I2C Master Transmitter` · `AXI4-Lite Write Master` · `AXI4-Lite Read Master` · `AXI-Stream Broadcaster` · `AXI-Stream Multiplexer` · `AXI-Stream Skid Buffer` · `AXI-Stream Downconverter (32b to 8b)` · `AXI-Stream Upconverter (8b to 32b)`

#### 🟠 7. DSP & Pipelined Datapaths (10)
`Pipelined Multiplier (2-stage)` · `Multiply-Accumulate (MAC) Unit` · `4-Input Adder Tree` · `3-Tap FIR Filter` · `Moving Average Filter (4-sample)` · `Phase Accumulator (NCO/DDS)` · `LFSR Pseudo-Random Scrambler` · `CRC-8 Generator` · `Even Parity Generator` · `Parity Checker with Error Flag`

#### 🔴 8. RISC-V Computer Architecture (10)
`32-bit Register File (32x32)` · `RISC-V 32-bit ALU` · `Immediate Generator (I/S/B/J-type)` · `Branch Target Calculator` · `Hazard Detection Unit` · `Forwarding Unit` · `Instruction Decoder` · `Main Control Unit` · `2-bit Saturating Branch Predictor` · `Instruction Fetch Unit (PC + 4)`

#### 🔴 9. Caches & Memory Hierarchy (8)
`Cache Tag Comparator` · `Direct-Mapped Cache Controller` · `2-Way Set-Associative Cache Tag Array` · `Cache Controller FSM` · `Write Buffer (FIFO-backed)` · `Pseudo-LRU (Tree PLRU)` · `Stream Buffer Prefetcher` · `Translation Lookaside Buffer (TLB) Entry`

#### 🔴 10. System Accelerators & NPU (13)
`Processing Element (PE)` · `2x2 Systolic Array Core` · `ReLU Activation Unit` · `Max Pooling Unit (2x2)` · `LUT-based Sigmoid Activation` · `SIMD 8-bit Vector Adder (4-lane)` · `4x4 Matrix Transpose Unit` · `Dot Product Engine (4-element)` · `Weight Quantizer (FP16 to INT8)` · `Weight Double-Buffer (Ping-Pong)` · `NPU Controller FSM` · `AXI-Stream to Matrix Packetizer` · `NPU Core Top Wrapper`

</details>

---

## 🎯 Who Is This For?

<table>
<tr>
<td align="center" width="25%">
<br/>
<b>🎓 Students</b><br/>
<sub>Learning digital design? Practice on real problems with instant automated grading — no EDA setup required.</sub>
</td>
<td align="center" width="25%">
<br/>
<b>💼 Job Seekers</b><br/>
<sub>Preparing for NVIDIA, Intel, Apple Silicon interviews? Our problem set mirrors real interview circuits.</sub>
</td>
<td align="center" width="25%">
<br/>
<b>🔬 Researchers</b><br/>
<sub>Rapid RTL prototyping without EDA licensing overhead or environment setup friction.</sub>
</td>
<td align="center" width="25%">
<br/>
<b>🌍 Open-Source Contributors</b><br/>
<sub>Add problems, write testbenches, expand tracks. This platform grows with the community.</sub>
</td>
</tr>
</table>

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

Open [`http://localhost:3000`](http://localhost:3000) to begin writing and verifying RTL. 🎉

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

**LeetVari is a living, community-expanded platform.** We welcome problems across every domain — from basic logic gates to PCIe, NVMe, RISC-V extensions, and DSP cores!

### Adding a New Problem in 4 Steps

1. **📋 Problem Specification**: Define interface ports, behavior, clocking rules, and edge cases.
2. **🖼️ Circuit Diagram**: Add an SVG schematic to `frontend/public/diagrams/`.
3. **🔬 Hidden Testbench**: Write a Verilog testbench that outputs `LEETVARI_PASS` upon success:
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
4. **🚀 Submit a Pull Request**: Add your problem to the `Problems` seed table and open a PR!

> **🏅 Contributors get credit** in the problem description and the project's contributors section. Your testbench will run thousands of times — that's your hardware legacy.

---

<a id="roadmap"></a>
## 🗺️ Roadmap

| Status | Feature | Target |
|:---:|:---|:---|
| ✅ | 100 Problems across 10 Tracks | v1.0 |
| ✅ | Docker RAM-backed Sandbox | v1.0 |
| ✅ | Yosys Gate-Level Synthesis Metrics | v1.0 |
| ✅ | Google OAuth | v1.0 |
| 🔄 | **Interactive Waveform Viewer** — In-browser VCD/GTKWave | v1.1 |
| 🔄 | **SystemVerilog Support** — SV-2012 syntax & assertions | v1.1 |
| 🔄 | **Silicon Optimization Leaderboard** — compete for lowest gate count | v1.1 |
| 🔄 | **FPGA Bitstream Target** — NextPNR flow for Ice40 / ECP5 | v1.2 |
| 💡 | **AI RTL Hints** — LLM-powered design suggestions without spoilers | v2.0 |
| 💡 | **VHDL Support** — full synthesis and simulation parity | v2.0 |

---

<a id="star"></a>
<div align="center">

---

## ⭐ If You Made It This Far...

<br/>

You've just seen what hardware education should look like in 2025.

**No 47 GB downloads. No expired licenses. No boilerplate testbenches.**

Just you, your RTL, and instant silicon feedback — in a browser tab.

<br/>

> *"LeetVari is the platform I wish existed when I was studying computer architecture."*

<br/>

If this project helps you land that NVIDIA / Intel / Apple Silicon job,
if it saves you hours of EDA setup pain,
if it helps even one student fall in love with hardware design —

**please hit that ⭐ star button. It takes 2 seconds and means the world.**

<br/>

<a href="https://github.com/mujii88/LeetVari/stargazers">
  <img src="https://img.shields.io/github/stars/mujii88/LeetVari?style=for-the-badge&logo=github&logoColor=white&color=f59e0b&labelColor=090a0f&label=Star%20LeetVari" alt="Star LeetVari on GitHub"/>
</a>
&nbsp;&nbsp;
<a href="https://github.com/mujii88/LeetVari/fork">
  <img src="https://img.shields.io/badge/Fork_It-Build_Something-38bdf8?style=for-the-badge&labelColor=090a0f" alt="Fork LeetVari"/>
</a>
&nbsp;&nbsp;
<a href="https://github.com/mujii88/LeetVari/pulls">
  <img src="https://img.shields.io/badge/Contribute-Open_a_PR-c084fc?style=for-the-badge&labelColor=090a0f" alt="Contribute to LeetVari"/>
</a>

<br/><br/>

### Star History

[![Star History Chart](https://api.star-history.com/svg?repos=mujii88/LeetVari&type=Date)](https://star-history.com/#mujii88/LeetVari&Date)

<br/>

<sub>
Distributed under the <strong><a href="LICENSE">MIT License</a></strong>.<br/>
Built with ❤️ for hardware engineers, FPGA designers, and computer architects by <a href="https://github.com/mujii88">@mujii88</a>.<br/>
Powered by <b>Icarus Verilog · Yosys · Docker · Go · Next.js 15</b>
</sub>

<br/><br/>

</div>
