---
title: "The Inference Shift"
date: 2026-05-11
show: stratechery
url: "https://stratechery.com/2026/the-inference-shift/"
youtube: "https://www.youtube.com/watch?v=xyLr6XcktTo"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson argues that AI compute will grow heterogeneous: GPUs for training, fast chips like Cerebras for answer inference, and memory-heavy, good-enough hardware for agentic inference, the largest market."
tags: ["ai-chips", "inference", "agents", "nvidia", "cerebras", "memory"]
source_transcript: "stratechery/episodes/2026/05/2026-05-11-the-inference-shift.md"
draft: false
---

## Thesis

Using the Cerebras IPO as a starting point, Ben Thompson argues that AI compute will stop being a GPU-only story. He separates "answer inference", where speed matters because a human is waiting, from "agentic inference", where agents work without humans and memory capacity matters more than speed. He expects the latter to become the largest market and to favour cheaper, slower hardware.

## Key points

- **Why GPUs won.** Thompson explains that Nvidia's programmable GPUs, CUDA, high-bandwidth memory and chip-to-chip networking suit both training and inference. He cites Anthropic's deal for all of SpaceX's Colossus 1 capacity (over 220,000 NVIDIA GPUs, per Anthropic) as an example of that flexibility.
- **Cerebras' trade-off.** Cerebras makes a whole wafer into one chip. Thompson says the WSE-3 has 44GB of on-chip SRAM against 80GB of HBM on an H100, but 6,000 times the memory bandwidth. It is fast while a model fits on the chip, but low yields make it costly and larger KV caches undercut it.
- **Three inflection points.** Thompson lists ChatGPT, o1's reasoning, and Opus 4.5 with Claude Code as the first usable agents. He sees fast coding inference as temporary, because humans will eventually leave the loop.
- **Memory over speed.** For agentic inference, Thompson argues, context, state and history across KV cache, DRAM, SSDs and databases matter more than token speed. Without a human waiting, delays are acceptable and "good enough" compute and CPU speed for tool use count for more.
- **Winners and losers.** He sees Nvidia's latency-driven premium weakening for agentic workloads despite its Dynamo framework. China has what agentic inference needs, and slower chips make space data centers more viable.

## Quotes

> "the true power of agents will not be that they do work for humans, but rather that they do work without human involvement at all." — Ben Thompson

> "the way we get more compute is by realizing that the compute we have is already good enough." — Ben Thompson
