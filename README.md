<div align="center">
  <a href="https://github.com/mujii88/LeetVari">
    <img src="assets/banner.svg" alt="LeetVari — The Open Source RTL Verification Platform" width="100%"/>
  </a>

  <br/><br/>

  <a href="https://github.com/mujii88/LeetVari">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=3000&pause=1000&color=F59E0B&center=true&vCenter=true&width=800&lines=The+Open-Source+Verification+Judge+for+Hardware+Engineers;Automated+Verilog+Simulation+%26+Gate+Synthesis+in+RAM;Zero+Vivado.+Zero+Quartus.+100%25+Docker+Sandboxed;LeetCode+for+RTL+Designers+%E2%80%94+256%2F256+Vectors+in+18ms;v1.0+Ships+with+100%2B+Problems+%C2%B7+Community+Driven" alt="Typing SVG" />
  </a>

  <br/>

  <p>
    <a href="https://github.com/mujii88/LeetVari/stargazers">
      <img src="https://img.shields.io/github/stars/mujii88/LeetVari?style=for-the-badge&logo=github&color=f59e0b&labelColor=090a0f" alt="GitHub Stars"/>
    </a>
    <a href="https://github.com/mujii88/LeetVari/fork">
      <img src="https://img.shields.io/github/forks/mujii88/LeetVari?style=for-the-badge&logo=github&color=38bdf8&labelColor=090a0f" alt="GitHub Forks"/>
    </a>
    <a href="https://github.com/mujii88/LeetVari/issues">
      <img src="https://img.shields.io/badge/🐛_Issues-Open-c084fc?style=for-the-badge&logo=github&logoColor=white&labelColor=090a0f" alt="Open Issues"/>
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge&logo=open-source-initiative&logoColor=white&labelColor=090a0f" alt="MIT License"/>
    </a>
    <a href="https://github.com/mujii88/LeetVari/releases">
      <img src="https://img.shields.io/badge/Release-v1.0.0-38bdf8?style=for-the-badge&logo=semantic-release&logoColor=white&labelColor=090a0f" alt="v1.0 Release"/>
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Verilog-IEEE_1364--2005-f59e0b?style=flat-square&logo=microchip&logoColor=white&labelColor=090a0f" alt="Verilog 2005"/>
    <img src="https://img.shields.io/badge/Go-1.22+-38bdf8?style=flat-square&logo=go&logoColor=white&labelColor=090a0f" alt="Go 1.22"/>
    <img src="https://img.shields.io/badge/Next.js-16_App_Router-ffffff?style=flat-square&logo=next.js&logoColor=black&labelColor=090a0f" alt="Next.js 16"/>
    <img src="https://img.shields.io/badge/Synthesis-Yosys_Open_EDA-f59e0b?style=flat-square&logo=circuitverse&logoColor=white&labelColor=090a0f" alt="Yosys Synthesis"/>
    <img src="https://img.shields.io/badge/Docker-RAM_Sandbox_tmpfs-38bdf8?style=flat-square&logo=docker&logoColor=white&labelColor=090a0f" alt="Docker RAM Sandbox"/>
    <img src="https://img.shields.io/badge/Verification-~18ms_Turnaround-22c55e?style=flat-square&logoColor=white&labelColor=090a0f" alt="18ms Turnaround"/>
    <img src="https://img.shields.io/badge/PRs-Welcome-c084fc?style=flat-square&logo=github&logoColor=white&labelColor=090a0f" alt="PRs Welcome"/>
  </p>

  <p>
    <a href="#why-leetvari"><b>⚡ Why LeetVari</b></a> &nbsp;·&nbsp;
    <a href="#demo"><b>🎬 Live Demo</b></a> &nbsp;·&nbsp;
    <a href="#highlights"><b>💎 Highlights</b></a> &nbsp;·&nbsp;
    <a href="#simulation-preview"><b>💻 Terminal</b></a> &nbsp;·&nbsp;
    <a href="#architecture"><b>🏗️ Architecture</b></a> &nbsp;·&nbsp;
    <a href="#silicon-metrics"><b>🔬 Silicon Metrics</b></a> &nbsp;·&nbsp;
    <a href="#problems"><b>📚 100+ Curriculum</b></a> &nbsp;·&nbsp;
    <a href="#quickstart"><b>🚀 Quick Start</b></a> &nbsp;·&nbsp;
    <a href="#contribute"><b>🤝 Contribute</b></a>
  </p>

  <p>
    <a href="https://leetvari.vercel.app"><b>🌐 Try it live at leetvari.vercel.app</b></a>
  </p>

  <br/>
</div>

<p align="center">
  <img src="assets/circuit_divider.svg" alt="Silicon Circuit Bus Divider" width="100%"/>
</p>

> [!IMPORTANT]
> **LeetVari** is the open-source **"LeetCode for Hardware Engineers"**. Write Verilog in your browser, simulate against 256 hidden test vectors in shared RAM, and inspect real silicon gate counts in under 20 milliseconds.
>
> **Zero Vivado. Zero Quartus. Zero license daemons. 100% browser-native.**

<p align="center">
  <img src="assets/circuit_divider.svg" alt="Silicon Circuit Bus Divider" width="100%"/>
