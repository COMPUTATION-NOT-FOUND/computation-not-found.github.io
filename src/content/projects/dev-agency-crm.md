---
title: Agency CRM on Oracle
oneLiner: A CRM for a software agency that tracks clients from proposal to payment, built on a normalised Oracle schema with triggers and stored procedures.
status: live
stack: [Next.js, Node.js, Oracle, SQL]
links:
  demo: https://dev-agency-crm.vercel.app
  code: https://github.com/COMPUTATION-NOT-FOUND/dev-agency-crm
metrics:
  - "3NF schema"
  - "triggers + stored procedures"
  - "read-only demo"
credit: Originally built by LeonaKV18, Hadiya and Anis29017. This fork adds the Oracle setup, demo data, role dashboards, the proposal-to-payment workflow and the demo mode.
order: 8
---

## Problem

A small agency needs one place to see each client, the proposals sent to them, the projects
that followed, and whether invoices were paid.

## Approach

- **Schema.** A third-normal-form Oracle schema, with triggers and stored procedures keeping
  the data consistent.
- **Workflow.** A proposal becomes a project, the project produces invoices, and payments
  close them.
- **Dashboards.** Each role sees the numbers that matter to it.
- **Demo.** A read-only deployment lets visitors browse realistic data safely.

## Result

The whole chain, from proposal to project manager to developer to completed project to
invoice to payment, runs end to end on Oracle. A stored procedure refuses to complete a project
while any task is open, and never invoices it twice. The seeded company has 1 admin, 4 project managers, 15 developers, 12 clients
and 22 proposals at every stage, and the public demo serves a recording of that data, so
visitors can sign in as any role without a database behind it.

## What I'd do next

Add reporting on how long each stage of the workflow takes.
