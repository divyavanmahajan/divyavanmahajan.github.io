---
title: "This ComfyUI Node Can Fully Control Video Camera Motion"
date: 2026-07-29
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=HpKGNd0I1jQ"
youtube: "https://www.youtube.com/watch?v=HpKGNd0I1jQ"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji shows how the CrossView Warp IC-LoRA for LTX Video 2.3 and its ComfyUI node let you re-shoot an existing video from new camera angles using a visual keyframe editor."
tags: ["comfyui", "ltx-video", "ic-lora", "camera-control", "video-to-video"]
source_transcript: "benji-ai-playground/episodes/2026/07/2026-07-29-this-comfyui-node-can-fully-control-video-camera-motion.md"
draft: false
---

## Thesis

Benji demonstrates the CrossView Warp IC-LoRA for LTX Video 2.3 22B, from the same author (Cseti) as the earlier CrossView Prompt. Instead of describing camera angles in text, a ComfyUI custom node lets you drag a virtual camera on a sphere and set keyframes, and the model re-renders a source video from those viewpoints. He argues this turns static tracking shots into far more dynamic multi-angle footage.

## Key points

- **From text to visual control.** Benji contrasts the earlier CrossView Prompt, which switched views via text prompts, with the Warp version, where each keyframe carries its own camera rotation. The ComfyUI-CrossViewWarp node is required alongside the IC-LoRA.
- **Workflow setup.** He loads the LTX 2.3 checkpoint, the distilled LoRA and Sage Attention, and activates the effect with the trigger word "crossview". He swaps the Depth Anything V2 node from the example workflow for the ControlNet auxiliary version he already uses, to avoid duplicate custom nodes.
- **Resolution constraint.** The workflow defaults to 1080p; Benji tried 720p for lower-VRAM users and reports it does not work with the Warp IC-LoRA.
- **Keyframes and trajectories.** The first keyframe always starts at the original camera's centre. He sets points at frames 25, 49 and 73, adds more by right-clicking, chooses smooth or linear interpolation, and edits the JSON keyframe numbers so they match the clip length (121 frames for 5 seconds).
- **Results.** Examples include a car, musicians, a futuristic spaceship and a character turned from side view to front view. He notes the camera path is not always followed exactly, but the angle change is clearly visible. Sampling runs at half resolution, then upscales to 1080p in a second pass.
- **Cinematic VAE.** Swapping in the Cinematic VAE from Hugging Face needs no other settings; Benji judges its quality gain as small but additive.

## Quotes

> "This is way more dynamic than just using a text prompt because what you can do right now is set up different key frames" — Benji

> "But the 720p does not work with the warp IC Laura model." — Benji
