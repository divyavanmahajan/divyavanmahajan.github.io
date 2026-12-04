---
title: "Hermes Agent + LTX 2.3 Local AI Build Visual Storyline Pipeline From Scratch"
date: 2026-05-21
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=6jPhOTUlPq8"
youtube: "https://www.youtube.com/watch?v=6jPhOTUlPq8"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji pairs the OmniNFT LoRA for better LTX audio-video sync with a Hermes Agent skill that drives ComfyUI through a staged, human-reviewed story-to-video pipeline."
tags: ["ai-video", "ai-agents", "comfyui", "ltx-video", "human-in-the-loop"]
source_transcript: "benji-ai-playground/episodes/2026/05/2026-05-21-hermes-agent-ltx-2-3-local-ai-build-visual-storyline-pipeline-from-scr.md"
draft: false
---

## Thesis

Benji demonstrates two pieces working together: OmniNFT, a negative-aware fine-tuned LoRA that improves motion and audio-video sync in LTX Video, and a "visual storyline pipeline" skill for Nous Research's Hermes Agent that runs exported ComfyUI workflows. His argument is that the agent should handle the tedious generation work while a human sets the story and reviews each phase, which saves compute and keeps multi-scene stories consistent.

## Key points

- **OmniNFT.** Benji says the LTX base model can produce out-of-sync motion and degrading quality; OmniNFT helps both. The Hugging Face release is FP32, with a smaller BF16 version for ComfyUI's default format.
- **LTX workflow.** His workflow combines Prompt Relay, Qwen3-VL for auto-generated prompts, the VBVR LoRA, OmniNFT, a crisp-enhance LoRA and distillation. Workflows must be exported in ComfyUI's API format for the agent to use them.
- **Story before visuals.** The skill runs three phases: narrative and character lists as text, then image generation (Z-Image Turbo for characters and places, a Flux reference-to-image workflow for keyframes), then video. Benji criticises starting from character sheets with no story behind them.
- **Human in the loop.** The skill pauses after each phase. In the demo Benji asks in plain conversation for front, side, back and close-up views per character, then checks images for errors like odd eye colours before spending compute on video.
- **Interruptible, portable.** He generated five of 30 planned scenes, interrupting Hermes mid-task to change scope. The skills file could also be used in OpenClaw, and he added a Kling AI API option; he names Seedance 2.0 as another frontier option.
- **Modular workflows.** Benji now builds simpler single-feature ComfyUI workflows so they slot into an agent-driven system.

## Quotes

> "You're not going to fully automate like hands-off everything, but you're going to be involved in the development with the AI agents." — Benji

> "those are just tools. That's not everything in your toolbox. Think of those as just one of your tools." — Benji
