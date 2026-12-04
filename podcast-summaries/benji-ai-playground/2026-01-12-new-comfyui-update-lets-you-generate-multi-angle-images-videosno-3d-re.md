---
title: "New ComfyUI Update Lets You Generate Multi-Angle Images & Videos—No 3D Required!"
date: 2026-01-12
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=k52Hilha11s"
youtube: "https://www.youtube.com/watch?v=k52Hilha11s"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji tests multi-angle image generation with Qwen Image Edit 2511 and a fal LoRA, then compares Wan 2.2 and LTX2 for turning those angles into first-and-last-frame videos."
tags: ["comfyui", "qwen-image-edit", "ltx2", "wan-2-2", "multi-angle-generation", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-12-new-comfyui-update-lets-you-generate-multi-angle-images-videosno-3d-re.md"
draft: false
---

## Thesis

Benji shows that one reference image is now enough to generate consistent multi-angle shots of a character or product in ComfyUI, without 3D modelling, and then animate between those angles. His verdict is that Qwen Image Edit 2511 with a multi-angle LoRA handles the images well, but that Wan 2.2 still gives much smoother first-and-last-frame video than LTX2.

## Key points

- **Multi-angle LoRA.** Benji uses fal's multiple-angles LoRA for Qwen Image Edit 2511, which he says was trained on 96 camera poses and more than 3,000 image pairs rendered from Gaussian-splatting objects, together with the Lightning 4-step LoRA.
- **Drag-and-drop camera control.** The Qwen Multi-Angle Camera custom node sets horizontal and vertical angle and zoom. A prompt list from the Easy-Use node pack produces several angles in one batch.
- **Limits of a single reference.** A red Ferrari gained wings in one generated view and had none in another. Benji's advice is to pick angles the source image actually shows, or describe the missing details in the prompt.
- **Refinement and per-angle control.** A second pass with Z-Image Turbo improves realism and skin tones. Separate samplers per angle, which need more resources, let you regenerate one image at a time. Benji then feeds image pairs into Wan 2.2's first-last-frame node, and says short clips from specific angles are more useful for product ads than a full spin.
- **LTX2 first and last frames.** The updated ComfyUI TTP Toolset adds first, last and middle frame control for LTX2. Benji calls the motion robotic, snapping to the last frame in the final seconds, while a 604 by 604 Wan 2.2 clip moves smoothly. The older LTX 0.9 guide-image approach was worse still in his tests.
- **Options.** The HeroCam LoRA gives a smooth orbit, but only in one preset rotation. The Gemma 3 12B vision-language encoder improves prompt understanding at a high VRAM cost.

## Quotes

> "Because that image is your only reference. The AI can't invent accurate details it's never seen." — Benji

> "Most of the time I've tried this, it comes off as robotic, like the AI has no real sense of how motion should flow between key poses." — Benji
