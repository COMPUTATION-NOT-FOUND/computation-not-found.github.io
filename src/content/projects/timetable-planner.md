---
title: Clash-Free Timetable Planner
oneLiner: Constraint-solver web app (OR-Tools CP-SAT) that enumerates every clash-free weekly schedule for university courses, personal routines, or team shifts.
track: swe
status: live
stack: [Python, OR-Tools CP-SAT, Flask, HTMX, Tailwind]
links:
  demo: https://ai-scheduler-yp02.onrender.com
  code: https://github.com/COMPUTATION-NOT-FOUND/AI-Course-Planner
cover: /images/timetable-planner.png
coverAlt: Timetable Planner results showing 500+ clash-free schedules ranked by fewest campus days and instructor preferences.
headlineMetric: "541 real university sections · up to 500 ranked schedules"
metrics:
  - "541 real IBA Fall 2026 sections"
  - "Instant university & personal demos"
  - "CSV import · .ics calendar export"
sleeps: true
featured: true
order: 5
---

## Problem

Choosing between course sections, lessons, or shift options by hand means checking dozens of
combinations for hidden overlaps—and missing the one timetable that frees up an entire day
or fits around a commute.

## Approach

- **CP-SAT enumeration.** Google OR-Tools CP-SAT models each course or activity as a variable
  over its valid sections/options, eliminates blocked times, enforces no pairwise overlaps,
  and enumerates up to 500 valid schedules—falling back to maximal partial schedules if no
  complete assignment fits.
- **Ready-to-run demos.** Ships with the **University Course Picker** (541 real IBA Fall 2026
  sections across 29 programs, plus a one-click BSCS-7 solved demo), alongside custom personal
  and volunteer shift templates and CSV import.
- **Zero-build HTMX UI.** Flask + HTMX + Tailwind renders an interactive weekly block grid,
  live day/gap/instructor preference filters, and one-click `.ics` / CSV export.

## Result

Instead of returning a single opaque schedule, the planner surfaces the full Pareto front of
valid timetables (e.g., 3 campus days vs zero gaps vs preferred instructors), backed by full
automated solver and route verification suites.

## What I'd do next

Add weighted soft-preference sliders (e.g., penalize 8:30 am starts vs long gaps) and
shareable read-only schedule links.
