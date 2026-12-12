---
title: Singapore AED Siting Optimizer
oneLiner: Ranked install queue for public defibrillators in Singapore that maximizes marginal cardiac-arrest coverage with pin/veto overrides.
track: ai
status: live
interactiveDemo: aed
stack: [Python, PuLP, H3, OpenStreetMap, Streamlit]
links:
  demo: https://sgtdp-aed-intelligence-mqhejpdxwgtefbtcwz4gzy.streamlit.app/
  video: https://drive.google.com/drive/folders/16GgX-GL3ixS64YvcARlywA2eMAXyUuKW?usp=sharing
  code: https://github.com/COMPUTATION-NOT-FOUND/SGTDP-aed-intelligence
cover: /images/aed.svg
coverAlt: Toa Payoh coverage map showing existing AEDs, 126 m walking reach, and ranked optimal candidate sites.
headlineMetric: "56.9% vs 47.0% baseline · ≥99.3% of optimal"
metrics:
  - "56.9% coverage vs 47.0% today"
  - "+9.2 pp over demand ranking"
  - "greedy ≥ 99.3% of optimal"
  - "142 automated tests"
sleeps: true
featured: true
order: 1
---

## Problem

When someone collapses with a cardiac arrest, the chance of survival drops every minute
until a defibrillator arrives. A device only helps if a bystander can fetch it and come back
in about three minutes. Cities already have many AEDs, so the useful question is not
"where are people?" but "where would the *next* device cover people that no existing device
reaches?"

## Approach

- **Reach.** A 3-minute round trip at walking pace (1.4 m/s), with a 1.35 detour factor for
  real streets, gives a coverage radius of **126 m**.
- **Demand.** Each planning area is split into H3 hexagons (483 resolution-10 cells in Toa
  Payoh), weighted by expected cardiac-arrest risk.
- **Candidates.** Sites come from OpenStreetMap buildings, so every suggestion is somewhere a
  device can actually be mounted.
- **Ranking.** A maximal-coverage greedy picks the site with the largest *marginal* gain,
  after pre-seeding with the **284 devices already installed**. The result is a queue: the
  first site is the best single install, the second is best given the first, and so on.
- **Check.** An integer program (PuLP + CBC) solves the same problem exactly, as an oracle
  to measure how far the greedy queue is from optimal.
- **People stay in charge.** Planners can pin or veto sites, and the tool shows the
  *cost of the override* in lost coverage—try it live in the interactive optimizer above.

## Result

| Strategy | Coverage | Median distance to an AED |
|---|---|---|
| Do nothing | 47.04% | 145 m |
| Rank by demand only | 47.67% | — |
| Maximal-coverage queue | **56.90%** | **111 m** |

The greedy queue reaches at least **99.3%** of the optimal coverage at every budget tested,
across four planning areas, backed by 142 automated tests.

## What I'd do next

Use real walking routes instead of a detour factor and add building opening hours so 24/7
access is modeled explicitly.
