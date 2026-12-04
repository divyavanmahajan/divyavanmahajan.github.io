---
title: "LTX2 IC LoRA ControlNet Vs Wan Vace - Who Is Actually The Powerhouse?"
date: 2026-01-09
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=wesiwFmDYbk"
youtube: "https://www.youtube.com/watch?v=wesiwFmDYbk"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji finds LTX2's IC LoRA pose control still unreliable for multi-character dance motion next to Wan 2.1, but sees its Detailer LoRA as a useful refinement pass."
tags: ["ai-video", "comfyui", "ltx2", "controlnet", "pose-control"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-09-ltx2-ic-lora-controlnet-vs-wan-vace-who-is-actually-the-powerhouse.md"
draft: false
---

## Thesis

Benji tests LTX2's in-context (IC) LoRAs for ControlNet-style video guidance in ComfyUI and concludes that, despite LTX2's strong leaderboard position, its pose control lags behind the older Wan 2.1 on complex, multi-character motion. His recommendation is to use Wan for motion accuracy and LTX2's Detailer LoRA as a second-pass refinement tool.

## Key points

- **What IC LoRAs are.** LTX2 ships three official in-context LoRAs on Hugging Face (Canny, depth and pose control) that add extra context during inference. Benji says pose control is the one he uses most, mainly for dance videos.
- **First frame first.** His workflow, adapted from the example workflows in Lightricks' ComfyUI-LTXVideo repository, captions a reference image with Qwen3-VL, then generates a pose-matched first frame with Z Image Turbo and the Z Image Union ControlNet. He argues a wrong first frame sends the whole motion sequence off course, as with Wan 2.1 and 2.2.
- **Setup tips.** On low VRAM he suggests the native ComfyUI text encoder with Gemma 3 12B (or an FP8 version), noting it loses the prompt enhancer. He advises leaving the LTX team's tuned two-stage sampler settings alone.
- **Pose results.** On a three-person dance clip, Benji reports wrong hand positions, a crossed arm rendered hanging straight down, and the DWPose detector swapping one dancer's left and right hands. He calls the IC LoRA system experimental for video-to-video control.
- **Wan 2.1 comparison.** Using the same first frame, 12 sampling steps and 720p, a 96-frame Wan 2.1 run kept hand gestures, crossed arms and occlusions locked to the source, in Benji's test.
- **Detailer LoRA.** He sees LTX2's IC Detailer LoRA, used with a looping sampler, as a motion-aware sharpening pass for textures, edges and faces after a base video is made elsewhere.

## Quotes

> "IC Lauras in LTX2 are interesting, but still rough around the edges for precise motion control." — Benji

> "Generate your animation in Waifu 2.1 or 2.2 for accurate motion, then run it through LTX2's detailer Laura for a quality boost." — Benji
