---
title: GCN reproducibility study
summary: Reproducing Kipf & Welling's graph convolutional network on Cora, then testing how it holds up when labels are scarce.
metric: GCN 80.36% vs MLP 55.40% test accuracy, 5 seeds
year: 2026
status: Research
group: research
order: 12
role: Author (Waterloo CS 679)
stack: [PyTorch, Python]
links:
  - { label: GitHub, href: "https://github.com/Akshaysanthosh/gcn-repo" }
numbers:
  - { n: "80.36%", l: "GCN test accuracy, ± 0.94 over 5 seeds" }
  - { n: "55.40%", l: "MLP baseline, ± 1.47" }
  - { n: "+21.6 pts", l: "GCN lead with only 3 labels per class" }
chart:
  title: "Test accuracy on Cora by labels per class (GCN highlighted)"
  bars:
    - { label: "GCN · 3 labels", value: 55.0, display: "55.0%", highlight: true }
    - { label: "MLP · 3 labels", value: 33.4, display: "33.4%" }
    - { label: "GCN · 20 labels", value: 78.4, display: "78.4%", highlight: true }
    - { label: "MLP · 20 labels", value: 54.7, display: "54.7%" }
---

## Question

Does a graph convolutional network really beat a plain MLP on Cora by as much as the original paper says? And how much of the gap comes from the graph doing the work when labels are scarce?

## Setup

Standard Planetoid split, five seeds, mean ± sample standard deviation. GCN and an MLP baseline in PyTorch.

| Model | Test accuracy | Macro-F1 |
|---|---|---|
| GCN | 80.36 ± 0.94% | 79.34 ± 0.93% |
| MLP | 55.40 ± 1.47% | 54.40 ± 1.31% |

## Label sparsity

| Labels per class | GCN | MLP |
|---|---|---|
| 3 | 55.0% | 33.4% |
| 5 | 62.5% | 38.1% |
| 20 | 78.4% | 54.7% |

The graph carries much of the signal. The GCN with 5 labels per class beats the MLP with 20.

## Limits

One small transductive dataset. Dense adjacency matrices limit scale. The model is evaluated at the stopping epoch rather than at the best validation checkpoint.
