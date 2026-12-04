---
title: "Qwen4 35B A3B Agent Test Fully Local Using DSH"
date: 2026-12-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=wG5R7PXfJPc"
youtube: "https://www.youtube.com/watch?v=wG5R7PXfJPc"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji reads Qwen's own benchmark chart for Qwen4-35B-A3B and runs it fully locally as an agent, concluding it handles daily and agentic tasks but is not a top-tier model."
tags: ["local-llm", "qwen", "ai-agents", "benchmarks", "dgx-spark"]
source_transcript: "benji-ai-playground/episodes/2026/12/2026-12-04-qwen4-35b-a3b-agent-test-fully-local-using-dsh.md"
draft: false
---

## Thesis

Benji argues that Qwen4-35B-A3B, the first open-weight Qwen4 model (Apache 2.0, 3B active parameters), is a capable local model for everyday and agentic work, but that its benchmark wins are uneven and some coverage overhypes it. His one-shot agent test on a DGX Spark produced a usable but not production-grade result.

## Key points

- **Reading the chart carefully.** Benji notes every score is reported by Qwen and none has been independently reproduced. Against the dense Qwen3.8-27B it shows 10 wins, one tie (Chartography) and one loss (GPQA, 86.9 vs 89.2), with the largest gains on Terminal Bench (5.6 to 21.2) and Deep SWE (42.2 to 61.8).
- **The Flash Next comparison.** Against Qwen3.8-Flash-Next the result is six wins each. Benji singles out Frontier Code: the new model beats the 27B by about a point but loses to Flash Next 16.1 to 27.1, which he calls the place where the chart flatters itself.
- **Why agent loops are cheap.** He explains the architecture: three of every four layers use gated linear attention (DeltaNet), the fourth is sparse attention selecting about 2,048 tokens per query, plus a 10-million-entry n-gram lookup table. He relays Qwen's claim that this adds quality with no extra compute, flagging it as Qwen's statement.
- **Local setup.** Benji runs NVFP4 weights on a modified Basalt inference engine with DeepSeek Harness as the agent, keeping all 35B parameters in memory. He points most users to the GGUF quantizations in llama.cpp or LM Studio, and warns to use Qwen's new tokenizer reference code.
- **The agent test.** Given his DocIndex GitHub repo, the model built a WebGL landing page in one shot over 26 steps and 25 minutes. Benji says it understood the product and its setup steps, but some title colours and text readability against the animated background needed work.
- **Unified models.** He closes by showing a fifth-generation model made by recursive self-improvement on Inkling 2 Mini and predicts a shift toward unified models handling text and graphics together.

## Quotes

> "I'd say these AI models can do the basics, but don't expect production grade from the first result." — Benji

> "Some videos I've seen are overhyping the Qwen 4 models, saying they can overkill other models." — Benji
