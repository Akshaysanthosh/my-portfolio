---
title: Zeta Reason
summary: A workbench for comparing LLMs on reasoning tasks and inspecting their chain of thought, not just their final answers.
metric: 7 metrics incl. calibration (Brier, ECE) · 5 model providers · 81 backend tests
year: 2025
status: Research prototype
group: research
order: 11
role: Creator
stack: [Python, FastAPI, React, TypeScript, Vite]
links:
  - { label: GitHub, href: "https://github.com/zeta-reason/core" }
  - { label: Case study, href: "https://github.com/Akshaysanthosh/Akshaysanthosh/blob/main/case-studies/zeta-reason.md" }
  - { label: Essay, href: "/blog/ai-systems-that-reason" }
---

## What it does

Load a JSONL dataset, run several models on it, and compare them side by side. The Summary view ranks models; the Research view lets you read each chain of thought next to its answer.

## Metrics

- Accuracy, using normalised exact match.
- **Calibration:** Brier score and expected calibration error, because a model that is confidently wrong is worse than one that knows it's unsure.
- Two experimental metrics, SCE v0 and USR v0.
- Chain-of-thought length and latency.

Providers: OpenAI, DeepSeek, Qwen, GLM, and a dummy provider for tests. The FastAPI backend passes 81 tests.

## Honest limits

This shows evaluation infrastructure, not a validated measure of reasoning faithfulness. USR v0 is based on whether the answer is correct and doesn't check the reasoning steps. SCE v0 measures how varied answers are across questions, not whether a model repeats itself. The frontend production build currently fails its TypeScript checks.
