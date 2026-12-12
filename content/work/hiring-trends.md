---
title: Hiring Trends
summary: What about 370 top tech companies are hiring for, read every day from their own job boards, with no aggregators in between.
metric: 38,440 postings from 361 companies in the first snapshot
year: 2026
status: Live
group: building
order: 4
role: Sole author
stack: [Python, SQLite, Postgres, Next.js, Claude API]
links:
  - { label: Live site, href: "https://hiring-trends-kappa.vercel.app" }
numbers:
  - { n: "38,440", l: "postings in the 3 Dec 2026 snapshot" }
  - { n: "361", l: "companies with open roles" }
  - { n: "7", l: "applicant-tracking systems read directly" }
---

## How it works

- Python jobs read public applicant-tracking APIs every day: Greenhouse, Ashby, Lever, Workday, SmartRecruiters, Workable and Recruitee. No scraped aggregators.
- Claude tags each posting with skills, role, seniority, pay and signals, using batch submission under a monthly budget cap.
- Trends are ranked by **how many distinct companies** want something, not by raw posting counts. Each company counts at most 5 roles, and a trend needs at least 3 companies and 5 roles to show up. That stops one company's hiring spree from looking like a market shift.
- A Next.js site reads the results from Postgres.

## Limits

Daily tracking began on 2 December 2026, so growth numbers appear only after 30 days of data. Model tags can be wrong, and similar role titles aren't merged yet.
