---
title: Event management system
oneLiner: A web app for university societies to run events, from proposal and approval to registration and check-in, with a one-click demo for each role.
status: live
stack: [Next.js, TypeScript, Firebase]
links:
  demo: https://event-management-system-three-hazel.vercel.app
  code: https://github.com/COMPUTATION-NOT-FOUND/event-management-system
metrics:
  - "3 one-click demo roles"
  - "318 tests"
credit: Team project with Hamna Sajid, Syed Taha and Adeena Arif.
order: 7
---

## Problem

Societies plan events over chat groups and spreadsheets, and approvals get lost between the
society, the faculty adviser and the administration.

## Approach

- **Roles.** Students, society organisers and administrators each get their own view.
- **Workflow.** An event moves from proposal to approval to registration and check-in.
- **Demo mode.** The public demo runs entirely in the browser on seed data, with one-click
  logins for each role, so visitors can try every screen without an account.

## Result

318 automated tests cover the workflow.

## What I'd do next

Add calendar export and reminders before each event.
