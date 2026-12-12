---
title: Dev Agency CRM on Oracle
oneLiner: Full proposal-to-payment software agency CRM built on a 3NF Oracle schema with PL/SQL triggers, stored procedures, and role dashboards.
track: swe
status: live
stack: [Next.js, Node.js, Oracle SQL, PL/SQL]
links:
  demo: https://dev-agency-crm.vercel.app
  code: https://github.com/COMPUTATION-NOT-FOUND/dev-agency-crm
cover: /images/dev-agency-crm.png
coverAlt: Dev Agency CRM admin dashboard for Lumen Labs showing pipeline KPIs, overdue invoices, and action queue.
headlineMetric: "3NF Oracle schema · PL/SQL triggers · 4 demo roles"
metrics:
  - "3NF normalized Oracle schema"
  - "PL/SQL triggers + stored procs"
  - "4 one-click demo roles"
credit: Originally built by LeonaKV18, Hadiya and Anis29017. This fork adds Docker Oracle setup, seeded demo data, role dashboards, the proposal-to-payment workflow, and static demo mode.
featured: false
order: 8
---

## Problem

A growing software agency needs one consistent source of truth tying clients, proposals,
assigned project managers and developers, task completion, and client invoicing together.

## Approach

- **Database-enforced integrity.** A third-normal-form Oracle schema uses PL/SQL triggers and
  stored procedures (`complete_project`, `project_events`) to prevent closing a project with
  open tasks or double-invoicing a client.
- **Action-oriented dashboards.** Every role (Admin, Project Manager, Developer, Client) lands
  on a tailored "Today" view showing pending approvals, overdue invoices, and live timelines.
- **Recorded fixture demo.** The public deployment replays a seeded company (Lumen Labs: 1
  admin, 4 PMs, 15 devs, 12 clients, 22 proposals) so visitors can explore every role with no
  Oracle instance required.

## Result

Runs end to end on Docker Oracle from proposal approval through project delivery to paid
invoice, and serves a fast interactive multi-role demo on Vercel.

## What I'd do next

Add stage-by-stage cycle-time analytics to highlight where proposals or invoices stall.
