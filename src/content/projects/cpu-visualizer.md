---
title: CPU Visualizer (SAP-1 & RV32I)
oneLiner: Cycle-accurate browser simulator for an 8-bit SAP-1 and a 5-stage pipelined RISC-V processor—step forward, step back, and trace every hazard.
track: systems
status: live
stack: [SystemVerilog, JavaScript, ES Modules, RISC-V]
links:
  demo: https://computation-not-found.github.io/cpu-visualizer/
  code: https://github.com/COMPUTATION-NOT-FOUND/cpu-visualizer
  writeup: /blog/cpu-visualizer/
cover: /images/cpu-visualizer.png
coverAlt: CPU Visualizer showing the 5-stage RISC-V pipeline, live hazard unit signals, assembly editor, registers, and data memory.
headlineMetric: "RTL-verified cycle by cycle · 10 hardware bugs fixed"
metrics:
  - "SAP-1 + RV32I 5-stage pipeline"
  - "Time-travel step forward & back"
  - "10 RTL bugs found & fixed"
  - "19/19 Icarus RTL trace checks"
credit: SAP-1 design as taught by Sir Salman Zaffar in Digital Logic Design; RV32I pipeline after Harris & Harris.
featured: true
order: 9
---

## Problem

Static textbook diagrams hide *why* a pipeline stalls on a load-use hazard, when forwarding
paths fire, or which microcode control lines assert during each T-state.

## Approach

- **Two verified cores.** Rebuilt and verified both an 8-bit **SAP-1** (6-state ring counter,
  bus mux, 16-byte RAM) and a **5-stage RV32I pipeline** (forwarding, load-use stalls, branch
  flushes) in SystemVerilog under Icarus Verilog.
- **Cycle-locked JS twin.** Every clock cycle of the browser simulator is checked in CI
  against the real SystemVerilog RTL trace across 19 test programs, ensuring visual fidelity
  without heavyweight runtime overhead.
- **Time-travel debugging.** Step forward or backward across 2,000 clocks, inspect live
  datapath wires and pipeline charts, and share exact program states via URL hash.

## Result

Auditing the course RTL against a golden instruction-set model uncovered **10 real hardware
bugs** (branch overflow logic, `jalr` target calculation, `x0` forwarding/stall edge cases,
and SAP-1 halt/wrap bugs), all documented with reproducible tests.

## What I'd do next

Add a direct-mapped L1 instruction/data cache simulator so students can watch cache misses
inject stall bubbles into the pipeline.
