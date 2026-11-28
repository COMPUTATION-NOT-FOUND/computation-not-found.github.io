---
title: Clash-free timetable planner
oneLiner: Pick your courses and see every timetable that has no clashes, built with a constraint solver.
status: soon
stack: [Python, OR-Tools CP-SAT, Flask, HTMX, Tailwind]
links:
  code: https://github.com/COMPUTATION-NOT-FOUND/AI-Course-Planner
metrics:
  - "every clash-free option"
  - "IBA Fall 2026 timetable built in"
order: 9
---

## Problem

Choosing sections by hand means checking dozens of combinations for clashes, and it is easy
to miss the one that leaves Fridays free.

## Approach

- **Solver.** Google OR-Tools CP-SAT enumerates every clash-free combination of sections.
- **Data.** The IBA Fall 2026 timetable is built in, and any timetable in the same format
  can be loaded.
- **Interface.** Flask with HTMX and Tailwind, so it is a light page with no front-end build.

## Result

<!-- TODO(you): e.g. how many timetables a typical 5-course selection produces, and how fast. -->

## What I'd do next

Let students rank results by preferences such as fewer early mornings or free days.
