---
title: "Ten bugs in my course processor, and a website that shows every cycle"
date: 2026-11-26
draft: true
tags: [computer-architecture, risc-v, systemverilog, javascript]
live: https://computation-not-found.github.io/cpu-visualizer/
repo: https://github.com/COMPUTATION-NOT-FOUND/cpu-visualizer
project: cpu-visualizer
---

> TODO(you): opening paragraph in your own voice. Which course, which semester, what the
> assignment was, and how it felt to hand in a pipeline that "worked" on EDA Playground.

## What it is

A browser simulator for two processors I built in university:

- **SAP-1**, the classic 8-bit "simple as possible" computer from the DLD course
  (credit: Sir Salman Zaffar, IBA; design after Malvino).
- **A five-stage pipelined RV32I core** from Computer Architecture, following Harris &
  Harris, *Digital Design and Computer Architecture: RISC-V Edition*.

You write a short assembly program, then step through it one cycle at a time. You can
watch the datapath, the pipeline chart, the hazard unit, registers and memory, and you can
step back as well as forward.

> TODO(you): screenshot or GIF of the pipeline chart showing a load-use stall and a
> branch flush.

## Going back to old code

The originals lived as zip files exported from EDA Playground. Before changing anything I
wanted proof that they were broken, not just ugly. So the repo keeps every original
version unchanged in `archive/eda-playground/`, and two scripts
(`tools/old-rtl.mjs`, `tools/old-sap1.mjs`) run them under Icarus Verilog on small
programs written to trigger each bug.

### The RISC-V pipeline: 10 bugs

Five test programs show the problems on the old core:

| Program | Old core did | Should be |
|---|---|---|
| branch compare | `beq` taken for 1 vs 2, `bne` not taken | a0=11, a2=0 |
| store data | every store wrote `x` | a0=42 |
| `jal` offset | jumped half the distance | skipped code stays skipped |
| `slt` / shifts | slt, sltu, srai, srli, slli all gave 0 | 1, 1, -1, 0x7fffffff, -4 |
| load-use | the load itself was lost during the stall | 1, 2, 7 |

The most interesting ones:

- **The stall killed the wrong instruction.** On a load-use hazard the pipeline should
  freeze Fetch and Decode and insert one bubble. The old control register cleared the
  wrong stage, so the load vanished along with the bubble. The fix is one hazard unit that
  drives `stallF`, `stallD`, `flushD` and `flushE`, and never touches Memory or Writeback.
- **The J-type immediate was missing its low zero bit**, so every `jal` landed halfway to
  its target.
- **`=== 1'bx` guards.** Several modules checked signals against `x` to cover undriven
  wires. That passes in simulation, but synthesis ignores it. Now every signal is driven
  and every register resets.
- **Forwarding after a call** used the ALU result instead of `pc + 4`, so the instruction
  right after `jal` saw the jump target instead of the return address.

> TODO(you): did the professor point out any of these? Which one would you have found
> first if you had kept going?

### SAP-1: three versions, three different problems

- **v2** printed `93` for `60 - 32`. The tri-state bus drivers were written as
  `always @(e) out = e ? data : 'z;`, which re-evaluates only when the *enable* changes.
  The adder's output went onto the bus before it had switched to subtraction.
- **v3** fixed that, but `HLT` only raised a flag the testbench read. The clock and PC kept
  running, and the PC wrapped at 8, so only half the 16-byte RAM could hold code.
- **v1** worked, but assigned `state` from two always blocks. That simulates, but no
  synthesis tool would accept it.

The rewrite uses a single T0–T5 ring counter as in Malvino, one bus multiplexer driven by
the enable bits, and `$readmemh` so programs aren't baked into the RTL.

## How I know the website is right

The browser doesn't run Verilog. It runs JavaScript models of both cores. That only works
if the models match the hardware, so `tools/check.mjs` checks every program three ways:

1. The Icarus trace of the RTL, compared **cycle by cycle** with the JS pipeline model.
2. The final registers and memory against a separate instruction-set simulator.
3. The `# expect` line written in each program.

Results: 14/14 RV32I programs and 5/5 SAP-1 programs match. CI reruns this on every push.

> TODO(you): one line on why this beats compiling Verilog to WASM (Verilator) for a
> teaching tool. Your call on tone.

## What's next

> TODO(you): ideas, e.g. a single-cycle RV32I view to compare with the pipeline, branch
> prediction, or a cache view.

---
*Credits: Harris & Harris (pipeline design); Sir Salman Zaffar, IBA (SAP-1 course
project); Malvino, *Digital Computer Electronics* (SAP-1).*