</p>

<a id="why-leetvari"></a>
## ⚡ The Paradigm Shift: Commercial EDA vs. LeetVari

Software developers have **LeetCode, Codeforces, and HackerRank** — sub-second feedback loops, frictionless practice, and clear performance bounds.

Hardware engineers, students, and interview candidates have been marooned in the **EDA Stone Age**: 40+ GB heavyweight toolchains, license servers dying at 2 AM, and hours spent writing boilerplate testbenches just to verify a 4-bit multiplexer.

**LeetVari closes the gap forever.**

<table>
<tr>
<th width="50%" align="left">❌ Traditional EDA (Vivado / Quartus / ModelSim)</th>
<th width="50%" align="left">✅ The LeetVari Workflow</th>
</tr>
<tr>
<td valign="top">

```txt
1. Download 47 GB commercial EDA installer
2. Debug FlexLM license server and dongles
3. Write 200-line testbench boilerplate
4. Wait 5-15 minutes for elaboration & synthesis
5. Sift through a 4,000-line terminal log
6. Miss the deadline or burn out
```

</td>
<td valign="top">

```txt
1. Open your browser tab
2. Write clean Verilog-2005 RTL
3. Click "Submit" (or hit Cmd/Ctrl + Enter)
4. 256/256 hidden vectors verified in ~18ms
5. Real gate count, DFFs, and wire nets extracted
6. Star the repo & ship silicon 🚀
```

</td>
</tr>
</table>

| Evaluation Dimension | Traditional Commercial EDA | 🚀 **LeetVari Platform** |
|:---|:---|:---|
| **Environment Setup** | 40+ GB download, license files, system dependencies | **Zero install** — 100% browser-native |
| **Verification Loop** | Hand-crafted testbench boilerplate per problem | **Automated hidden test vector suites** (256/256 vectors) |
| **Feedback Latency** | 5 to 15 minute compilation & waveform generation | **~18 milliseconds** in-RAM execution |
| **Synthesis Feedback** | 4,000-line terminal log parsing | **Real-time silicon metrics**: Cells, DFFs, Nets, Wires |
| **Compute Footprint** | Multi-core workstation with 32+ GB RAM | **Runs anywhere** — MacBook Air, Chromebook, desktop |
| **Cost & Freedom** | $$$$ commercial subscription license | **Free & open-source forever (MIT License)** |
| **Interview Prep** | Ad-hoc textbook reading and whiteboard hand-waving | **100 curated silicon circuits** with auto-grading |

---

<a id="demo"></a>
## 🎬 See It In Action

<div align="center">
  <img src="assets/demo.jpg" alt="LeetVari Platform Demo — Verilog editor, waveform timing, and silicon metrics in one unified browser view" width="96%"/>
  <br/>
  <sub><b>Unified RTL Cockpit</b> · Monaco editor with Verilog syntax highlighting · In-RAM Docker sandbox · Yosys gate synthesis · Real-time silicon stats</sub>
</div>

<br/>

<div align="center">
  <img src="assets/waveform_animated.svg" alt="GTKWave Timing Strobe Analyzer" width="96%"/>
  <br/>
  <sub><b>Live Hardware Timing Strobe</b> · 100 MHz clock strobe · GTKWave digital bus analyzer · Automated assertion checking · Sub-nanosecond resolution</sub>
</div>

<br/>

<div align="center">

### 📊 The Numbers That Define LeetVari

<img src="assets/telemetry_hud.svg" alt="LeetVari Silicon Telemetry HUD" width="96%"/>

<br/><br/>

<table>
<tr>
<td align="center" width="25%">

### `~18 ms`
<sub>Average submission verdict latency</sub>

</td>
<td align="center" width="25%">

### `100+`
<sub>Curated hardware challenges & SVG schematics</sub>

</td>
<td align="center" width="25%">

### `256 / 256`
<sub>Exhaustive hidden test vectors per problem</sub>

</td>
<td align="center" width="25%">

### `0 MB`
<sub>Local EDA software required to install</sub>

</td>
</tr>
</table>

</div>

---

<a id="highlights"></a>
## 💎 Platform Highlights

<table>
<tr>
<td width="33%" valign="top">

### ⚡ Sub-20ms In-RAM Judge
Every compilation, simulation, and synthesis cycle runs in a private, RAM-backed tmpfs directory inside a locked-down worker container (no network, 256 MB RAM, 1 CPU, 64 processes). No disk I/O, so verdicts come back almost instantly.

</td>
<td width="33%" valign="top">

### 🔬 Real Silicon Metrics
Software platforms measure execution time. LeetVari synthesizes your RTL with **Yosys** on every pass to report **LUT4 cells, DFF state registers, wire nets, and memory bits**.

</td>
<td width="33%" valign="top">

### 🧪 256+ Hidden Test Vectors
No trivial unit tests. Each problem is evaluated against comprehensive test suites spanning normal datapaths, clock boundaries, corner cases, and fuzzed stimuli.

</td>
</tr>
<tr>
<td width="33%" valign="top">

### 💻 Browser Monaco RTL IDE
Full Verilog IEEE 1364-2005 language support with syntax tokenization, keyboard shortcuts, multi-panel resizable workspace, and dark obsidian theme.

