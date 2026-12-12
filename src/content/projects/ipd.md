---
title: Prisoner's Dilemma Tournament Suite
oneLiner: Cross-platform Prisoner's Dilemma lab (1v1, N-Player, OS scheduler sim) paired with a self-hostable Firebase tournament hub.
track: swe
status: sandbox
interactiveDemo: ipd
stack: [Python, Flask, PyInstaller, Firebase, Sandboxed AST]
links:
  download: https://github.com/COMPUTATION-NOT-FOUND/ipd-app/releases
  code: https://github.com/COMPUTATION-NOT-FOUND/ipd-app
  hub: https://github.com/COMPUTATION-NOT-FOUND/ipd-hub-public
cover: /images/ipd.svg
coverAlt: Iterated Prisoner's Dilemma architecture diagram showing payoff matrix, 3 simulation modes, and ipd-app paired with ipd-hub-public.
headlineMetric: "100+ student strategies collected · 581 automated tests"
metrics:
  - "100+ unique strategies in Fall 2026"
  - "3 modes: 1v1, N-Player & OS Sim"
  - "Public self-hostable hub template"
  - "581 automated tests (app + hub)"
featured: true
order: 6
---

## Problem

Running a strategy tournament for a real university course requires two tricky pieces: a
zero-setup local lab where students safely write and test Python strategies offline, and a
lightweight tournament website that handles sign-ins, strategy submissions, snapshots, and
leaderboards without paying for heavy compute servers.

## Approach

- **Two-part architecture.** All match simulation runs locally in **[ipd-app](https://github.com/COMPUTATION-NOT-FOUND/ipd-app)**
  (packaged via PyInstaller for Windows, macOS, and Linux), while **[ipd-hub-public](https://github.com/COMPUTATION-NOT-FOUND/ipd-hub-public)**
  provides a clean, sanitized Flask + Firebase tournament website any university or instructor
  can self-host on free tiers like PythonAnywhere.
- **Three simulation engines.** One unified Python function signature runs across **1v1
  Round-Robin**, **N-Player Public Goods / K-Cooperator**, and an **OS CPU Scheduler Simulation**
  where Cooperate yields the core and Defect hogs CPU quanta (Round Robin, MLFQ, CFS).
- **Defense-in-depth sandboxing.** Submitted Python code passes AST allowlisting, a 200k
  per-round instruction cap, and optional process-isolated test execution.

## Result

Used live by an IBA Operating Systems class in Fall 2026, collecting **100+ unique student
strategies** across multi-round tournaments. Both the desktop client (449 tests) and the
public self-hostable tournament hub (132 tests) are open source under the MIT license so
other universities can recreate the tournament out of the box.

## What I'd do next

Finish **`ipd-os`**—evaluating the same Prisoner's Dilemma core policies inside a real Linux
`sched_ext` kernel CPU scheduler using hardware performance counters *(report coming soon)*.
