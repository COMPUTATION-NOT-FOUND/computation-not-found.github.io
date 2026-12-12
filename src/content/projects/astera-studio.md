---
title: Astera Studio HCI Prototype
oneLiner: Responsive, zero-dependency clickable prototype for conversational BI, dashboard pinning, and failed data-pipeline recovery across iPhone, iPad, and desktop.
track: swe
status: live
stack: [HTML5, CSS3, JavaScript, Responsive HCI]
links:
  demo: https://computation-not-found.github.io/astera-studio-mockup/
  code: https://github.com/COMPUTATION-NOT-FOUND/astera-studio-mockup
cover: /images/astera-studio.png
coverAlt: Astera Studio desktop dashboard showing KPI cards, regional target charts, failed pipeline alert banner, and left Action Dial navigation.
headlineMetric: "iPhone · iPad · Desktop · Zero-dependency prototype"
metrics:
  - "3 adaptive breakpoints (iPhone, iPad, Desktop)"
  - "Conversational Ask → Pin → Pipeline flow"
  - "Customizable radial Action Dial + Ctrl+K"
  - "Zero build step, pure HTML/CSS/JS"
featured: false
order: 8
---

## Problem

Enterprise analytics and ETL tools typically split conversational Q&A, KPI dashboards, and
data-pipeline debugging into separate, desktop-only interfaces that collapse on tablets and
phones.

## Approach

- **Single adaptive surface.** Built one zero-dependency web prototype (`app.html`) that
  adapts cleanly across iPhone (375 px bottom bar), iPad portrait/landscape (top bar + side
  sheet), and Desktop (left rail with full-height canvas)—plus a side-by-side multi-device
  showcase (`index.html`).
- **Ask → Pin → Inspect provenance.** Visitors ask a natural-language question, inspect the
  generated chart or table, pin it to a dashboard, and open *"How I made this"* to trace the
  backing pipelines.
- **Pipeline failure recovery.** Failed pipelines flag stale dashboard metrics with a single
  actionable alert and step-by-step DAG diagnosis (*Re-run from here*, *Wait longer*, *Ask why*).
- **Customizable Action Dial.** A radial quick-action menu (`Recommended`, `Most used`, or
  `My choice`) paired with `Ctrl+K` command search keeps frequent actions one tap away on
  every screen size.

## Result

Delivered as a live, interactive HCI assessment prototype hosted on GitHub Pages with a
one-page design note documenting the layout and interaction trade-offs.

## What I'd do next

Wire the prototype's Ask and Pipeline panels to a live SQL/ETL backend with persistent
workspace state.