</td>
<td width="33%" valign="top">

### 🛡️ Hardened Docker Sandboxes
Multi-worker channel architecture distributes jobs to ephemeral, non-root Docker sandboxes with strict cgroup memory caps and 3–5s execution timeouts.

</td>
<td width="33%" valign="top">

### 📐 100 Custom SVG Schematics
Every challenge features an engineering schematic diagram in `frontend/public/diagrams/` to accelerate comprehension of ports, buses, and state machines.

</td>
</tr>
</table>

<p align="center">
  <img src="assets/circuit_divider.svg" alt="Silicon Circuit Bus Divider" width="100%"/>
</p>

<a id="simulation-preview"></a>
## 💻 Inside the Verification Pipeline

When you submit Verilog to LeetVari, the execution engine launches a coordinated 3-stage validation sequence in memory:

<div align="center">
  <img src="assets/simulation_terminal.svg" alt="LeetVari Automated Verification Engine Replay" width="96%"/>
</div>

<br/>

<details>
<summary><b>📄 View Full Terminal Log Output (Click to expand)</b></summary>
<br/>

```bash
$ leetvari test --problem 08-riscv-alu --track "RISC-V Architecture"

[0.002s] ⚙️  Stage 1: AST Elaboration & Linting (iverilog -Wall & yosys check)
         ✓ Hierarchy resolved : module alu_32bit (top)
         ✓ Syntax             : Verilog-2005 compliant (0 errors, 0 warnings)

[0.009s] 🧪  Stage 2: RAM-Backed Simulation Sandbox (tmpfs)
         ✓ Vector [000..063]  : Arithmetic (ADD, SUB, SLT, SLTU)  → PASS
         ✓ Vector [064..127]  : Barrel Shifter (SLL, SRL, SRA)   → PASS
         ✓ Vector [128..191]  : Logic Bitwise (AND, OR, XOR)      → PASS
         ✓ Vector [192..255]  : Corner Cases & Sign Extension     → PASS
         ✓ Testbench Verdict  : LEETVARI_PASS (256/256 vectors matched)

[0.016s] 🔬  Stage 3: Gate-Level Netlist Synthesis (yosys synth -auto-top)
         ├── 🔲 Logic Cells (LUT4)       : 142 cells
         ├── ⏱️  Sequential DFF Registers : 0 registers (pure combinational)
         ├── 🔌 Interconnect Wires       : 318 nets (32-bit internal buses)
         └── 💾 Synthesized Memory Bits  : 0 bits

[0.018s] ✅ VERIFIED & ACCEPTED — Grade: 100% · Latency: 18.2ms · Memory: 14.1 MB 🚀
```

</details>

<p align="center">
  <img src="assets/circuit_divider.svg" alt="Silicon Circuit Bus Divider" width="100%"/>
</p>

<a id="architecture"></a>
## 🏗️ Execution Architecture

Every submission is dispatched asynchronously through **Go buffered worker channels** into an **ephemeral, memory-isolated Docker sandbox**:

<p align="center">
  <img src="assets/architecture.svg" alt="LeetVari Execution Architecture" width="100%"/>
</p>

### The Three-Stage Hardware Verification Pipeline

```txt
       Browser Monaco IDE (User Verilog Code)
                         │
                         ▼
        Go Backend API Server (:8080)
   (Worker Pool & Job Channel Load Balancer)
                         │
                         ▼
┌──────────────────────────────────────────────────────────────────┐
│  Stage 1 · iverilog + Yosys Check  ──  AST & Lint Validation      │
│  • Strict Verilog-2005 syntax validation                         │
│  • Full hierarchy elaboration & port-width mismatch checking     │
│  • Hard cap: 3-second timeout                                    │
└──────────────────────────────────────────────────────────────────┘
                         │  ✓ Elaboration clean
                         ▼
┌──────────────────────────────────────────────────────────────────┐
│  Stage 2 · vvp  ──  RAM-backed Simulation Sandbox (tmpfs)        │
│  • Executes hidden problem testbench (256+ exhaustive vectors)   │
│  • Private per-job tmpfs dir · no network · 256 MB RAM · 1 CPU   │
│  • Validates LEETVARI_PASS token                                 │
│  • Hard cap: 5-second timeout                                    │
└──────────────────────────────────────────────────────────────────┘
                         │  ✓ 256/256 vectors passed
                         ▼
┌──────────────────────────────────────────────────────────────────┐
│  Stage 3 · yosys  ──  Gate-Level Synthesis & Extraction          │
│  • Synthesizes RTL into generic logic primitives (LUT4/DFF/MUX)  │
│  • Extracts stat -json into silicon area metrics                 │
│  • Hard cap: 5-second timeout                                    │
└──────────────────────────────────────────────────────────────────┘
                         │
                         ▼
        JSON Response Delivered to Frontend
   [ Status: Accepted · 14 LUT4 · 0 DFF · 32 Wires · 18ms ]
```

---

<a id="silicon-metrics"></a>
## 🔬 Silicon Metrics: Beyond Just "Pass / Fail"

Traditional coding judges evaluate algorithmic complexity via CPU execution time and peak RSS memory. In hardware engineering, **silicon area and timing closure are king**.

