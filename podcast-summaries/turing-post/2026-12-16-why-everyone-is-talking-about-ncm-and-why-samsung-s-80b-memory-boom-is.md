---
title: "Why Everyone Is Talking About NCM – And Why Samsung's $80B Memory Boom Isn't Over"
date: 2026-12-16
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/why_everyone_is_talking_about_ncm_and_why_samsung_s_80b_memory_boom_isn_t_over"
youtube: "https://www.youtube.com/watch?v=SdVGVQcewh4"
duration_min: 18
hosts: ["Ksenia Se"]
guests: []
description: "Stanford's Next-Concept Modeling generates text coarse-to-fine and beats diffusion models on speed, but it neither ends LLMs nor threatens NVIDIA or the AI memory boom."
tags: ["next-concept-modeling", "diffusion-models", "inference", "ai-hardware", "memory-chips"]
source_transcript: "turing-post/episodes/2026/12/2026-12-16-why-everyone-is-talking-about-ncm-and-why-samsung-s-80b-memory-boom-is.md"
draft: false
---

## Thesis

Ksenia Se sets record memory-chip earnings against viral claims that a Stanford paper made LLMs and memory chips obsolete. She reads the Next-Concept Modeling (NCM) paper from Hazy Research and Together AI and finds a real advance in parallel, coarse-to-fine text generation. Its own stated limitations, she argues, undercut the hype, and the method may even favour GPUs.

## Key points

- **The memory bottleneck.** Autoregressive LLMs generate one token per pass, so GPUs spend most of their time moving weights from high-bandwidth memory. Se links this to Samsung's 107.4 trillion won quarterly operating profit, SK Hynix's 79.7% margin, and Micron selling 75% of its 2027 capacity.
- **Why not diffusion.** Se says text diffusion models need 128 to 1,024 refinement steps, cannot reuse past work, and are costly to train. MDLM and Duo needed over 500 billion training tokens.
- **How NCM works.** A multi-scale residual VQ-VAE tokenizer compresses text into a pyramid of codes. Nested dropout forces global structure into the early levels. A next-concept transformer then predicts each level in parallel. The idea traces back to Burt and Adelson's 1983 Laplacian pyramid and the 2024 VAR image model.
- **Results.** On an H100, NCM generates 1,024-token passages in 32 passes, 10 times faster than the strongest diffusion baseline. It runs 21 times faster than Duo on LM1B with better perplexity (93.1 vs 97.3) and 31 times faster on XSum. It solves 86.1% of hard Sudoku, against 1% for a same-size autoregressive baseline.
- **Five caveats.** Se lists five limits. The models are small, with scaling to 725 million parameters called preliminary. Output length is fixed. Each task needs its own model. All speedups are measured against diffusion, not optimized autoregressive models with KV caching or speculative decoding. Finally, the hardware claim is backwards.
- **Good for NVIDIA.** Parallel level prediction swaps matrix-vector for matrix-matrix multiplies, which raises arithmetic intensity and keeps tensor cores busy. Se expects a hybrid future: autoregressive models for fluency, energy-based models for verification, and coarse-to-fine models for structured generation.

## Quotes

> "And parallelizing generation does not kill GPUs. It makes GPUs happier." — Ksenia Se

> "A clever October paper does not cancel physics or multi-year fab contracts." — Ksenia Se
