---
title: Pakistan Tax Law Q&A (RAG)
oneLiner: Statutory RAG assistant over Pakistan's Income Tax Ordinance & Sales Tax Act that routes by statute and cites exact sections.
track: ai
status: live
stack: [Python, RAG, Gradio, Hugging Face Spaces, Groq]
links:
  demo: https://huggingface.co/spaces/COMPUTATION-NOT-FOUND/pakistan-tax-rag
  writeup: /blog/pakistan-tax-qa/
cover: /images/pakistan-tax-qa.png
coverAlt: Pakistan Tax Law Q&A Gradio interface showing law selector, question input, sources panel, and sample legal queries.
headlineMetric: "3,950 statutory sections · 234 definitions · 20/20 eval"
metrics:
  - "3,950 sections and sub-units"
  - "234 statutory definitions"
  - "20/20 on test set (local Qwen)"
sleeps: true
featured: false
order: 3
---

## Problem

Tax law is long, cross-referenced, and full of defined terms. A general chatbot answers
confidently and cites nothing, so you cannot verify whether a number or clause is real.

## Approach

- **Two Acts.** Indexes the Income Tax Ordinance 2001 (2,886 sections and sub-units, 149
  definitions) and the Sales Tax Act 1990 (1,064 sections and sub-units, 85 definitions).
- **Statute routing & definitions.** Each question is routed to the matching Act first, and
  that Act's own statutory definitions are injected into the context so legal terms mean
  exactly what the law specifies.
- **Table preservation.** Multi-page statutory tables are rejoined with preserved headers
  (the section 33 penalty table alone spans 38 structured rows).
- **Verifiable citations.** Every response cites exact sections alongside a collapsible Sources panel.

## Result

With a local Qwen model it scores **20/20** on the evaluation suite, and runs live on
Hugging Face Spaces with one-click sample tax questions.

## What I'd do next

Track annual Finance Act amendments and show which statutory revision an answer relied on.
