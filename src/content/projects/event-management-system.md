---
title: Event Management System (IEMS)
oneLiner: Campus society event platform covering proposals, approvals, registration, and check-in—with one-click browser demo roles.
track: swe
status: live
stack: [Next.js, TypeScript, Firebase, Jest]
links:
  demo: https://event-management-system-three-hazel.vercel.app
  code: https://github.com/COMPUTATION-NOT-FOUND/event-management-system
cover: /images/event-management-system.png
coverAlt: IEMS events catalog showing upcoming IBA society workshops with search, filters, and in-browser demo mode.
headlineMetric: "3 one-click demo roles · 318 automated tests"
metrics:
  - "3 one-click demo roles"
  - "318 unit + emulator tests"
  - "Full RBAC & Firestore rules"
credit: Team project with Hamna Sajid, Syed Taha and Adeena Arif.
featured: false
order: 7
---

## Problem

University societies plan events across scattered chat groups and spreadsheets, causing
approvals between student heads, faculty advisers, and campus administration to slip through
the cracks.

## Approach

- **Role-based workflows.** Dedicated views and permissions for Students, Society Heads, and
  Administrators—from event proposal and approval to registration, wishlist, and calendar export.
- **Zero-friction interactive demo.** Webpack/Next aliasing swaps Firebase modules for a
  persistent `localStorage` demo engine by default, giving reviewers instant one-click logins
  for all three roles without creating accounts.
- **Tested security rules.** 318 automated Jest tests plus Firebase Auth/Firestore emulator
  suites validate every permission boundary.

## Result

A complete end-to-end society event workflow you can click through live in the browser as a
student, society organizer, or administrator, backed by 318 automated checks.

## What I'd do next

Add automated reminder notifications and QR check-in scanning for event doors.
