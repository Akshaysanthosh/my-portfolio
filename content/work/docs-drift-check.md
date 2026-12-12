---
title: Docs Drift Check
summary: A deterministic git-diff scanner, packaged as a Codex skill and plugin, that flags when a code change probably needs a docs change.
metric: Validated on intentional changes in 5 real repos
year: 2026
status: Open source
group: research
order: 13
role: Sole author
stack: [Bash, Git]
links:
  - { label: GitHub, href: "https://github.com/Akshaysanthosh/docs-drift-check" }
---

## What it does

It scans `git diff BASE...HEAD` for changes that usually need documentation: new or renamed environment variables, CLI flags, routes, config keys and setup steps. Then it tells you, or your coding agent, which docs are likely out of date.

It uses plain pattern matching, not a model, so it's fast, free and gives the same answer every time. Agents can call it as a Codex skill or local plugin before they open a pull request.

## Limits

I validated it with intentional changes in five of my own repositories. Those are synthetic scenarios, not a precision and recall benchmark.
