---
title: Toronto Rent
summary: An anonymous rent map for Toronto, a no-broker listings board, saved searches, and a public rent index once there is enough data to publish one.
metric: 517,674 address points · map API p95 275 ms on 50K reports
year: 2026
status: Live · early
group: building
order: 5
role: Sole author
stack: [Next.js, TypeScript, Supabase, PostGIS, MapLibre, Vercel]
links:
  - { label: Live site, href: "https://torontorent.vercel.app" }
numbers:
  - { n: "517,674", l: "address points loaded from City of Toronto open data" }
  - { n: "275 ms", l: "map API p95 with 50,000 sample reports" }
  - { n: "100", l: "Lighthouse accessibility score on mobile" }
---

## How it works

- Supabase in Canada Central: Postgres with PostGIS, trigram search, row-level security and anonymous sign-ins, so people can report rent without an account.
- Loaded with City of Toronto open data: 158 neighbourhoods, 517,674 address points, 3,575 RentSafeTO buildings and 117 TTC stations.
- MapLibre with OpenFreeMap tiles, Cloudflare Turnstile against spam, and Vercel cron jobs for alerts, data retention and a monthly index build.
- Moderation with an audit log. The public rent index stays off until enough reports exist to publish it without identifying anyone.

## Numbers

With 50,000 sample reports locally, the map API answered at 267 ms median and 275 ms p95. Production Lighthouse on mobile: Performance 87, Accessibility 100. 99 unit tests and 27 Playwright tests.

## Limits

The map takes 6.6 s to become usable on a throttled mobile connection, against a 2.5 s target. Email alerts and the public index are built but switched off.
