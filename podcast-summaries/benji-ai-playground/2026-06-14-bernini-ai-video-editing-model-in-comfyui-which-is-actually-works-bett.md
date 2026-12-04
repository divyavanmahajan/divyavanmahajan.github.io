---
title: "Bernini AI Video Editing Model In ComfyUI - Which Is Actually Works Better?"
date: 2026-06-14
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=G4GMJBQZiVQ"
youtube: "https://www.youtube.com/watch?v=G4GMJBQZiVQ"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests ByteDance's unified Bernini-R video editing model in ComfyUI and finds it beats Scail-2 on multi-character swaps and style transfer but loses on character fidelity."
tags: ["video-editing", "comfyui", "video-generation", "open-source-models", "bytedance"]
source_transcript: "benji-ai-playground/episodes/2026/06/2026-06-14-bernini-ai-video-editing-model-in-comfyui-which-is-actually-works-bett.md"
draft: false
---

## Thesis

Benji presents ByteDance's Bernini-R as a single open model that covers instruction-based editing, reference-guided editing, content insertion and reference-to-video. In his tests it is strongest at reference-guided character and clothing swaps, weaker when given more than two references, and it trades blows with Scail-2: better style transfer and multi-character support, worse likeness to the reference.

## Key points

- **Architecture.** Bernini-R builds on Wan 2.2's dual transformers: a high-noise expert sets layout and a low-noise expert adds detail, switching at 87.5% of the timesteps. Benji notes it uses segment-aware 3D RoPE and plans the output semantically before rendering.
- **ComfyUI setup.** Weights come in FP16, FP8 and MXFP8, plus a lighter 1.3B variant. Benji saw little quality difference between FP8 and FP16. The Bernini conditioning nodes are native, so ComfyUI must be up to date. He built a task selector that inserts the correct system prompt for each task type.
- **Clothing swap.** Using the RV2V task, he replaced a woman's sweater with a red shirt from a reference image. Pose, camera motion and hair falling over the new shirt were kept, although motion is sometimes altered.
- **Reference-to-video.** With four random references at 121 frames instead of the default 81, the male character and desert background held up. The female character was inconsistent and the zombies were weak. Benji concludes it works best with one or two references.
- **Versus Scail-2.** Bernini swapped two characters at once and carried a ninja's yellow outfit pattern across poses, with Benji estimating about 80% style consistency. Scail-2 accepts only one reference image but stayed closer to the reference character.

## Quotes

> "it works well with one or two references, but starts degrading when you go beyond that." — Benji

> "But, Scale 2 gives you tighter character fidelity to the reference image." — Benji
