---
title: "Minimax H3 New VideoToVideo Animation Pipeline Using SolarRenderer + FastH3-Omni + Singularity V2"
date: 2026-10-26
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=1tETo9M6OrQ"
youtube: "https://www.youtube.com/watch?v=1tETo9M6OrQ"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji builds a ComfyUI video-to-video pipeline on MiniMax H3 with SolarRenderer LoRAs, showing that grey-box or normal-map motion plus descriptive prompts yields controllable cinematic clips."
tags: ["video-generation", "comfyui", "lora", "controlnet", "ai-animation"]
source_transcript: "benji-ai-playground/episodes/2026/10/2026-10-26-minimax-h3-new-videotovideo-animation-pipeline-using-solarrenderer-fas.md"
draft: false
---

## Thesis

Benji presents SolarRenderer as a way to bring the classic 3D animator workflow to AI video: block out motion with grey boxes, skeletons or normal maps, then let MiniMax H3 render the finished scene. He builds the full ComfyUI workflow and argues that the structure input and, above all, a descriptive text prompt decide whether the result holds up when the camera moves.

## Key points

- **Two LoRAs on MiniMax H3.** Benji explains that SolarRenderer pairs a control LoRA, which reads the structure video frame by frame, with a four-step LoRA that cuts sampling to four steps. Causal versions of both generate block by block for near real-time or live use.
- **Supporting models.** He runs FastH3-Omni for reference-to-video and notes that MiniMax H3 Singularity V2, now in int8, claims better action scenes, smoother motion and stronger audio. He switches to Singularity V2 for the high-action rooftop clip.
- **Workflow pieces.** The pipeline uses the SelfLift progressive sampler for two-stage low-to-high resolution sampling in one node, a Metric3D normal-map preprocessor for motion guidance, and NVIDIA RTX VFX nodes to interpolate 24 fps to 48 fps and upscale about 2x. Qwen-Image-2.1 with a DWpose skeleton produces the first frame.
- **Prompts carry the unseen.** In the Assassin's Creed-style test, a vague prompt left the scene as raw blocks once the camera turned away from what the first frame shows. Benji found that describing the jump, the landing and the surroundings fixed this.
- **Input quality matters.** He reports that grey-box video gives weak silhouette signals, while normal maps add layering and depth and produce better renders. The first frame does not need to match the pose exactly.
- **Why a LoRA over native support.** MiniMax H3 already accepts ControlNet-style reference video, but Benji says the LoRA makes motion follow the reference much more closely.

## Quotes

> "This is the old 3D animator workflow with a neural network doing the rendering." — Benji

> "So, what you got to do is give more text prompts to provide that information." — Benji
