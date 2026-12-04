---
title: "LTX 2.3 Reference-to-Video Complete Setup Guide - LiconStudio MSR LoRA"
date: 2026-06-08
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Mt17uHPT3wI"
youtube: "https://www.youtube.com/watch?v=Mt17uHPT3wI"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows how LiconStudio's MSR LoRA brings multi-character, multi-background reference-to-video to LTX 2.3 locally, and argues agent automation still needs a human reviewing each step."
tags: ["comfyui", "ltx-video", "reference-to-video", "lora", "ai-agents"]
source_transcript: "benji-ai-playground/episodes/2026/06/2026-06-08-ltx-2-3-reference-to-video-complete-setup-guide-liconstudio-msr-lora.md"
draft: false
---

## Thesis

Benji demonstrates LiconStudio's Multi-Subject Reference (MSR) LoRA and custom node for LTX 2.3, which keeps several characters and a moving background consistent across a video from reference images. He presents it as a lightweight, local alternative to cloud frontier models, and argues that automating the pipeline with agents only works with a human reviewing each step.

## Key points

- **What MSR does.** Benji compares it to reference-to-video in Wan 2.1 VACE and ByteDance's Seedance 2.0. The frontier models have better motion and graphics but run on remote servers; MSR runs locally. Characters and environments stay consistent across camera angles and close-ups.
- **Demo project.** For a cyberpunk music video about AI glitches, Benji used Hermes agents to automate the background scenes and Z-Image Turbo for a character sheet, then generated each clip with LTX 2.3.
- **Three-LoRA stack.** The workflow builds on his LTX 2.3 Prompt Relay setup with Distill LoRA 1.1, the MSR v1 LoRA and the Omnidirectional MFT LoRA. He says adding more LoRAs caused artifacts.
- **Settings that matter.** Following the Hugging Face docs, Benji sets 50 FPS; lower values made the reference images look off. The global prompt briefly describes each reference image, while segment prompts cover actions and camera moves. He keeps the author's negative prompt because in his tests it slightly improved quality, even with a distilled model.
- **Versus Bernini.** Benji finds ByteDance's Bernini, built on Wan 2.2, impressive in showcases but still pending a ComfyUI merge, and prefers the LoRA approach as more practical.
- **Human in the loop.** Answering the charge that automation produces slop, Benji says the user reviews generated images at every step before moving on. Timing, motion and camera switches need that review.

## Quotes

> "When you set it lower, the reference images start looking off in the final output." — Benji

> "I always put the human in the loop. You, as the user, review the generated images before moving on to the next step." — Benji
