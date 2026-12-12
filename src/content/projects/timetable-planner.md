---
title: Clash-free timetable planner
oneLiner: List the options for each class, lesson or shift, block the hours you can't make, and see every weekly timetable with no clashes, found by a constraint solver.
status: live
stack: [Python, OR-Tools CP-SAT, Flask, HTMX, Tailwind]
links:
  demo: https://ai-scheduler-yp02.onrender.com
  code: https://github.com/COMPUTATION-NOT-FOUND/AI-Course-Planner
metrics:
  - "every clash-free option"
  - "any weekly schedule, CSV import"
  - "export to calendar (.ics) or CSV"
sleeps: true
order: 9
---

## Problem

Choosing between options by hand (course sections, lesson slots, shifts) means checking dozens
of combinations for clashes, and it is easy to miss the one that leaves Fridays free.

## Approach

- **Solver.** Google OR-Tools CP-SAT enumerates every clash-free combination, picking exactly one
  option per activity, and ranks them by number of days, gaps or preferred options.
- **Your own plan.** Type in activities and options or import a CSV, block busy hours and lock
  what you've already decided. The IBA Fall 2026 timetable is built in as a university example.
- **Interface.** Flask with HTMX and Tailwind: a light page with no front-end build. Results
  export to a calendar file or CSV.

## Result

The planner lists every valid timetable, not just one, so the trade-offs are visible: fewer days
on campus against fewer gaps, for example. Automated checks cover the solver, ranking and both
the general and university modes.

## What I'd do next

Let people weight their preferences, such as fewer early mornings against free days, and save
plans to share with others.
