---
title: "SCAIL 2 In ComfyUI - Big Improve from Last Version! Character Animation Without ControlNet!"
date: 2026-06-11
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=jtIsLWP3DdM"
youtube: "https://www.youtube.com/watch?v=jtIsLWP3DdM"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests SCAIL-2 in ComfyUI and argues it transfers character motion from a reference video using RoPE and colour masks alone, making ControlNet pose and depth conditioning unnecessary."
tags: ["comfyui", "character-animation", "video-to-video", "motion-transfer", "open-weight-models"]
source_transcript: "benji-ai-playground/episodes/2026/06/2026-06-11-scail-2-in-comfyui-big-improve-from-last-version-character-animation-w.md"
draft: false
---

## Thesis

Benji walks through SCAIL-2, the character animation framework from Tsinghua University and Z.AI, running natively in ComfyUI. His argument is that motion transfer no longer needs skeleton poses, DWPose or depth-map ControlNets: SCAIL-2 handles it internally with rotary position embedding (RoPE) and in-context mask conditions, and he finds it a clear step up from the earlier SCAIL preview.

## Key points

- **What changed from version 1.** Benji notes that the earlier SCAIL used 3D pose control, while SCAIL-2 uses model-specific RoPE plus in-context mask conditions, and now supports animals as well as humans and multi-character scenes.
- **Setup.** ComfyUI had support on launch day, with FP16, FP8 and FP8 MX variants. It also needs the Wan 2.1 text encoder, VAE and CLIP Vision, plus the LightX2V LoRA, which allows sampling in as few as four steps; Benji finds six steps a good balance.
- **Replacement mode and masks.** A Boolean switch decides whether the reference character replaces a masked element in the source video. SAM 3 video tracking feeds a new colour-mask node, with each tracked character given its own colour.
- **Multi-character and long videos.** In a boxing test with two characters, Benji builds the first frame with Qwen Edit, tracks both fighters with SAM 3.1 and uses a for loop to extend past the default 81-frame limit, here over five passes.
- **Results.** Benji reports better image quality, character fidelity and physics than the preview version, citing a swapped character's jacket that moves with the motion even though the source boxers wore none. A cartoon character also picked up hair, arm and eyebrow movement from realistic stock footage.
- **Direction of travel.** Benji argues that models such as Bernini and SCAIL-2 show ControlNet giving way to built-in techniques, and he rates SCAIL-2 better than Wan 2.2 Animate for this kind of motion mimicking, despite its older Wan 2.1 base.

## Quotes

> "for diffusion transformer models in 2026, ControlNet is kind of old school at this point." — Benji

> "I would say this model is actually even better than I2.2 Animate for this specific kind of motion mimicking and video editing task." — Benji
