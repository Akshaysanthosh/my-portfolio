---
title: PagePulse
summary: Watches exact URLs and emails you when something meaningful changes. Code decides what changed; a model only explains it.
metric: Deterministic diff pipeline · LLMs never gate an alert
year: 2026
status: MVP
group: building
order: 6
role: Sole author
stack: [Next.js, FastAPI, Python, Supabase, SQLite, Stripe, Playwright]
links:
  - { label: Case study, href: "https://github.com/Akshaysanthosh/Akshaysanthosh/blob/main/case-studies/pagepulse.md" }
---

## The idea

Most change monitors either alert on every pixel or hand the whole page to a model and hope. PagePulse does it in two layers.

1. **Detection is deterministic:** fetch, extract, normalise, hash, diff, filter, classify. If the code says nothing meaningful changed, there is no alert.
2. **Enrichment is optional:** an LLM summary of what changed, screenshots and vision. These run after detection and can never trigger or block an alert on their own. "Shadow" LLM evaluators run alongside to compare against the deterministic result.

## Architecture

A Next.js frontend, a FastAPI API and a Python polling worker. Supabase for auth and screenshot storage, SQLite on a Railway volume for worker state, Stripe for billing, Resend for email, and Playwright end-to-end tests. Deployed on Vercel and Railway.

## Limits

Built as a three-day MVP and extended over the following months. I make no accuracy, latency, customer or uptime claims. The source is private; the case study is public.
