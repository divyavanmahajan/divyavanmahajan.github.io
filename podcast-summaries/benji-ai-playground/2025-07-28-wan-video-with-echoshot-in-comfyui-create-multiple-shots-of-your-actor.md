---
title: "Wan Video With Echoshot In ComfyUI - Create Multiple Shots Of Your Actor"
date: 2025-07-28
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=FN9axmTcyAk"
youtube: "https://www.youtube.com/watch?v=FN9axmTcyAk"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji shows how EchoShot, a LoRA fine-tune of Wan 2.1 1.3B, generates several consistent shots of one character from a single prompt, and judges it a fun experiment rather than a production tool."
tags: ["wan-video", "comfyui", "ai-video-generation", "lora", "character-consistency"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-28-wan-video-with-echoshot-in-comfyui-create-multiple-shots-of-your-actor.md"
draft: false
---

## Thesis

Benji demonstrates EchoShot, a fine-tune of the Wan 2.1 1.3B text-to-video model for multi-shot portrait video. One prompt describes a consistent character and several numbered shots, and a single generation produces all of them. He finds it cheap to run and useful for music-video or cinematic cuts, but limited in detail because of the small base model.

## Key points

- **How it works.** The prompt describes the character's look, then each shot's background and action in square-bracketed sections. Benji says two, three or four shots work if there are enough frames; the example uses 149 frames for three shots.
- **LoRA over full model.** EchoShot is published as a roughly 2 GB diffusion model and as a LoRA of about 300 MB. Benji prefers the LoRA at strength 1 on top of his existing Wan 2.1 1.3B FP32 model, loaded through Kijai's WanVideoWrapper, which he notes is meant for experiments.
- **Sampler settings.** The example workflow uses the self-forcing DMD LoRA for low step counts (the 1.3B counterpart to LightX2V) and a DPM++ scheduler instead of flow-match or UniPC.
- **Low resource use.** Benji's red panda test took about 22 seconds and peaked around 11 GB of VRAM; a 201-frame robot clip used 14 GB.
- **Reference characters via VACE.** Because EchoShot is text-to-video, Benji swaps the empty latent for Wan VACE 1.3B modules and a reference image on a white background. It works but reached about 24 GB of VRAM, and the robot's helmet drifted from the reference; simpler characters held up better.

## Quotes

> "It's using just one single video generation to make this happen." — Benji

> "I think this is a pretty cool thing to experiment with, but it's not really ready for production grade use yet." — Benji
