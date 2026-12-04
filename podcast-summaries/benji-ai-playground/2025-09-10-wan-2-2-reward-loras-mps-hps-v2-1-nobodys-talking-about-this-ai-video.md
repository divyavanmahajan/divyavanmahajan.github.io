---
title: "Wan 2.2 Reward LoRAs MPS & HPS V2.1 - Nobody’s Talking About This AI Video Hack!"
date: 2025-09-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=2xpOCCTeSXo"
youtube: "https://www.youtube.com/watch?v=2xpOCCTeSXo"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji compares the HPS v2.1 and MPS reward LoRAs for Wan 2.2 and argues that mixing them across high- and low-noise models gives more motion variety."
tags: ["wan-video", "lora", "reward-models", "comfyui", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-10-wan-2-2-reward-loras-mps-hps-v2-1-nobodys-talking-about-this-ai-video.md"
draft: false
---

## Thesis

Benji tests Alibaba PAI's Wan2.2 Fun Reward LoRAs, which use human-preference scoring to improve motion, prompt adherence and aesthetics. He holds that neither HPS v2.1 nor MPS is objectively better; the choice is personal taste. His main point is that Wan 2.2's split into high- and low-noise models lets creators mix the two, which Wan 2.1 did not allow.

## Key points

- **What a reward model is.** Benji describes it as a way to encode human preferences so the AI learns what good or bad motion looks like. He notes that the popular FusionX merge for Wan 2.1 already included MPS.
- **HPS vs MPS.** Citing a breakdown he generated with Qwen 3, Benji says HPS came from an independent open-source researcher and MPS from Kuaishou, Kling AI's parent company. In his summary, HPS uses an OpenCLIP ViT-H/14 variant, supports English only and scores frames individually. MPS uses ViT-L/14, handles multiple languages including Chinese, and judges the whole video for temporal consistency.
- **Test setup.** He uses a ComfyUI text-to-video workflow in three rows: LightX2V only, LightX2V plus MPS, and LightX2V plus HPS. Each reward LoRA needs a high- and low-noise pair. Settings were 480p, 81 frames, the same seed and shift 10 instead of the usual 5 or 8, to allow more movement.
- **Results.** Benji finds LightX2V alone gives awkward, static motion. In his view MPS produces faster, more continuous steps, while HPS adds cinematic stunts and more camera movement, sometimes exaggerated.
- **Mixing pairs.** With HPS on high noise and MPS on low noise, he says colours look richer and the jump-and-climb motion is smoother than the reverse. Overall he leans towards HPS but encourages experimenting with combinations and shift values.

## Quotes

> "From my experience, MPS tends to create faster, more sudden motions, while HPS gives a more cinematic stunt-like feel with enhanced camera angles, too." — Benji

> "The safe way is to use the same model for both high and low noise. But when you mix them, you get way more variety." — Benji
