---
title: "Jev, the System 1 Model: TypeSafe AI's Diogo Almeida on Maximizing Intelligence/$, from Latent.Space"
date: 2026-12-06
show: cognitive-revolution
url: "https://www.cognitiverevolution.ai/jev-the-system-1-model-typesafe-ai-s-diogo-almeida-on-maximizing-intelligence-from-latent-space/"
youtube: "https://www.youtube.com/watch?v=ANkSdKFFHaA"
duration_min: 157
hosts: ["Nathan Labenz"]
description: "TypeSafe AI's Diogo Almeida argues AI should be optimized for code rather than humans as its consumer, using Jev, a calibrated non-text decision model, to make software reliably intelligent."
tags: ["system-1-models", "calibration", "developer-tools", "reinforcement-learning", "coding-agents"]
source_transcript: "cognitive-revolution/episodes/2026/12/2026-12-06-jev-the-system-1-model-typesafe-ai-s-diogo-almeida-on-maximizing-intel.md"
draft: false
---

## Thesis

This crosspost from Latent Space features swyx interviewing Diogo Almeida, co-founder and CEO of TypeSafe AI, during the launch week of Jev. Almeida argues that today's models are very capable but tuned for the wrong consumer. Pre-training targets autocomplete, RLHF targets human approval, and RLVR targets benchmarks. His alternative is RLCD (reinforcement learning for calibrated decisions), which trains models so that code consumes their outputs. Jev returns typed, calibrated decisions instead of text, and it is optimized for intelligence per dollar.

## Key points

- **What Jev is.** Almeida describes a "System One model" with three primitives. A choice maps to a switch statement, a score to sorting or thresholding, and a "noulli" to an if statement. The name nods to Jevons paradox.
- **Calibration and mode dropping.** He says LeCun's argument that errors compound "seems mathematically obvious" but does not hold empirically. In his account, chat models stay coherent by dropping modes and being overconfident, which makes them poor decision-makers.
- **No refusals, no public benchmarks.** He calls an API refusal a type error and treats safety alignment as a product-layer concern. He also says public benchmarks are easy to game and favors internal evals and evaluation within real workflows.
- **Developer advice.** Pass structured JSON state rather than string templates. Break tasks into many small parallel questions, and fix failures by adding a question and a threshold. He favors robustness (similar inputs give similar outputs) over strict determinism and makes no promise of long-term model support.
- **Traction and use cases.** Jev passed a trillion tokens a day, with usage continuing overnight. Almeida lists dark data, real-time systems, "verify everything" checks on LLM calls, smart software, computer use and coding agents freed from "the tyranny of the KV cache."
- **Origins and the frontier debate.** InstructGPT quickly took about half the LLM market but was used mostly for copywriting. That led Almeida to conclude that code would be the main caller of AI. He argues the push to pace frontier development wrongly assumes everyone must keep doing more RLVR. In his intro, Labenz reports that Jev nearly matched Opus 5.5 on his own taste-based judgment tasks.

## Quotes

> "I think intelligence will be more like a database than a coworker." — Diogo Almeida

> "you fix the bug by adding that question in, adding the threshold, maybe remembering that as a test case, and now it is just solved forever." — Diogo Almeida
