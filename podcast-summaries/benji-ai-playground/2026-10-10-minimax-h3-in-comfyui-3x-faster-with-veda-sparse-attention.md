---
title: "MiniMax H3 in ComfyUI 3X Faster With Veda Sparse Attention"
date: 2026-10-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=r39Ej4L2dO4"
youtube: "https://www.youtube.com/watch?v=r39Ej4L2dO4"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji finds Veda sparse attention speeds up MiniMax H3 video generation in ComfyUI with little quality loss for dialogue scenes, but it struggles with complex, fast motion."
tags: ["ai-video", "comfyui", "sparse-attention", "inference-optimization", "minimax-h3"]
source_transcript: "benji-ai-playground/episodes/2026/10/2026-10-10-minimax-h3-in-comfyui-3x-faster-with-veda-sparse-attention.md"
draft: false
---

## Thesis

Benji tests Veda, a learned sparse attention method for MiniMax H3, in ComfyUI. Veda uses a small predictor distilled from the full model to keep only the attention tiles that matter. Benji concludes that it shortens render times and keeps quality for calm footage such as people talking, but that skipping attention costs detail in high-action scenes.

## Key points

- **How Veda works.** Benji explains that around 90% of attention barely contributes to the final video. Veda's predictor keeps about 10% and skips the rest. He cites the Veda team's claims of up to 6.8x faster attention and about 3x faster end-to-end on longer clips.
- **Setup.** Benji installs the Veda custom node through ComfyUI Manager and puts the two predictor files (T2VA/FL2VA and R2VA) in a models/veda folder. He then adds the node at the end of the model pipeline before the KSampler. He says Veda is not a LoRA, leaves the backbone weights untouched, and stacks with Sage Attention, Triton and turbo LoRAs.
- **Speed test.** For a 15-second reference-to-video clip (362 frames at 0.7 megapixels), the first sampler took 1 minute 57 seconds with Veda. With only Sage Attention and the turbo LoRA, it took 2 minutes 51 seconds. A 10-second clip took about 1 minute 17 seconds, with 28% of attention computed and 72% skipped.
- **Quality trade-off.** Benji says the output was not pixelated, but a coin-flipping hand motion showed problems. For complex motion, he estimates that five or six out of ten generations would be usable.
- **Where it fits.** Benji recommends Veda for drama scenes, dialogue and general footage. When detail matters, he suggests more sampling steps and fewer turbo LoRAs.

## Quotes

> "Around 90% of that attention, honestly, doesn't matter." — Benji

> "So, I would say this one is most likely good for, you know, making drama scenes, people talking, or just in general video footage." — Benji
