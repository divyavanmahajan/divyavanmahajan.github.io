---
title: "MultiTalk ComfyUI Wan 2.1 - A New High-Level AI Talking Avatar!"
date: 2025-06-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=koBHbr3IYpE"
youtube: "https://www.youtube.com/watch?v=koBHbr3IYpE"
duration_min: 20
hosts: ["Benji"]
guests: []
description: "Benji runs MultiTalk, a Wan 2.1-based talking-avatar model, in ComfyUI and argues its whole-frame generation produces more natural lip sync than mouth-masking tools, at the cost of long render times."
tags: ["multitalk", "wan-2-1", "comfyui", "talking-avatar", "lip-sync"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-23-multitalk-comfyui-wan-2-1-a-new-high-level-ai-talking-avatar.md"
draft: false
---

## Thesis

Benji presents MultiTalk as a step up for AI talking avatars: instead of masking and animating only the mouth, as LivePortrait or LatentSync do, it uses the Wan 2.1 diffusion transformer to generate every frame. He sets it up in ComfyUI through a MultiTalk branch of the Wan Video Wrapper and shows it can produce minute-plus videos on a single GPU, slowly but with fewer failed attempts.

## Key points

- **Hardware.** Benji cites the project's advice to use 480p Wan 2.1 weights on a single GPU such as an RTX 4090 or 5090, roughly 16 GB of VRAM or more. After ComfyUI optimisation, block swap and FP16, he says about 16 GB is enough.
- **Setup.** The MultiTalk model is a separate file of about 10 GB, used with Wan 2.1 image-to-video (he uses the FusionX fine-tune). Switching the wrapper to the MultiTalk branch overwrites the stable install, so he recommends a forked copy instead. The branch's new Python requirements must also be installed.
- **Low steps.** The project does not yet support low-step sampling, but in ComfyUI Benji adds the LightX2V CFG distillation LoRA so he can run very few sampling steps without much quality loss.
- **Workflow.** Frame count is calculated from audio length at 25 fps (5 seconds gives 125 frames). A wav2vec model downloads automatically, and context options generate 81-frame chunks one after another, which is how long videos are possible. Audio can also come from Chatterbox text-to-speech, and images from Flux with a character LoRA. He loads files by path to automate runs with agents such as n8n.
- **Results.** A 1 minute 44 second clip took him 43 minutes. He rates it above Hunyuan Video Avatar, but notes multi-person talking is not yet available in the wrapper workflow.
- **Aside on government AI.** He closes with a light segment on the G7's push for AI in the public sector, weighing efficiency against privacy, bias and accessibility, and arguing for keeping humans in the loop.

## Quotes

> "It's not like the old days where we used previous AI lip-sync techniques that just masked the mouth and did animations on the mouth" — Benji

> "I have used 43 minutes this time to generate. It does need a while to generate, but the quality is better." — Benji
