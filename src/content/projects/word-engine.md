---
title: Word engine
oneLiner: A C++ word-search engine compiled to WebAssembly, fast enough to solve a 2000×2000 grid in under a second, with two word games built on it.
status: live
stack: [C++17, WebAssembly, JavaScript]
links:
  demo: https://computation-not-found.github.io/word-engine/
  code: https://github.com/COMPUTATION-NOT-FOUND/word-engine
  writeup: /blog/word-engine/
metrics:
  - "19.0 s → 0.87 s on 2000×2000"
  - "DAWG: 54,164 nodes, 0.93 MB"
  - "builds in ~0.1 s"
order: 5
---

## Problem

Finding every dictionary word in a large letter grid is slow if you check each word
separately. The goal was to make it fast enough to run in a browser.

## Approach

Three methods, each measured on the same 2000×2000 grid:

| Method | Time |
|---|---|
| Lab baseline | 19.0 s |
| N-gram pruning | 3.6 s |
| DAWG (directed acyclic word graph) | **0.87 s** |

The DAWG for the ENABLE word list has 54,164 nodes (0.93 MB) and builds in about 0.1 s.
The engine is compiled to WebAssembly so it runs in the page.

## Result

Two games use the engine: **Tessera**, a crossword-tile game whose computer opponent uses
Appel–Jacobson move generation, and **Word Hunt**.

## What I'd do next

Run the search in a Web Worker so very large grids never block the page.
