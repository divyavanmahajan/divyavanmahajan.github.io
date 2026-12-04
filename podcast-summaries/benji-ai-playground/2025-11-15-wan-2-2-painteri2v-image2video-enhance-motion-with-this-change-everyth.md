---
title: "Wan 2.2 PainterI2V Image2Video - Enhance Motion With This Change Everything!"
date: 2025-11-15
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=lNRncdll5Rs"
youtube: "https://www.youtube.com/watch?v=lNRncdll5Rs"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows that swapping Wan 2.2's native image-to-video node for the PainterI2V custom node restores camera and character motion lost to fast LightX2V four-step sampling."
tags: ["wan-video", "image-to-video", "comfyui", "video-generation", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-15-wan-2-2-painteri2v-image2video-enhance-motion-with-this-change-everyth.md"
draft: false
---

## Thesis

Benji argues that a single node swap fixes a common weakness of fast Wan 2.2 image-to-video generation. Using LightX2V LoRAs with four sampling steps saves time but produces less motion; replacing the native image-to-video node with the PainterI2V custom node gives more dynamic camera moves and character actions without extra models.

## Key points

- **Motion amplitude setting.** Benji explains that PainterI2V exposes a motion amplitude value. He describes 1.5 as the setting for extreme actions such as running and jumping, 1.2 to 1.5 for most scenes, and 1.1 to 1.15 for slight camera or character movement.
- **Easy install.** The node is on GitHub and in ComfyUI Manager. Benji says existing Wan 2.2 users need no extra LoRA or diffusion models.
- **Controlled comparison.** He runs the native node and PainterI2V side by side with identical prompts, LoRAs, model and seeds. With a Japanese woman, a 3D character swinging a sword, and a car accelerating (from an image made with Qwen Image), he reports more dynamic camera motion and smoother details such as falling leaves. For the car the gain is smaller but adds varied angles.
- **Long-video looping.** Benji drops PainterI2V into his earlier Wan 2.2 looping workflow, now a single loop (October 15 update) that he says handles 5 to 30 seconds using travel prompts.
- **LoRA compatibility.** In his tests PainterI2V worked best with only the new LightX2V LoRA; reward LoRAs such as MPS/HPS did not do well. Character and style LoRAs still work, and he found a two-KSampler setup easier to control.

## Quotes

> "same Laura, same model and even the seed numbers are shared the same seed numbers." — Benji

> "So, all I did was switch the image to video node here and use the painter i2v." — Benji