LeetVari extracts true hardware telemetry on every accepted design:

<table>
<tr>
<th width="50%" align="left">⏱️ Verification & Timing</th>
<th width="50%" align="left">📐 Silicon Area & Synthesis</th>
</tr>
<tr>
<td valign="top">

- **Verdict Status**: `Accepted`, `Compile Error`, `Time Limit Exceeded`, or `Wrong Answer`
- **Execution Latency**: Wall-clock duration to simulate the complete test suite
- **Vector Coverage**: Exact count of passing vectors (`256/256`)
- **Assertion Failure Pinpointing**: Pinpoints the exact cycle and vector where output diverged
- **RAM Footprint**: Memory usage inside the sandbox

</td>
<td valign="top">

- **Cells (`Number_of_cells`)**: Total logic gates your circuit synthesized into
- **DFFs (`Number_of_processes`)**: Flip-flops required for state registers and pipelining
- **Wires & Bits (`Number_of_wires` / `wire_bits`)**: Interconnect complexity and routing density
- **Public Wires**: Top-level module IO ports and exposed bus widths
- **Memories (`memory_bits`)**: Register arrays versus synthesized RAM blocks

</td>
</tr>
</table>

> [!TIP]
> **Silicon Optimization Challenge**: Passing the testbench is only step one. Can you optimize your datapath to achieve the same function in 30% fewer LUT4 cells and zero redundant flip-flops?

---

<a id="problems"></a>
## 📚 100+ Problems Across 10 Hardware Tracks

> 🚀 **v1.0 ships with 100 curated challenges** spanning fundamental digital logic all the way to neural network accelerators and RISC-V pipelined cores. Every challenge includes a custom SVG circuit diagram!

<div align="center">

| # | Domain Track | Challenges | Difficulty | Core Topics & Key Circuits |
|:---:|:---|:---:|:---:|:---|
| 🟢 **01** | **Combinational Logic** | `17` | Easy · Med | MUX, ALU, Adders, Priority Encoders, Decoders, Comparators |
| 🟢 **02** | **Sequential Circuits** | `11` | Easy · Med | Flip-Flops (D, JK, T), Shift Registers, Counters, LFSR |
| 🟡 **03** | **Finite State Machines** | `9` | Medium | Mealy/Moore Detectors, Traffic Lights, Arbiters, PWM |
| 🟡 **04** | **Memory & FIFOs** | `4` | Med · Hard | Single/Dual-Port RAM, Synchronous FIFO, Stack (LIFO) |
| 🟡 **05** | **Clock Domain Crossing** | `5` | Med · Hard | 2-FF Synchronizers, Pulse Sync, Gray Code, Async FIFO |
| 🟠 **06** | **Interfaces & Protocols** | `13` | Med · Hard | UART, SPI, I2C, AXI4-Lite, AXI-Stream Skid Buffers |
| 🟠 **07** | **DSP & Pipelined Datapaths** | `10` | Med · Hard | Pipelined Multiplier, MAC Unit, FIR Filters, CRC-8, NCO |
| 🔴 **08** | **RISC-V Architecture** | `10` | Hard | 32-bit RegFile, ALU, Branch Unit, Hazard Detection, Forwarding |
| 🔴 **09** | **Caches & Memory Hierarchy**| `8` | Hard | Direct-Mapped, 2-Way Set-Assoc, Pseudo-LRU, TLB Entry |
| 🔴 **10** | **System Accelerators & NPU** | `13` | Hard | 2x2 Systolic Array, SIMD Adder, Quantizer, NPU FSM Controller |

</div>

<details>
<summary><b>🔍 Click to view the full 100-Problem Curriculum with Circuit Diagram links</b></summary>
<br/>

#### 🟢 Track 01 · Combinational Logic (17 Problems)
- [`NOT Gate`](frontend/public/diagrams/not_gate.svg) · [`AND Gate`](frontend/public/diagrams/and_gate.svg) · [`OR Gate`](frontend/public/diagrams/or_gate.svg) · [`NAND Gate`](frontend/public/diagrams/nand_gate.svg) · [`NOR Gate`](frontend/public/diagrams/nor_gate.svg) · [`XOR Gate`](frontend/public/diagrams/xor_gate.svg) · [`XNOR Gate`](frontend/public/diagrams/xnor_gate.svg)
- [`2-to-1 Multiplexer`](frontend/public/diagrams/mux_2to1.svg) · [`4-to-1 Multiplexer`](frontend/public/diagrams/mux_4to1.svg) · [`1-to-2 Demultiplexer`](frontend/public/diagrams/dmux_1to2.svg)
- [`2-to-4 Decoder`](frontend/public/diagrams/decoder_2to4.svg) · [`4-to-2 Priority Encoder`](frontend/public/diagrams/encoder_4to2.svg) · [`7-Segment Display Decoder`](frontend/public/diagrams/seven_segment.svg)
- [`Half Adder`](frontend/public/diagrams/half_adder.svg) · [`Full Adder`](frontend/public/diagrams/full_adder.svg) · [`4-bit Comparator`](frontend/public/diagrams/comparator_4bit.svg) · [`4-bit ALU`](frontend/public/diagrams/alu_4bit.svg)

