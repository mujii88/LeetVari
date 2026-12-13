-- Sample problems so a fresh LeetVari install works out of the box.
--
-- These three are public samples with their own testbenches. The full
-- 100-problem curriculum and its hidden testbenches live only in the
-- hosted database (https://leetvari.vercel.app) and are not in this repo.
--
-- Load after schema.sql:  psql "$DATABASE_URL" -f backend/db/sample_seed.sql
-- Safe to re-run: existing titles are left alone.

INSERT INTO problems (title, description, testbench, difficulty, starter_template, module) VALUES
(
  $lv$AND Gate$lv$,
  $lv$### Problem Description
Design a fundamental 2-input AND gate. The circuit takes two 1-bit inputs, `A` and `B`, and produces a single 1-bit output `Y`. The output `Y` should be 1 only if both `A` and `B` are 1.

### Circuit Diagram
![AND Gate Diagram](/diagrams/and_gate.svg)

### Truth Table
| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |$lv$,
  $lv$module tb;
  reg A, B;
  wire Y;
  integer i, errors = 0;

  and_gate uut (.A(A), .B(B), .Y(Y));

  initial begin
    // Exhaustive: all 4 input combinations
    for (i = 0; i < 4; i = i + 1) begin
      {A, B} = i; #10;
      if (Y !== (i == 3)) errors = errors + 1;
    end
    if (errors == 0) $display("LEETVARI_PASS");
    else $display("FAIL: %0d vector(s) failed", errors);
    $finish;
  end
endmodule
$lv$,
  $lv$Easy$lv$,
  $lv$module and_gate(
    input A,
    input B,
    output Y
);

    // Write your Verilog logic here

endmodule$lv$,
  $lv$Combinational Circuit$lv$
),
(
  $lv$Full Adder$lv$,
  $lv$### Problem Description
Design a Full Adder circuit that adds three 1-bit inputs: `A`, `B`, and a carry-in `Cin`. It must produce two 1-bit outputs: a `Sum` and a carry-out `Cout`.

### Circuit Diagram
![Full Adder Diagram](/diagrams/full_adder.svg)

### Truth Table
| A | B | Cin | Sum | Cout |
|---|---|-----|-----|------|
| 0 | 0 |  0  |  0  |  0   |
| 0 | 0 |  1  |  1  |  0   |
| 0 | 1 |  0  |  1  |  0   |
| 0 | 1 |  1  |  0  |  1   |
| 1 | 0 |  0  |  1  |  0   |
| 1 | 0 |  1  |  0  |  1   |
| 1 | 1 |  0  |  0  |  1   |
| 1 | 1 |  1  |  1  |  1   |$lv$,
  $lv$module tb;
  reg A, B, Cin;
  wire Sum, Cout;
  integer i, errors = 0;

  full_adder uut (.A(A), .B(B), .Cin(Cin), .Sum(Sum), .Cout(Cout));

  initial begin
    // Exhaustive: all 8 input combinations; {Cout, Sum} is the 2-bit count of ones
    for (i = 0; i < 8; i = i + 1) begin
      {A, B, Cin} = i; #10;
      if ({Cout, Sum} !== i[2] + i[1] + i[0]) errors = errors + 1;
    end
    if (errors == 0) $display("LEETVARI_PASS");
    else $display("FAIL: %0d vector(s) failed", errors);
    $finish;
  end
endmodule
$lv$,
  $lv$Easy$lv$,
  $lv$module full_adder(
    input A,
    input B,
    input Cin,
    output Sum,
    output Cout
);

    // Write your Verilog logic here

endmodule$lv$,
  $lv$Combinational Circuit$lv$
),
(
  $lv$2-Flop Synchronizer$lv$,
  $lv$### Problem Description
When a signal crosses from one clock domain to another (e.g., from a 50MHz clock to a 100MHz clock), the destination clock might sample the signal exactly as it is changing. This causes "metastability." The industry standard fix for single-bit signals is a 2-Flop Synchronizer.

Design a circuit that takes an asynchronous input `async_in` and synchronizes it to `clk_dest` using two back-to-back D Flip-Flops. 
Outputs the synchronized signal `sync_out`. Include an active-high synchronous `rst`.

### Circuit Diagram
![2-Flop Synchronizer](/diagrams/synchronizer_2ff.svg)

### Example Execution
`async_in` changes unpredictably. `sync_out` only updates on the positive edge of `clk_dest`, delayed by two clock cycles to filter out metastability.$lv$,
  $lv$module tb;
  reg clk_dest, rst, async_in;
  wire sync_out;
  integer errors = 0;

  synchronizer_2ff uut (.clk_dest(clk_dest), .rst(rst), .async_in(async_in), .sync_out(sync_out));
  always #5 clk_dest = ~clk_dest;   // rising edges at 5, 15, 25, ...

  // Inputs change between clock edges; outputs are checked 1 time unit after an edge.
  initial begin
    clk_dest = 0; rst = 1; async_in = 1;
    @(posedge clk_dest); #1;
    @(posedge clk_dest); #1;
    if (sync_out !== 1'b0) errors = errors + 1;   // reset holds the output low
    rst = 0;

    // async_in = 1 must take exactly two clock edges to reach sync_out
    @(posedge clk_dest); #1;
    if (sync_out !== 1'b0) errors = errors + 1;   // only the first flop has it
    @(posedge clk_dest); #1;
    if (sync_out !== 1'b1) errors = errors + 1;

    // Drop async_in mid-cycle; again two edges of latency
    #2 async_in = 0;
    @(posedge clk_dest); #1;
    if (sync_out !== 1'b1) errors = errors + 1;
    @(posedge clk_dest); #1;
    if (sync_out !== 1'b0) errors = errors + 1;

    // A level held for two cycles comes out as two cycles
    #3 async_in = 1;
    @(posedge clk_dest); #1;
    @(posedge clk_dest); #1;
    async_in = 0;
    if (sync_out !== 1'b1) errors = errors + 1;
    @(posedge clk_dest); #1;
    if (sync_out !== 1'b1) errors = errors + 1;
    @(posedge clk_dest); #1;
    if (sync_out !== 1'b0) errors = errors + 1;

    if (errors == 0) $display("LEETVARI_PASS");
    else $display("FAIL: %0d vector(s) failed", errors);
    $finish;
  end
endmodule
$lv$,
  $lv$Easy$lv$,
  $lv$module synchronizer_2ff(
    input clk_dest,
    input rst,
    input async_in,
    output reg sync_out
);

    // Write your Verilog logic here

endmodule$lv$,
  $lv$Clock Domain Crossing$lv$
)
ON CONFLICT (title) DO NOTHING;
