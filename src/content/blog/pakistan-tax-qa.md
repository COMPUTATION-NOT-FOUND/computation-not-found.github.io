---
title: "A tax-law chatbot that has to show its sources"
date: 2026-11-26
draft: true
tags: [rag, llm, python, gradio, legal-text]
live: https://huggingface.co/spaces/COMPUTATION-NOT-FOUND/pakistan-tax-rag
repo: https://huggingface.co/spaces/COMPUTATION-NOT-FOUND/pakistan-tax-rag/tree/main
project: pakistan-tax-qa
---

> TODO(you): opening. Where this started (the course version with Pinecone + Mistral-7B),
> and why answers *without* citations are useless for law.

## What it does

Ask a question about Pakistani tax law and get an answer that cites the sections it comes
from. It uses only two Acts, as amended up to 30 June 2026:

- Income Tax Ordinance, 2001: 2,886 sections and sub-units, 149 definitions
- Sales Tax Act, 1990: 1,064 sections and sub-units, 85 definitions

A **Sources** panel shows exactly which text the model was given, so you can check every
claim.

> TODO(you): screenshot of a question, the answer, and the Sources panel.

## Four steps per question

1. **Pick the law first.** Income tax and sales tax use the same words for different
   things, so the question is routed to one Act (chosen by you or from its wording)
   before any search happens.
2. **Definitions first.** If the question uses a term the Act defines, such as
   "zero-rated supply", that Act's own definition goes into the context.
3. **Search.** Full-text search over that Act's sections.
4. **Answer with citations.** The model may only use what it was given, and must cite it.

## The hard part was the PDFs, not the AI

> TODO(you): one sentence on what the raw law PDFs looked like.

- **Tables lost their meaning when split into chunks.** A row like "3 | 25,000" means
  nothing without its column headers. Now each row keeps its column names, and rows split
  across pages are joined back together. The s.33 penalty table comes out as 38 complete
  rows.
- **Schedule headings** ("Division ...") are now chunks of their own, so search can find them.
- **The evaluation script had a bug too:** it read "Rs. 300,000" as a section number.

A 20-question test set (`rag/eval.py`) checks both the answer and its citations. The
current version scored **20/20** with a local model.

> TODO(you): add the Groq score here once the full eval has run on it.

## Deploying it: a 403 that wasn't about the key

On Hugging Face Spaces, every Groq call returned **403**. The key was fine. The cause was
Cloudflare (error 1010) blocking Python's default `Python-urllib` user agent. Sending a
named user agent (`taxation-rag/1.0`) fixed it. HTTP errors now show the provider's actual
reply, so the next mystery takes minutes, not hours.

Providers are tried in order (`groq,gemini`), so if one fails the next one answers.

## Limits

- This is information, not legal advice.
- Questions go to an online AI service, so don't type personal details.
- Some small schedule tables still lack column names.

> TODO(you): what you'd add next, e.g. Finance Act amendments by year, or Urdu questions.