#### 🟢 Track 02 · Sequential Circuits (11 Problems)
- [`SR Latch`](frontend/public/diagrams/sr_latch.svg) · [`D Latch`](frontend/public/diagrams/d_latch.svg) · [`D Flip-Flop`](frontend/public/diagrams/d_ff.svg) · [`D Flip-Flop with Async Reset`](frontend/public/diagrams/d_ff_async_rst.svg)
- [`JK Flip-Flop`](frontend/public/diagrams/jk_ff.svg) · [`T Flip-Flop`](frontend/public/diagrams/t_ff.svg) · [`SR Flip-Flop`](frontend/public/diagrams/sr_ff.svg)
- [`4-bit Shift Register`](frontend/public/diagrams/shift_reg.svg) · [`4-bit Up/Down Counter`](frontend/public/diagrams/up_counter.svg) · [`Clock Divider by 2`](frontend/public/diagrams/clk_div_2.svg) · [`4-bit LFSR`](frontend/public/diagrams/lfsr_4bit.svg)

#### 🟡 Track 03 · Finite State Machines (9 Problems)
- [`1011 Sequence Detector (Mealy)`](frontend/public/diagrams/seq_1011_mealy.svg) · [`1011 Sequence Detector (Moore)`](frontend/public/diagrams/seq_1011_moore.svg)
- [`Vending Machine FSM`](frontend/public/diagrams/vending_machine.svg) · [`Traffic Light Controller`](frontend/public/diagrams/traffic_light.svg) · [`Debouncer Circuit`](frontend/public/diagrams/debouncer.svg)
- [`Priority Arbiter`](frontend/public/diagrams/priority_arbiter.svg) · [`Round-Robin Arbiter`](frontend/public/diagrams/round_robin.svg) · [`PWM Generator`](frontend/public/diagrams/pwm_generator.svg) · [`Edge Detector`](frontend/public/diagrams/edge_detector.svg)

#### 🟡 Track 04 · Memory & FIFOs (4 Problems)
- [`Single-Port RAM`](frontend/public/diagrams/single_port_ram.svg) · [`Simple Dual-Port RAM`](frontend/public/diagrams/dual_port_ram.svg)
- [`Synchronous FIFO`](frontend/public/diagrams/sync_fifo.svg) · [`Synchronous LIFO (Stack)`](frontend/public/diagrams/sync_lifo.svg)

#### 🟡 Track 05 · Clock Domain Crossing (5 Problems)
- [`2-FF Synchronizer`](frontend/public/diagrams/synchronizer_2ff.svg) · [`Pulse Synchronizer`](frontend/public/diagrams/pulse_sync.svg)
- [`Binary-to-Gray Converter`](frontend/public/diagrams/bin_to_gray.svg) · [`Gray-to-Binary Converter`](frontend/public/diagrams/gray_to_bin.svg) · [`Asynchronous FIFO`](frontend/public/diagrams/async_fifo.svg)

#### 🟠 Track 06 · Interfaces & Bus Protocols (13 Problems)
- [`UART Transmitter (TX)`](frontend/public/diagrams/uart_tx.svg) · [`UART Receiver (RX)`](frontend/public/diagrams/uart_rx.svg) · [`Baud Rate Generator`](frontend/public/diagrams/baud_gen.svg)
- [`SPI Master (Mode 0)`](frontend/public/diagrams/spi_master.svg) · [`SPI Slave`](frontend/public/diagrams/spi_slave.svg) · [`I2C Master Transmitter`](frontend/public/diagrams/i2c_tx.svg)
- [`AXI4-Lite Write Master`](frontend/public/diagrams/axil_write.svg) · [`AXI4-Lite Read Master`](frontend/public/diagrams/axil_read.svg)
- [`AXI-Stream Broadcaster`](frontend/public/diagrams/axis_broadcaster.svg) · [`AXI-Stream Multiplexer`](frontend/public/diagrams/axis_mux.svg) · [`AXI-Stream Skid Buffer`](frontend/public/diagrams/axis_skid.svg)
- [`AXI-Stream Downconverter (32b→8b)`](frontend/public/diagrams/axis_downconvert.svg) · [`AXI-Stream Upconverter (8b→32b)`](frontend/public/diagrams/axis_upconvert.svg)

#### 🟠 Track 07 · DSP & Pipelined Datapaths (10 Problems)
- [`Pipelined Multiplier (2-stage)`](frontend/public/diagrams/pipe_mult.svg) · [`Multiply-Accumulate (MAC) Unit`](frontend/public/diagrams/mac_unit.svg)
- [`4-Input Adder Tree`](frontend/public/diagrams/adder_tree.svg) · [`3-Tap FIR Filter`](frontend/public/diagrams/fir_filter.svg) · [`Moving Average Filter`](frontend/public/diagrams/moving_avg.svg)
- [`Phase Accumulator (NCO/DDS)`](frontend/public/diagrams/phase_acc.svg) · [`LFSR Scrambler`](frontend/public/diagrams/lfsr_scrambler.svg)
- [`CRC-8 Generator`](frontend/public/diagrams/crc_8.svg) · [`Even Parity Generator`](frontend/public/diagrams/parity_gen.svg) · [`Parity Checker with Error Flag`](frontend/public/diagrams/parity_check.svg)

