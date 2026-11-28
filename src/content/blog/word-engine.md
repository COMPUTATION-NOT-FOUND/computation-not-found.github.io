---
title: "From a DSA lab to a word game AI: 19 seconds to 0.87"
date: 2026-11-26
draft: true
tags: [c++, algorithms, dawg, game-ai, webassembly]
live: https://computation-not-found.github.io/word-engine/
repo: https://github.com/COMPUTATION-NOT-FOUND/word-engine
project: word-engine
---

> TODO(you): opening. What DSA Lab 11 asked for, and what made you come back to it.

## The lab

Find every dictionary word written in a straight line, in any of 8 directions, in a
letter grid. My Lab 11 solution used a hash set of every 3-letter piece that appears in
any word. After each new letter it checked every 3-letter window of the string so far,
and stopped growing in that direction once one window was impossible.

It worked, and it matched the course's reference answers on every grid from 3×3 to
300×300. It's still in the repo, unchanged, in `archive/lab11/`.

## Three ways to do it

| Method | Idea | Work per new letter |
|---|---|---|
| `lab` | the original: check **every** 3-letter window, then look up the whole string | grows with length |
| `ngram` | check only the **newest** window (older ones already passed), require a valid word start, use bitsets | constant |
| `dawg` | walk a DAWG, stop the moment no word starts with these letters | one array lookup |

A DAWG is a trie in which shared endings are merged too, so "-ing" and "-tion" are stored
once. Mine is built with Daciuk's incremental method and packed into flat arrays. Each node
holds a 26-bit letter mask, and you find a child by counting the set bits below its letter
(`popcount`). There are no pointers and no hashing. The whole ENABLE list (172,823 words)
fits in **54,164 nodes, 0.93 MB**, built in about 0.1 s.

## The numbers

ENABLE list, random grids with English letter frequencies, best of 3:

| Grid | Words found | lab | ngram | dawg |
|---|---:|---:|---:|---:|
| 50×50 | 3,510 | 8.8 ms | 1.9 ms | 0.5 ms |
| 250×250 | 92,977 | 281 ms | 53 ms | 13 ms |
| 1000×1000 | 1,502,776 | 4.7 s | 0.89 s | 0.21 s |
| 2000×2000 | 6,028,666 | 19.0 s | 3.6 s | 0.87 s |

All three return the same words, positions and directions.

> TODO(you): chart of these numbers (log scale) or a GIF of the grid search.

## Then I made it play a game

A fast DAWG is exactly what a crossword-tile game AI needs, so I built **Tessera**: an
original game in that family with its own board and letter values. It has a 15×15 board,
100 tiles and 7-tile racks.

**Move generation** is Appel–Jacobson over the DAWG. Searches start only from squares next
to existing tiles, and each empty square keeps a precomputed set of letters that also form
a valid word vertically. A typical position has 300–600 legal moves, found in well under a
millisecond.

**Four AI levels:**

- *Easy:* a random move from the middle third by score.
- *Medium:* the highest score this turn.
- *Hard:* score plus the value of the tiles it keeps. It avoids duplicates, a bad vowel
  balance, and Q without U, and it considers swapping.
- *Expert:* looks ahead (below).

### Why not just use chess search?

Chess engines assume both players see the whole board. Here you can't see the other rack
or the bag, so a deep alpha-beta tree mostly explores positions that never happen. Expert
instead **samples the hidden tiles**: it takes Hard's top ~12 candidates, plays each
against the same random futures (your likely reply, then its next turn), and keeps
dropping the weakest quarter so the time goes to the close calls (successive halving).

When the bag is empty, nothing is hidden anymore, so it switches to real game-tree search:
negamax alpha-beta with iterative deepening to depth 12 and a transposition table, in
about 0.1 s.

**Self-play, 20 games each:**

| Match | Wins | Avg score |
|---|---|---|
| Hard vs Medium | 16–4 | 467 vs 410 |
| Expert (300 ms/move) vs Hard | 13–7 | 461 vs 422 |

> TODO(you): did you play it yourself? Your win rate against Expert would be a great line.

## Running in the browser

The C++ compiles to WebAssembly with Emscripten in GitHub Actions. The engine (284 KB of
wasm) runs in a Web Worker so the page stays smooth while the AI thinks, and the page shows
"what the AI considered" for each move. There's also **Word Hunt**: a 12×12 race against
the AI to find hidden words in 3 minutes.

> TODO(you): screenshot of Tessera with the AI panel open.

## What's next

- Learn the leave values from self-play instead of a hand-set table.
- Look further ahead when the bag is nearly empty ("pre-endgame").
- Paste your own grid into the browser solver.
