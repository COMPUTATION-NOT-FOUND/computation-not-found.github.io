---
title: Hollow Knight agent from human play
oneLiner: An agent that learns to fight a Hollow Knight boss by imitating recorded human play, from a C# game mod that records data to a CNN ensemble that presses the keys live.
status: code-only
stack: [Python, PyTorch, C#, Unity modding]
links:
  code: https://github.com/COMPUTATION-NOT-FOUND/hollow-knight-behavioral-cloning
  report: /reports/hollow-knight-behavioral-cloning.pdf
metrics:
  - "5,946 recorded frames"
  - "ROC AUC 0.86–0.96 per action"
  - "plays live in the game"
credit: Team project with Muhammad Abdullah Faraz (Machine Learning, IBA Karachi).
stale: true
staleNote: "Course project, released as it was submitted. The report has been revised to recompute the metrics against a simple baseline and to state the evaluation's limits. A rework with sequence models is planned; this version stays as the baseline."
order: 21
---

## Problem

Can a game agent learn to play just by watching a person, with no reward signal? We framed it as
behavioural cloning: from what is on screen and where the knight and the boss are, predict which
of five keys (left, right, jump, dash, attack) a human would hold right now.

## Approach

- **Recording.** A C# mod for the Hollow Knight Modding API saves a frame, the player and enemy
  positions, and the pressed keys about three times a second, all from the same game update.
- **Model.** A small CNN takes downsampled grayscale frames (stacked for motion) plus the
  positions, and outputs five independent key probabilities.
- **Ensemble.** Random hyperparameter search; candidates that are not blind to any key join an
  ensemble whose logits are averaged.
- **Live play.** A second mod streams raw frames to the Python agent over a pipe, and the agent
  presses keys with PyAutoGUI.

## Result

- The ensemble ranks frames well: **ROC AUC 0.86 to 0.96** per key, best for jump and dash.
- In the game the agent moves, jumps between platforms and attacks the boss in a recognisably
  human way.
- Honest caveats, spelled out in the revised report: at the default threshold it presses the
  rare keys far too often, so plain accuracy is below a "never press" baseline; validation frames
  came from the same sessions as training frames; and win rate was never measured.

## What I'd do next

- Split data by session and measure win rate, damage and survival time in the game.
- Record more players, faster than 3 Hz, and try sequence models (GRU, masked transformers,
  state-space models) that see more than three frames.
- Check with Grad-CAM that the model looks at the knight and the boss, not the background.
