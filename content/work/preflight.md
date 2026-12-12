---
title: Preflight for Shopify
summary: A launch QA scan for public Shopify storefronts that finds broken links, bad redirects, missing images and missing trust pages before customers do.
year: 2026
status: Private beta
group: earlier
order: 21
role: Sole author
stack: [Next.js, Node, SQLite, linkinator]
links: []
---

It runs a bounded scan and groups what it finds by severity: broken links, redirect chains, missing images, missing trust pages and leftover placeholder URLs. It's built as a single long-running instance with an in-process job queue, not for serverless.
