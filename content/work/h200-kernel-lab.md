---
title: H200 Kernel Lab
summary: Exact BF16 projection kernels on an NVIDIA H200 for the Open Kernel Challenge, with careful benchmarking and an honest record of what didn't work.
metric: 1.52067× the SGLang baseline · 9/9 correctness · rank 270 of 1,515
year: 2026
status: Case study
group: research
order: 10
role: Integration, validation and benchmarking
stack: [CUDA, CUTLASS, cuBLASLt, Python, Modal]
links:
  - { label: GitHub, href: "https://github.com/Akshaysanthosh/h200-kernel-lab" }
numbers:
  - { n: "1.52067×", l: "official score vs SGLang (95% CI 1.498–1.543)" }
  - { n: "9 / 9", l: "correctness tests, no integrity flags" }
  - { n: "270 / 1,515", l: "leaderboard rank at submission" }
chart:
  title: "Official challenge score, relative to SGLang (higher is better)"
  caption: "Geometric-mean benchmark score for out = x @ W.T in lossless BF16. Not end-to-end serving throughput."
  bars:
    - { label: "SGLang baseline", value: 1, display: "1.00×" }
    - { label: "Earlier best", value: 1.22741, display: "1.227×" }
    - { label: "Submitted", value: 1.52067, display: "1.521×", highlight: true }
---

## What this is

The Open Kernel Challenge scored exact BF16 projection kernels (`out = x @ W.T`) on an H200 against SGLang. My submission scored **1.52067×** the baseline, which works out to about 34% less benchmark execution time, with 9 of 9 correctness tests passing.

To be precise about credit: the scored kernel is an adaptation of Nathen Fernandes's public v18 solution (MIT licence). I replaced its serving-library dispatch dependency with an explicit linear fallback. This is not a novel kernel, and it was not a top-10 finish.

## What I actually did

The useful work was in measurement and in ruling things out:

- **Benchmark calibration.** Paired CUDA-graph benchmarks, cold-L2 cache flushing, independent seeds, and identical-code controls, so I could tell real gains from noise.
- **Independent validation** of correctness and of the official result.
- **Experiments** with lossless BF16 formats, Hopper WGMMA and TMA, CUTLASS and cuBLASLt, each documented along with why it was rejected.
- **Discipline about promotion.** A hybrid variant scored 1.53485× in an official check but was not promoted, because its confidence interval overlapped the current best. A higher number isn't a better kernel until the statistics say so.

## Limits

The 40% speed-up target was not reached. The score is the challenge's geometric-mean metric, not model-serving throughput. The repository is a curated snapshot rather than the original history. The work was AI-assisted throughout.