#### 🔴 Track 08 · RISC-V Computer Architecture (10 Problems)
- [`32-bit Register File (32x32)`](frontend/public/diagrams/reg_file.svg) · [`RISC-V 32-bit ALU`](frontend/public/diagrams/riscv_alu.svg)
- [`Immediate Generator (I/S/B/J-type)`](frontend/public/diagrams/imm_gen.svg) · [`Branch Target Calculator`](frontend/public/diagrams/branch_target.svg)
- [`Hazard Detection Unit`](frontend/public/diagrams/hazard_unit.svg) · [`Forwarding Unit`](frontend/public/diagrams/forward_unit.svg)
- [`Instruction Decoder`](frontend/public/diagrams/instr_decoder.svg) · [`Main Control Unit`](frontend/public/diagrams/control_unit.svg)
- [`2-bit Saturating Branch Predictor`](frontend/public/diagrams/sat_counter.svg) · [`Instruction Fetch Unit (PC + 4)`](frontend/public/diagrams/fetch_unit.svg)

#### 🔴 Track 09 · Caches & Memory Hierarchy (8 Problems)
- [`Cache Tag Comparator`](frontend/public/diagrams/tag_compare.svg) · [`Direct-Mapped Cache Controller`](frontend/public/diagrams/direct_mapped.svg)
- [`2-Way Set-Associative Cache Array`](frontend/public/diagrams/two_way_cache.svg) · [`Cache Controller FSM`](frontend/public/diagrams/cache_fsm.svg)
- [`Write Buffer (FIFO-backed)`](frontend/public/diagrams/write_buffer.svg) · [`Pseudo-LRU (Tree PLRU)`](frontend/public/diagrams/plru_tree.svg)
- [`Stream Buffer Prefetcher`](frontend/public/diagrams/prefetcher.svg) · [`Translation Lookaside Buffer (TLB) Entry`](frontend/public/diagrams/tlb_entry.svg)

#### 🔴 Track 10 · System Accelerators & NPU (13 Problems)
- [`Processing Element (PE)`](frontend/public/diagrams/npu_pe.svg) · [`2x2 Systolic Array Core`](frontend/public/diagrams/systolic_2x2.svg)
- [`ReLU Activation Unit`](frontend/public/diagrams/npu_relu.svg) · [`Max Pooling Unit (2x2)`](frontend/public/diagrams/npu_maxpool.svg) · [`LUT Sigmoid Activation`](frontend/public/diagrams/npu_lut.svg)
- [`SIMD 8-bit Vector Adder (4-lane)`](frontend/public/diagrams/npu_simd.svg) · [`4x4 Matrix Transpose Unit`](frontend/public/diagrams/npu_transpose.svg)
- [`Dot Product Engine (4-element)`](frontend/public/diagrams/npu_dot.svg) · [`Weight Quantizer (FP16→INT8)`](frontend/public/diagrams/npu_quantize.svg)
- [`Weight Double-Buffer (Ping-Pong)`](frontend/public/diagrams/npu_weightbuf.svg) · [`NPU Controller FSM`](frontend/public/diagrams/npu_fsm.svg)
- [`AXI-Stream to Matrix Packetizer`](frontend/public/diagrams/npu_packet.svg) · [`NPU Core Top Wrapper`](frontend/public/diagrams/npu_wrapper.svg)

</details>

---

<a id="target-audience"></a>
## 🎯 Built For the Entire Silicon Ecosystem

<table>
<tr>
<td align="center" width="25%">

### 🎓 Students
Practice digital logic, state machines, and microarchitecture assignments with instant automated grading — no EDA licensing friction.

</td>
<td align="center" width="25%">

### 💼 Interview Candidates
Prep for silicon engineering interviews at **NVIDIA, Intel, Apple, Qualcomm, AMD, and Broadcom**. Mirror real interview circuits.

</td>
<td align="center" width="25%">

### 🔬 RTL Architects
Prototype digital blocks, arbiters, skid buffers, and CDC synchronizers rapidly with real gate-level feedback.

</td>
<td align="center" width="25%">

### 🌍 Open Source EDA
Help build the world's most accessible hardware knowledge repository. Add problems, testbenches, and tracks.

</td>
</tr>
</table>

---

<a id="quickstart"></a>
## 🚀 Quick Start Guide

### Prerequisites
Ensure your local development environment has:
- **Go 1.22+**
- **Node.js 18+** & npm
- **Docker**
- **PostgreSQL 14+**

### 1. Clone & Set Up the Repository
```bash
git clone https://github.com/mujii88/LeetVari.git
cd LeetVari
```

### 2. Create the Database
Create a PostgreSQL database, load the schema, and load the sample problems:
```bash
createdb leetvari
export DATABASE_URL="postgres://postgres:password@localhost:5432/leetvari?sslmode=disable"
psql "$DATABASE_URL" -f backend/db/schema.sql        # users, problems, user_problem_solved
psql "$DATABASE_URL" -f backend/db/sample_seed.sql   # 3 public problems: AND Gate, Full Adder, 2-Flop Synchronizer
```

