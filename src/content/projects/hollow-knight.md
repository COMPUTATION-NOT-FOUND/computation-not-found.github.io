---
title: Hollow Knight Imitation Agent
oneLiner: End-to-end behavioral cloning pipeline—from a C# Unity data-logger mod to a PyTorch CNN ensemble that fights a boss live.
track: ai
status: sandbox
interactiveDemo: hk
stack: [Python, PyTorch, C#, Unity Modding]
links:
  code: https://github.com/COMPUTATION-NOT-FOUND/hollow-knight-behavioral-cloning
  report: /reports/hollow-knight-behavioral-cloning.pdf
cover: /images/hollow-knight.jpg
coverAlt: In-game Hollow Knight boss fight against Gruz Mother with live GameAgentMod action probability telemetry overlay.
headlineMetric: "ROC AUC 0.86–0.96 · 5,946 synchronized frames"
metrics:
  - "5,946 recorded frames"
  - "ROC AUC 0.86–0.96 per action"
  - "Live C# pipe → Python agent"
credit: Team project with Muhammad Abdullah Faraz (Machine Learning, IBA Karachi).
stale: true
staleNote: "Course project, released as submitted. The report was revised to recompute metrics against a 'never press' baseline and document distribution shift. A rework with sequence models is planned; this version stays as the baseline."
featured: false
order: 4
---

## Problem

Can a game agent learn to fight a boss just by watching human demonstrations, with no reward
signal? We framed it as multi-label behavioral cloning: from downsampled screen frames and
knight/boss coordinates, predict which of five keys (left, right, jump, dash, attack) a human
would press right now.

## Approach

- **Synchronized capture.** A C# mod for the Hollow Knight Modding API logs each frame,
  player/boss coordinates, and held keys ~3 times per second from the same game update.
- **Multimodal CNN.** A lightweight CNN encodes stacked grayscale frames, concatenates the
  4D position vector, and outputs five independent key logits.
- **Filtered ensemble.** Random hyperparameter search retains models passing per-action
  checks and averages raw logits before sigmoid.
- **Live pipe execution.** A second C# mod streams live frames over stdin/stdout pipes to
  Python, which presses keys via PyAutoGUI at threshold τ = 0.17.

## Result

- **Strong ranking:** ROC AUC spans **0.86 to 0.96** across actions, highest on rare evasion
  moves (Jump 0.95, Dash 0.96).
- **Honest evaluation:** As explored in the interactive inspector above, class-weighted losses
  over-predict offline at τ = 0.50 (PMA 0.778 vs "never press" 0.819), whereas live
  distribution shift lowers output probabilities enough to require τ = 0.17 in-game.

## What I'd do next

Split train/validation by session (not random frames), measure boss win rate and survival
time, and move to sequence models (GRU, masked Transformer, Mamba/S4) with player embeddings.
