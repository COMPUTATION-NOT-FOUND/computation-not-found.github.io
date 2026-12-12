---
title: Raspberry Pi 5 Vision Cluster
oneLiner: Four parallel architectures across four edge detectors benchmarked on six networked Raspberry Pi 5 boards, with Amdahl/Brent scaling and fault injection.
track: systems
status: sandbox
interactiveDemo: rpi
stack: [C++, MPI, OpenMP, Raspberry Pi, Docker, Python]
links:
  code: https://github.com/COMPUTATION-NOT-FOUND/rpi-vision-cluster
  report: /reports/rpi-vision-cluster.pdf
cover: /images/rpi-vision-cluster.svg
coverAlt: Raspberry Pi 5 cluster topology and FFT scatter-gather scaling curve showing 3.45x peak at 4 nodes and 6-node communication collapse.
headlineMetric: "FFT 3.45× speedup at 4 nodes (E = 0.86) · 6 × Pi 5"
metrics:
  - "16 algorithm × architecture runs"
  - "FFT: 3.45× at 4 nodes (E=0.86)"
  - "LoG stream: 9.83 img/s (2N MPI)"
  - "6 × Raspberry Pi 5 on GbE"
credit: Team project with Syed Taha and Hijab Eijaz (Parallel & Distributed Computing, IBA Karachi).
stale: true
staleNote: "Course project, released as submitted. The revised IEEE report explicitly flags timing artifacts in short spatial kernels and documents where MPI communication overtakes compute. An auto-probing planner rework is in progress on development."
featured: false
order: 11
---

## Problem

On low-power edge hardware, should computer vision run as OpenMP threads on one board, scatter
across a cluster over Ethernet, or stream through an MPI pipeline? The right choice shifts
sharply with compute-to-communication ratio.

## Approach

- **4 × 4 matrix.** Implemented Sobel, Laplacian of Gaussian (LoG), Canny, and 2D FFT
  high-pass filtering across OpenMP Farm, OpenMP Fused Pipeline, MPI Scatter-Gather with halo
  exchange, and MPI Streaming Pipeline.
- **Physical 6-node cluster.** Provisioned six Raspberry Pi 5 boards over Gigabit Ethernet
  (<100 µs ICMP, 940 Mbit/s) with automated SSH/NFS/build deployment plus a Docker emulator.
- **Verification & faults.** Verified against BSDS500 ground truth (Jaccard, Dice, SSIM) and
  injected stragglers, partial losses, and crashed ranks.

## Result

- **FFT peaks at 4 nodes (`3.45×`, `E = 0.86`)**, then collapses to `0.87×` on 6 nodes as
  scatter/gather and transpose communication dominates.
- **Streaming LoG hits `9.83 images/s`** on a 2-node MPI pipeline after fixing the 2-row halo exchange.
- **Fault tests:** Stragglers (+300 ms) are detected within ±3% and partial losses assemble
  cleanly, while crashed ranks expose the blocking-collective hang limitation of standard MPI.

## What I'd do next

Add Canny's post-gradient second halo exchange, switch blocking collectives to non-blocking
`MPI_Isend`/`MPI_Irecv` with timeouts, and finish the cluster auto-planner (`autopar`).
