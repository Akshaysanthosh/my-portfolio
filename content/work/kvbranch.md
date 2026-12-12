---
title: kvbranch
summary: Fork, snapshot and roll back a local LLM's KV cache on Apple silicon, so many agent branches share one long context stored once.
metric: 8 branches × 32K context in 10.3 GB, vs ~40 GB copied
year: 2026
status: Open source · PyPI
group: building
order: 1
role: Sole author
stack: [Python, MLX, mlx-lm, Metal, safetensors]
links:
  - { label: GitHub, href: "https://github.com/Akshaysanthosh/kvbranch" }
  - { label: Docs, href: "https://akshaysanthosh.github.io/kvbranch/" }
  - { label: "pip install kvbranch", href: "https://pypi.org/project/kvbranch/" }
numbers:
  - { n: "10.3 GB", l: "peak memory, 8 branches at 32K" }
  - { n: "5–8 ms", l: "to fork a 32K-token branch" }
  - { n: "57–60 tok/s", l: "all 8 branches decoding at 32K" }
  - { n: "≤ 2e-4", l: "logit difference vs plain mlx-lm" }
chart:
  title: "Peak memory · Qwen3-8B 4-bit · 8 branches · 32K context"
  caption: "MacBook Pro M4 Pro, 24 GB. Copying the context per branch would need about 40 GB and does not fit."
  bars:
    - { label: "Copy per branch", value: 40, display: "~40 GB (doesn't fit)" }
    - { label: "kvbranch", value: 10.3, display: "10.3 GB", highlight: true }
---

## The problem

Agents explore. They try a plan, back up, and try another. With a hosted model that costs tokens. With a local model on a laptop it costs memory: every branch of the conversation drags along its own copy of the KV cache, and at long context a handful of branches no longer fits.

On a 24 GB MacBook, eight branches of Qwen3-8B sharing a 32K-token context would need about 40 GB if each kept its own copy. kvbranch runs the same thing in 10.3 GB.

## How it works

A branch is a path through a tree of **immutable shared segments**, plus one small private tail.

- `fork()` and `snapshot()` freeze the current tail into a new segment. Nothing is copied, which is why forking 32K tokens across 36 layers takes 5–8 ms.
- At each decode step, **cascade attention** reads each unique segment once for every branch that contains it, then merges the partial results with a log-sum-exp. The merge is exact, not an approximation.
- RoPE positions are tracked per row, so branches of different lengths decode together in one batch.
- It plugs into mlx-lm through a per-layer cache object. Model code is untouched.

The ideas come from Hydragen, FlashInfer's cascade inference and SGLang's RadixAttention. The work here was making them run well on MLX and a laptop GPU.

## Results

Measured on a MacBook Pro M4 Pro (16-core GPU, 24 GB), Qwen3-8B 4-bit, 8 branches.

| | 8K context | 32K context |
|---|---|---|
| Peak memory, kvbranch | 6.4 GB | 10.3 GB |
| Peak memory, copy per branch | 15.1 GB | ~40 GB (doesn't fit) |
| Decode, all 8 branches | 106 tok/s | 57–60 tok/s |
| Decode, stock mlx-lm, 1 branch | ~40 tok/s | 12–25 tok/s |
| Fork time | < 1 ms | 5–8 ms |

Other measurements:

- Version 0.2's sliced, compiled attention took 32K decoding from 38 to 57 tok/s, in an A/B test in one process.
- With the shared context stored in 8-bit: 73 tok/s at 8.4 GB peak.
- The OpenAI-compatible server's prefix cache cut a 2.8K-token prompt from 8.8 s to 0.9 s on the second call.

## Correctness

26 tests on random-weight float32 models. Output matches plain mlx-lm token for token, with logits within 2e-4.

## Limits

- Speed varies between runs. At 32K, decoding is compute-bound.
- The 8-bit context is close to float16 but not identical: all 64 tokens matched in 4 of 8 branches.
- In bf16, branches drift about as much as plain mlx-lm batching does.
- Gemma 3's sliding-window caches are not supported yet. Hybrid architectures are tested only on small random models.
