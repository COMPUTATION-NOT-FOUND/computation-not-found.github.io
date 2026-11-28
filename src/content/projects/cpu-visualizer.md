---
title: CPU visualizer
oneLiner: Step through two processors one clock cycle at a time, forward and back, and watch every signal change.
status: live
stack: [JavaScript, ES modules]
links:
  demo: https://computation-not-found.github.io/cpu-visualizer/
  code: https://github.com/COMPUTATION-NOT-FOUND/cpu-visualizer
  writeup: /blog/cpu-visualizer/
metrics:
  - "SAP-1 + RV32I 5-stage pipeline"
  - "step forward and back"
  - "10 bugs found and fixed"
credit: SAP-1 design as taught by Sir Salman Zaffar in the Digital Logic Design course; pipeline after Harris & Harris.
order: 4
---

## Problem

Textbook diagrams of a processor are static. Seeing *why* a pipeline stalls, or which
control lines fire on a given microcode step, is much easier when you can step through it.

## Approach

- **SAP-1.** The simple-as-possible computer, simulated at the microcode level.
- **RV32I pipeline.** A 5-stage RISC-V pipeline with forwarding, load-use stalls and branch
  flushes.
- **Time travel.** Every cycle can be stepped forward and back, and a share link restores
  the exact program and cycle.
- **No build step.** Plain ES modules, served as static files.

## Result

Checking the simulator against the course material turned up ten bugs, each documented with
its fix in the repository.

## What I'd do next

Add a cache, so students can see a miss cost cycles in the pipeline.
