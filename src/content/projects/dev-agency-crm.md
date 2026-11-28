---
title: Agency CRM on Oracle
oneLiner: A CRM for a software agency that tracks clients from proposal to payment, built on a normalised Oracle schema with triggers and stored procedures.
status: soon
stack: [Next.js, Node.js, Oracle, SQL]
links:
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

<!-- TODO(you): one or two numbers, e.g. tables, procedures, rows of demo data. -->

## What I'd do next

Add reporting on how long each stage of the workflow takes.
