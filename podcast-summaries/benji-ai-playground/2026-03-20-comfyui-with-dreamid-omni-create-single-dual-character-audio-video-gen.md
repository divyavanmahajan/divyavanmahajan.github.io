---
title: "ComfyUI With DreamID-Omni Create Single & Dual Character Audio-Video Generation"
date: 2026-03-20
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=nFB3pJDse_o"
youtube: "https://www.youtube.com/watch?v=nFB3pJDse_o"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji gets the DreamID-Omni research model running locally in ComfyUI and judges it a useful proof of concept for reference-driven audio-video generation, not a production tool."
tags: ["comfyui", "video-generation", "audio-video-generation", "character-consistency", "open-source-models", "bytedance"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-20-comfyui-with-dreamid-omni-create-single-dual-character-audio-video-gen.md"
draft: false
---

## Thesis

Benji argues that DreamID-Omni, a research project from Tsinghua University and ByteDance, shows that a relatively small model can produce speaking-character video from just a reference image and a reference voice, without training a LoRA. He sees it as the research groundwork behind commercial tools like Seedance 2.0. The quality is well short of production grade, but he still thinks the pipeline is worth studying and modifying.

## Key points

- **Too big for local PCs as released.** Benji says the official FP32 weights are 46 GB, so he converted them to BF16 (about 23 GB) and FP8 (about 11 GB) and published the quantized files.
- **Modified custom nodes.** He describes RunningHub's ComfyUI nodes as a black box tuned for its own servers and dependent on flash attention. His fork adds precision choices, SDPA/Sage/flash attention backends (he prefers Sage), a solver option defaulting to UniPC, and offload settings.
- **File structure matters.** The model builds on Wan 2.2 5B. It needs the umT5-XXL text encoder plus its tokenizer files, the Wan 2.2 VAE and the MMAudio VAE, but not the Wan 5B diffusion weights. Benji says missing tokenizer files are the most common cause of errors.
- **Prompt format.** Prompts tag each reference image as a subject, wrap dialogue between start and end markers, and are split into sections for subjects, actions and audio. He recommends square close-up portraits and 10-15 second voice clips.
- **Test results.** Benji estimates that about 90% of the facial identity carries over. He finds the MMAudio speech output unclear, though it follows the reference voice. A 20-step single-person run took about 1 minute 57 seconds on an RTX 6000 Pro. In the two-person test the second character shows mouth morphing, but prompt adherence is strong, with none of the hallucinated dialogue he has seen from LTX.
- **How big labs build products.** Benji follows the DreamID series from an earlier Wan 2.1 1.3B version to this one. He reads it as an example of large companies iterating on small research projects before scaling them into commercial models.

## Quotes

> "Honestly, this feels like that Iron Man suit they built in a garage. Functional, but not polished." — Benji

> "How big tech companies start with small research projects, put together little pieces like Dream ID Omni, and eventually gather all these small projects into bigger AI models." — Benji
