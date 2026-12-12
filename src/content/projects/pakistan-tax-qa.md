---
title: Pakistan tax law Q&A
oneLiner: Ask a question about Pakistan's income tax or sales tax law and get an answer that cites the exact sections it used.
status: live
stack: [Python, RAG, Gradio, Hugging Face Spaces]
links:
  demo: https://huggingface.co/spaces/COMPUTATION-NOT-FOUND/pakistan-tax-rag
  writeup: /blog/pakistan-tax-qa/
metrics:
  - "3,950 sections and sub-units"
  - "234 definitions"
  - "20/20 on the test set (local model)"
sleeps: true
order: 6
---

## Problem

Tax law is long, cross-referenced, and full of defined terms. A general chatbot answers
confidently and cites nothing, so you cannot check it.

## Approach

- **Two Acts.** The Income Tax Ordinance 2001 (2,886 sections and sub-units, 149
  definitions) and the Sales Tax Act 1990 (1,064 sections and sub-units, 85 definitions).
- **Routing.** Each question is sent to one Act, and that Act's definitions are added to the
  context, so terms mean what the law says they mean.
- **Tables.** Tables in the Acts are extracted as tables; the section 33 penalty table alone
  has 38 rows.
- **Citations.** Every answer cites sections, and a Sources panel shows the exact text used.

## Result

With a local Qwen model it answers all 20 questions in the test set correctly.


## What I'd do next

Add the Finance Act amendments each year, and show which version of a section an answer
relied on.