The full 100-problem curriculum and its hidden testbenches live only in the hosted database at [leetvari.vercel.app](https://leetvari.vercel.app). They are not in this repo, so a local install starts with the three sample problems. Use the same `DATABASE_URL` in `backend/.env` (see *Environment Configuration* below).

### 3. Launch In-RAM Sandbox Containers
Build the debian-based Verilog/Yosys sandbox image and launch 3 isolated execution workers:
```bash
cd backend
docker build -t leetvari-sandbox .
./scripts/start-workers.sh
```

Each worker is started like this (see [`backend/scripts/start-workers.sh`](backend/scripts/start-workers.sh)):
```bash
docker run -d --name leetvari-worker-1 --restart unless-stopped --init \
  --network none --memory=256m --memory-swap=256m --cpus=1.0 --pids-limit=64 \
  --cap-drop ALL --security-opt no-new-privileges \
  --tmpfs /sandbox:rw,noexec,nosuid,size=256m,mode=1777 \
  leetvari-sandbox sleep infinity
```

Nothing from the host is mounted. The backend streams each job into its own `/sandbox/<job_id>` directory, runs every tool under `timeout -s KILL` inside the container, and deletes the directory when the job ends.

### 4. Start the Go Engine
```bash
# Still in backend/
go run main.go
# 🚀 LeetVari backend running on port 8080 (3 workers ready)
```

### 5. Launch the Next.js Frontend
```bash
# In a new terminal window:
cd LeetVari/frontend
npm install
npm run dev
```

Navigate to [**http://localhost:3000**](http://localhost:3000) and start writing hardware! 🎉

<details>
<summary><b>🔧 Environment Configuration (.env files)</b></summary>
<br/>

**`backend/.env`**
```env
DATABASE_URL=postgres://postgres:password@localhost:5432/leetvari?sslmode=disable
JWT_SECRET=your_super_secret_jwt_key_at_least_32_characters_long
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
FRONTEND_ORIGIN=http://localhost:3000
PORT=8080
# Optional: interface to bind. Leave empty for all interfaces; use
# 127.0.0.1 in production so only the local reverse proxy can reach it.
HOST=
```

**`frontend/.env.local`**
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

</details>

<details>
<summary><b>🌐 Production deployment (HTTPS, rate limits)</b></summary>
<br/>

The hosted site runs the backend as an unprivileged `leetvari` user (in the `docker` group) bound to `HOST=127.0.0.1`, behind [Caddy](https://caddyserver.com), which obtains a Let's Encrypt certificate and forwards requests:

```caddy
api.example.com {
	request_body {
		max_size 2MB
	}
	reverse_proxy 127.0.0.1:8080 {
		header_up X-Forwarded-For "{http.request.header.X-Forwarded-For}, {http.request.remote.host}"
	}
}
```

`/run` and `/submit` are rate-limited per visitor: 12 per minute, at most 2 at a time, answered with HTTP 429 and `Retry-After` beyond that. The backend takes the last `X-Forwarded-For` entry (the address that connected to Caddy) as the connecting peer. For requests proxied by Vercel (`X-Vercel-Id` present) it uses the entry before that as the visitor. A wider per-peer limit (240 per minute, 10 at a time) caps the Vercel proxy and anyone who forges those headers. Both endpoints reject request bodies over 1 MB.

</details>

---

<a id="contribute"></a>
## 🤝 Contribute a Problem in 4 Steps

**LeetVari is open-source and community-driven.** We welcome new circuits, tricky corner-case testbenches, and entire curriculum tracks (e.g. PCIe, NVMe, DDR4, RISC-V extensions, Floating Point).

```txt
  1. Circuit Spec ──────► 2. SVG Diagram ──────► 3. Hidden Testbench ──────► 4. Pull Request
 (Interface & rules)      (Save to diagrams/)     (Emits LEETVARI_PASS)        (Ship to world)
```

### Step 1 · Define Interface & Spec
Specify the module ports, clock domains, reset polarity, and functional requirements.

### Step 2 · Add Schematic Diagram
Export an SVG schematic of the circuit and drop it into `frontend/public/diagrams/<problem_id>.svg`.

### Step 3 · Author Hidden Testbench
Write a robust Verilog testbench that prints `LEETVARI_PASS` only on success:
```verilog
`timescale 1ns/1ps

module tb;
  reg  clk, reset, din;
  wire dout;
  integer errors = 0;
  integer cycles;

  // Instantiate student unit under test (UUT)
  dut uut (.clk(clk), .reset(reset), .din(din), .dout(dout));

  always #5 clk = ~clk;   // rising edges at 5, 15, 25, ...

  initial begin
    clk = 0; reset = 1; din = 0;
    @(posedge clk); #1 reset = 0;      // change inputs 1 time unit AFTER an edge

    din = 1;
    @(posedge clk); #1;                // the DUT samples din at this edge...
    if (dout !== 1'b1) errors = errors + 1;   // ...and you check 1 unit after it

    din = 0;
    // Never wait forever: bound every wait so a wrong design fails instead of timing out
    cycles = 0;
    while (dout !== 1'b0 && cycles < 50) begin @(posedge clk); #1; cycles = cycles + 1; end
    if (dout !== 1'b0) errors = errors + 1;

    if (errors == 0) begin
      $display("LEETVARI_PASS");
    end else begin
      $display("FAIL: %0d vector mismatch(es) detected", errors);
    end
    $finish;
  end
endmodule
```

Timing rules. Breaking them makes a correct design pass or fail depending on simulator scheduling:
- Never change an input in the same time step as the clock edge that samples it. Drive inputs `#1` after `@(posedge clk)`, or on `@(negedge clk)`.
- Check outputs `#1` after the edge that produces them, not at the edge.
- Replace `wait (...)` with a loop that checks once per cycle and counts an error after a fixed number of cycles. An unbounded wait hangs until the 5-second limit, and it can miss a 1-cycle pulse.
- Before submitting, make sure a reference solution gets `LEETVARI_PASS`, the empty starter template does not, and at least one plausible buggy variant fails.

### Step 4 · Submit Your PR
1. **Test it locally.** Add your problem to your local database using the same `INSERT` format as [`backend/db/sample_seed.sql`](backend/db/sample_seed.sql), then submit your reference solution and the empty starter through your local LeetVari.
2. **Open a pull request** with the spec (Markdown description), the starter template and the SVG diagram.
3. **Keep the testbench out of the PR.** Testbenches for the hosted curriculum are hidden and never committed to this public repo. Say in the PR that your testbench is ready, and the maintainer will arrange how to receive it and add it to the hosted database.

Your testbench will run thousands of times for engineers around the world.

---

<a id="roadmap"></a>
## 🗺️ Engineering Roadmap

| Phase | Milestone | Status | Details |
|:---:|:---|:---:|:---|
| **v1.0** | **Curated Core Platform** | ✅ Shipped | 100 problems, Docker RAM sandbox, Yosys gate metrics, Google OAuth |
| **v1.1** | **Interactive Waveform Viewer** | 🔄 In Progress | In-browser VCD / GTKWave timing strobe viewer |
| **v1.1** | **SystemVerilog-2012 Support** | 🔄 In Progress | SystemVerilog interface, packages, assertions (`SVA`), and structs |
| **v1.1** | **Silicon Optimization Leaderboard** | 🔄 In Progress | Community competition for minimum LUT4 and DFF gate counts |
| **v1.2** | **FPGA Bitstream Target** | 💡 Planned | NextPNR place-and-route targeting Ice40 and ECP5 FPGAs |
| **v2.0** | **AI Hardware Debug Companion** | 💡 Planned | Context-aware hints and timing closure guidance without code spoilers |
| **v2.0** | **VHDL-2008 & Chisel Support** | 💡 Planned | Multi-language hardware description synthesis |

<p align="center">
  <img src="assets/circuit_divider.svg" alt="Silicon Circuit Bus Divider" width="100%"/>
</p>

<a id="star"></a>
<div align="center">

## ⭐ Support Open Hardware Education

**No 47 GB downloads. No expired license daemons. No boilerplate testbenches.**

Just you, your RTL, and instant silicon feedback — in a browser tab.

> *"LeetVari is the platform I wish existed when I was studying digital logic and computer architecture."*

If LeetVari helps you prepare for hardware interviews, saves you EDA setup friction, or helps even one student fall in love with digital circuit design:

<br/>

**⭐ Hit the Star button — it takes 2 seconds and powers open-source hardware education!**

<br/>

<a href="https://github.com/mujii88/LeetVari/stargazers">
  <img src="https://img.shields.io/badge/⭐_Star-LeetVari_on_GitHub-f59e0b?style=for-the-badge&logo=github&logoColor=white&labelColor=090a0f" alt="Star LeetVari on GitHub"/>
</a>
&nbsp;&nbsp;
<a href="https://github.com/mujii88/LeetVari/fork">
  <img src="https://img.shields.io/badge/🍴_Fork-Build_Your_Own-38bdf8?style=for-the-badge&logo=github&logoColor=white&labelColor=090a0f" alt="Fork LeetVari"/>
</a>
&nbsp;&nbsp;
<a href="https://github.com/mujii88/LeetVari/pulls">
  <img src="https://img.shields.io/badge/🤝_Contribute-Open_a_PR-c084fc?style=for-the-badge&logo=github&logoColor=white&labelColor=090a0f" alt="Contribute to LeetVari"/>
</a>

<br/><br/>

### Star History Over Time

<a href="https://star-history.com/#mujii88/LeetVari&Date">
  <img src="https://api.star-history.com/svg?repos=mujii88/LeetVari&type=Date" alt="Star History Chart" width="80%"/>
</a>

<br/><br/>

### Community & Repository Pulse

[![Repobeats analytics](https://repobeats.axiom.co/api/embed/mujii88-leetvari.svg "Repobeats analytics image")](https://github.com/mujii88/LeetVari)

<br/>

---

<sub>
Distributed under the <strong><a href="LICENSE">MIT License</a></strong>.<br/>
Crafted by <a href="https://github.com/mujii88"><strong>@mujii88</strong></a>.<br/>
Powered by <b>Icarus Verilog · Yosys Open EDA · Docker · Go · Next.js 16 App Router · Monaco Editor</b>
</sub>

<br/><br/>

</div>
