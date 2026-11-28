---
title: Prisoner's Dilemma practice app
oneLiner: A desktop app a real class used to write Python strategies for the iterated Prisoner's Dilemma, test them against classmates, and submit them to the class tournament.
status: download
stack: [Python, Flask, PyInstaller]
links:
  download: https://github.com/COMPUTATION-NOT-FOUND/ipd-app/releases
  code: https://github.com/COMPUTATION-NOT-FOUND/ipd-app
metrics:
  - "used by a real class"
  - "Windows, macOS, Linux builds"
featured: true
order: 3
---

## Problem

In the iterated Prisoner's Dilemma, two players repeatedly choose to cooperate or defect.
A class tournament asks each student to write a strategy. Students need somewhere to try
their strategy against others before the deadline, without setting up Python themselves.

## Approach

- **One download.** The app is packaged for Windows, macOS and Linux, and opens locally in
  the browser.
- **Write and test.** Students write a strategy in Python, then play it against built-in
  strategies and against classmates' published ones.
- **Submit.** When they are happy, the app submits the strategy to the class website for the
  tournament.

## Result

The class used it for its tournament.

<!-- TODO(you): how many students, how many strategies submitted, any feedback. -->

## What I'd do next

Show a replay of each match, so students can see the exact round where their strategy lost.
