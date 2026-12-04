---
title: "Inkling 2 Mini - Loop Transformer Local Test 3D Game, Writing, and Math"
date: 2026-11-25
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=UK6ZxI9wCas"
youtube: "https://www.youtube.com/watch?v=UK6ZxI9wCas"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji explains loop transformers and tests Thinking Machines' Inkling 2 Mini locally on a DGX Spark, concluding it handles most daily agent tasks despite slow, sometimes stubborn reasoning."
tags: ["loop-transformers", "local-llm", "ai-agents", "open-weights", "llama-cpp"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-25-inkling-2-mini-loop-transformer-local-test-3d-game-writing-and-math.md"
draft: false
---

## Thesis

Benji argues that loop transformers, which reuse a shared core of layers several times per token, separate reasoning depth from stored parameters. He then runs Thinking Machines' open-weights Inkling 2 Mini as a local agent on a DGX Spark and concludes that, while not a top-tier model, it can handle most daily tasks.

## Key points

- **How the loop works.** Inkling 2 Mini stores 24 layers and 26.4 billion parameters. A 12-layer core (layers 6-17) runs three times, so each token passes through 48 layer applications. Benji traces the idea from adaptive computation time (2016) and the universal transformer (2018) to 2025 recurrent-depth research.
- **Costs and specs.** He lists five trade-offs: backpropagation memory, input reinjection, KV cache per pass, re-reading weights (bandwidth) and a fixed loop count. Per the model card, the model is a sparse mixture of experts (128 experts, eight active), runs about 5.4 billion effective parameters per token, is roughly 20 GB on disk and has a one-million-token context. Benji stresses the benchmarks are vendor-reported.
- **3D game test.** From one Telegram prompt via the DeepSeek harness (Q8 GGUF), the model built a Counter-Strike 1.6 style browser shooter with Three.js, settings menus and an FPS counter, testing itself with screenshots. It took 1 hour 27 minutes and about 7 million tokens on the DGX Spark.
- **Long-form writing.** Asked for a 5,000-word blog post with a 256K context window, the model met the structure rules but retried more than four times to hit the exact word count, so Benji interrupted it.
- **Math and logic.** In plain llama.cpp with maximum reasoning effort, it solved all four trap questions in about six minutes at around 30 tokens per second.

## Quotes

> "Every number here is vendor reported. Run them yourself before you trust them." — Benji

> "The loop is cool, but is it really something you always need?" — Benji
