---
title: RelamAi
summary: A hosted home for your curiosity. Save articles, PDFs, screenshots, notes and podcasts, then read and explore your sources in one place.
metric: Public launch Nov 2026 · Chrome extension · 81 tests passing at launch
year: 2026
status: Live
group: building
order: 3
role: Founder, sole engineer
stack: [Next.js, React, Postgres, pgvector, Vercel AI SDK, Stripe, Cloudflare R2, AssemblyAI]
links:
  - { label: relamai.vercel.app, href: "https://relamai.vercel.app" }
---

## What it is

RelamAi is a hosted reading and knowledge app. You save what you come across, whether that is an article, a PDF, a screenshot, a note or a podcast episode, and it becomes a library you can read, search and explore.

## How it's built

- Next.js and React on Vercel, with Postgres and pgvector for search.
- Large audio uploads go to private Cloudflare R2 storage and are transcribed with AssemblyAI. A separate worker handles the long-running jobs.
- A Chrome extension (v0.2.0) saves pages in one click.
- A Free / Plus / Pro plan catalog on Stripe.

## Status

Launched publicly in November 2026, with 81 tests and type checks passing at launch. Paid plans are not switched on yet.
