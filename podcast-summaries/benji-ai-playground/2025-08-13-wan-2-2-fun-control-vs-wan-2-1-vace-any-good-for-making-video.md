---
title: "Wan 2.2 Fun Control VS Wan 2.1 VACE - Any Good For Making Video?"
date: 2025-08-13
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=b2yLOIWzqGw"
youtube: "https://www.youtube.com/watch?v=b2yLOIWzqGw"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji finds Wan 2.2 Fun Control an experimental preview that only works when the first frame matches the control pose, and says Wan 2.1 VACE keeps characters far more consistent."
tags: ["wan-2-2", "wan-vace", "controlnet", "comfyui", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-13-wan-2-2-fun-control-vs-wan-2-1-vace-any-good-for-making-video.md"
draft: false
---

## Thesis

Benji tests Alibaba PAI's Wan 2.2 Fun Control, a ControlNet-style motion control model, through Kijai's Wan Video Wrapper in ComfyUI. He concludes it can follow motion but is inflexible and inconsistent unless the first frame closely matches the reference video, and that Wan 2.1 VACE remains clearly better while he waits for Wan 2.2 VACE.

## Key points

- **What it does.** Benji explains that Fun Control accepts Canny, depth, pose and MLSD guides plus point trajectories, while the companion Fun Inpaint model animates between first and last frames. He sees both as preview models.
- **Hardware.** The high- and low-noise models are about 28 GB each and need over 20 GB of VRAM; Kijai's FP8 scaled versions are the consumer-GPU option, used in matching pairs.
- **Workflow.** The example uses the DW Pose preprocessor, the LightX2V LoRA, six steps split three and three, and the DPM++ SDE sampler instead of UniPC. Benji adds context options for 81-frame chunks to reach 450 frames, and frame interpolation for smoothness.
- **Bad results.** With a mismatched reference image, outfits change colour, the skirt is missed and the clothing goes off model; raising steps to ten improved colour but not consistency.
- **Good results.** Editing the reference video's first frame with Flux Kontext (adding fire, an anime style) and using Depth Anything V2 instead of DW Pose for complex scenes gave stable, accurate motion.
- **VACE comparison.** Wan 2.1 VACE 14B with the same inputs kept the outfit consistent across different poses at 480p and 720p, which Benji calls a huge difference. He reads Alibaba's pattern as base model, then experimental Fun models, then a full VACE release.

## Quotes

> "So this fun control feels like an early test model of a research thing than a production ready tool." — Benji

> "Think of this fun model as the appetizer before the main course." — Benji
