---
title: Edge detection on a Raspberry Pi cluster
oneLiner: Four ways to parallelise four edge detectors on a six-node Raspberry Pi 5 cluster, measured on real hardware, with a study of what happens when nodes fail.
status: code-only
stack: [C++, MPI, OpenMP, Raspberry Pi, Docker, Python]
links:
  code: https://github.com/COMPUTATION-NOT-FOUND/rpi-vision-cluster
  report: /reports/rpi-vision-cluster.pdf
metrics:
  - "16 algorithm × architecture combinations"
  - "FFT: 3.45× at 4 nodes"
  - "6 × Raspberry Pi 5"
credit: Team project with Syed Taha and Hijab Eijaz (Parallel and Distributed Computing, IBA Karachi).
stale: true
staleNote: "Course project, released as it was submitted. The report has been revised: some numbers in the original contradicted its own tables, and the revision note at the end lists each correction. A rework is in progress: a planner that probes the cluster and picks the strategy by itself."
order: 20
---

## Problem

Edge detection is a solved problem as an algorithm, but not as a deployment question: on cheap
edge hardware, should the work run as threads on one board, be split across a cluster, or be
streamed through a pipeline? The answer depends on how much work each piece gets compared with
what it costs to move the data.

## Approach

- **Four detectors:** Sobel, Laplacian of Gaussian, Canny, and an FFT high-pass filter, from
  light 3×3 stencils to an O(N log N) transform.
- **Four architectures:** an OpenMP thread farm, an OpenMP fused pipeline, MPI scatter-gather
  with halo exchange, and an MPI pipeline for streams of images.
- **Real hardware:** six Raspberry Pi 5 boards on Gigabit Ethernet, provisioned by scripts that
  find the nodes, compile and deploy. A Docker cluster emulates the same setup on a laptop.
- **Checks:** output compared with the serial version and with BSDS500 ground truth (Jaccard,
  Dice, SSIM); timings compared with Amdahl, Brent and isoefficiency models.
- **Faults:** injected stragglers, partial results, and crashed workers and master.

## Result

- FFT with scatter-gather reached **3.45× on 4 nodes** (efficiency 0.86), then fell below 1× on
  6 nodes as communication took over.
- The MPI pipeline processed **9.83 images/s** for LoG on 2 nodes.
- Straggler detection was accurate to about 3%, and a partially lost result was assembled
  instead of hanging. Crashed ranks still hang the job, because MPI's blocking collectives have
  no timeout.
- The spatial filters take only tens of milliseconds, so their speedups are mostly noise; the
  revised report says so rather than quoting them as results.

## What I'd do next

- Re-measure the light filters on larger images with repeated runs.
- Add the second halo exchange that distributed Canny needs to be correct at block boundaries.
- Replace blocking collectives with non-blocking messages so the cluster survives a crashed node.
- Finish the planner on the `development` branch, which picks farm, pipeline or scatter from a
  quick probe of the cluster and explains its choice.
