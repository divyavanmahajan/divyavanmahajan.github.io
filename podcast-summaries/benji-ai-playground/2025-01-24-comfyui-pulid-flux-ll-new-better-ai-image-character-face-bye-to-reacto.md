---
title: "ComfyUI PuLID Flux ll - New Better AI Image Character Face - Bye To ReActor"
date: 2025-01-24
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=wF5dk-QIAFQ"
youtube: "https://www.youtube.com/watch?v=wF5dk-QIAFQ"
duration_min: 23
hosts: ["Benji"]
guests: []
description: "Benji argues the rewritten PuLID Flux II nodes for ComfyUI apply a character's identity to new Flux images more naturally than ReActor face swaps, and compares TeaCache with First Block Cache."
tags: ["comfyui", "pulid", "flux", "face-swap", "image-generation", "caching"]
source_transcript: "benji-ai-playground/episodes/2025/01/2025-01-24-comfyui-pulid-flux-ll-new-better-ai-image-character-face-bye-to-reacto.md"
draft: false
---

## Thesis

Benji presents PuLID Flux II, a rewritten set of ComfyUI custom nodes, as a replacement for ReActor face swapping. Rather than pasting one face onto another image, it transfers a character's identity into a newly generated image, so lighting and style blend in. He also tests two speed-up caches and concludes that First Block Cache keeps colours closer to an uncached render than TeaCache.

## Key points

- **Why a rewrite was needed.** Benji shows the previous PuLID Flux nodes producing rusty, pixelated faces (an Albert Einstein test), which he says the author calls "model pollution". Version 2 fixes this.
- **ReActor is out of the picture.** He says ReActor was hard to install, often left visible edges around the swapped face, and has been disabled on GitHub. PuLID Flux II installs from the ComfyUI Manager without extra pip installs.
- **Setup.** Benji's steps: update ComfyUI (he runs 0.3.10), install PuLID Flux II plus the same author's ComfyUI patch nodes, put the roughly 1.1 GB PuLID model (v0.9.1) in a new models/pulid folder, and download the CLIP file and InsightFace detection models by hand to avoid crashes.
- **Caching compared.** In the author's demo workflow, WaveSpeed's First Block Cache node produced a different woman's face. Benji says that is because only the author's own TeaCache and First Block Cache patch nodes are compatible with PuLID. In his tests, generation took about 15 seconds without caching and around 6 seconds with either cache.
- **Colour trade-off.** By Benji's assessment, TeaCache gives lighter, softer tones, while First Block Cache keeps more solid and vibrant colours. He prefers First Block Cache for close-up portraits and advertising creatives, and TeaCache for a softer, artistic look.
- **Multiple characters.** An attention-mask workflow combines solid-colour masks (with combine and invert nodes) to place two reference characters side by side. He demonstrates it with two women on a Tokyo street.

## Quotes

> "right now reactor face swaps are disabled by GitHub due to some restrictions and other issues" — Benji

> "the first block cache offers more vibrant colors while T cash provides a softer look both are efficient in terms of speed but the choice depends on your specific needs" — Benji
