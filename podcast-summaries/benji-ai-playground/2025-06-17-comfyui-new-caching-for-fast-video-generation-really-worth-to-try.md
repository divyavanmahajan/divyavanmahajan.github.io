---
title: "ComfyUI New Caching For Fast Video Generation - Really Worth To Try?"
date: 2025-06-17
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=FLVcsF2tiXw"
youtube: "https://www.youtube.com/watch?v=FLVcsF2tiXw"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests MagCache in ComfyUI with Wan 2.1 and FusionX VACE and concludes it brings little speed gain over Sage Attention plus Torch Compile while lowering quality."
tags: ["magcache", "comfyui", "wan-2-1", "inference-speed", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-17-comfyui-new-caching-for-fast-video-generation-really-worth-to-try.md"
draft: false
---

## Thesis

Benji puts MagCache (magnitude-aware cache), pitched as a better successor to TeaCache for Wan 2.1, Hunyuan Video and Flux, through real ComfyUI workflows. His conclusion is sceptical: in his tests it was not faster than his usual Sage Attention and Torch Compile setup with FusionX, and the output looked worse, so he does not plan to use it.

## Key points

- **Setup.** The ComfyUI-MagCache custom node, by the same author as MagCache, installs through ComfyUI Manager and works with native nodes. It goes right after the diffusion model loader, with the model type matched to the checkpoint (Wan 2.1 text-to-video 14B) and a default threshold of 0.24 and K of 4.
- **Torch Compile clash.** Benji found that combining Torch Compile with MagCache throws a forward error, so he patches only Sage Attention before the cache node.
- **Text-to-video timings.** On an RTX 4090, MagCache alone took about 6 minutes for an 81-frame clip; adding Sage Attention cut it to about 5 minutes. He also used the MoviiGen LoRA for more cinematic camera motion.
- **FusionX VACE comparison.** With FusionX VACE at 10 steps, the MagCache run took about 3 minutes, while the same steps without MagCache but with Torch Compile took 2 minutes 26 seconds. Benji says the non-cached result was also more detailed, less flickery and closer to the reference image.
- **Evaluation stance.** Benji acknowledges others report speedups with FusionX, but says he tests every new technique against his production needs and invites viewers to share their own timings.

## Quotes

> "This is not for quality. This is for the generation speed." — Benji

> "I'm not a you know fan of using this kind of trick to generate and for speed of generation." — Benji
