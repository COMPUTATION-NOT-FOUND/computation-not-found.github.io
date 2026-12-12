---
title: Word Engine (C++17 → WASM)
oneLiner: Compressed DAWG word-search engine compiled to WebAssembly that solves a 2000×2000 grid in 0.87 s and powers two browser games.
track: systems
status: live
stack: [C++17, WebAssembly, Emscripten, JavaScript]
links:
  demo: https://computation-not-found.github.io/word-engine/
  code: https://github.com/COMPUTATION-NOT-FOUND/word-engine
  writeup: /blog/word-engine/
cover: /images/word-engine.png
coverAlt: Word Engine Tessera crossword-tile game running in the browser with 172,823 ENABLE words loaded in WebAssembly.
headlineMetric: "19.0 s → 0.87 s (22× speedup) · 0.93 MB DAWG"
metrics:
  - "19.0 s → 0.87 s on 2000×2000"
  - "DAWG: 54,164 nodes (0.93 MB)"
  - "Expert AI: 2-ply MC + α-β endgame"
featured: true
order: 10
---

## Problem

Scanning a 2000×2000 letter grid against a 172,823-word dictionary with naive hash lookups
takes nearly 20 seconds—far too slow for interactive browser play or competitive AI lookahead.

## Approach

Three engines benchmarked on the exact same 2000×2000 grid (ENABLE dictionary):

| Method | Time | Speedup |
|---|---|---|
| Original DSA Lab 11 hash table | 19.0 s | 1.0× |
| N-gram prefix pruning | 3.6 s | 5.3× |
| Flat-array DAWG (popcount lookup) | **0.87 s** | **21.8×** |

- **Compact automaton.** Daciuk's incremental algorithm compresses all 172,823 words into
  **54,164 nodes (0.93 MB)** in ~0.1 s, compiled to a 284 KB WebAssembly binary via Emscripten.
- **Two playable games.** **Tessera** (Appel–Jacobson crossword move generator + Monte-Carlo
  2-ply lookahead + exact alpha-beta endgame) and **Word Hunt** (12×12 race against the engine).

## Result

Zero-server browser deployment on GitHub Pages: Expert AI beat Hard 13–7 in self-play and
runs exact depth-12 endgames in ~124 ms right inside the visitor's browser.

## What I'd do next

Train learned rack-leave weights via self-play and add pre-endgame search transitions.
