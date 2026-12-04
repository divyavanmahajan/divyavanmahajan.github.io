---
title: "Wan2.2 Fun Inpaint Native Support In ComfyUI - First Last Frame 2 Video Better?"
date: 2025-08-15
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=7f8_3yMNJ7o"
youtube: "https://www.youtube.com/watch?v=7f8_3yMNJ7o"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji runs Wan 2.2 Fun Inpaint with native ComfyUI nodes for first-last-frame video and finds it fast and consistent but less natural in motion than the Wan 2.2 base model."
tags: ["wan-2-2", "comfyui", "first-last-frame", "inpainting", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-15-wan2-2-fun-inpaint-native-support-in-comfyui-first-last-frame-2-video.md"
draft: false
---

## Thesis

After ComfyUI added native support for Alibaba PAI's Wan 2.2 Fun Control and Fun Inpaint models, Benji tests Fun Inpaint for first-and-last-frame video generation and compares it with the Wan 2.2 base model. His verdict: it is fast and keeps characters coherent, but the motion is flatter than the base model and both Fun models still feel experimental.

## Key points

- **Native support.** Benji notes that the ComfyUI team shipped native nodes and two template workflows shortly after his earlier Wan Video Wrapper video. Users need to update ComfyUI first, then find the Fun templates under the video section.
- **Model files.** Weights come either from the Alibaba PAI repo (high- and low-noise files that need renaming) or from ComfyUI's repackaged FP8 and BF16 files. Benji tested FP8 and stresses not mixing quantisation sizes between the high- and low-noise models.
- **Workflow.** The template pairs the models with the LightX2V LoRA, the UMT5-XXL text encoder and the Wan 2.1 VAE. Benji generates the end frame with Flux Kontext from a single start image (a 180-degree rotation) and adds a bypass switch to avoid recomputing it.
- **Speed.** At the template's low default resolution, two sampling steps took about 17 seconds for high noise and 16 for low noise, which Benji calls ideal for prototyping. He finds performance on par with, or slightly faster than, the wrapper.
- **Motion quality.** Compared with the base model, where hair and shoulders move naturally, Benji finds the rotation robotic; doubling the frame rate from 16 fps with interpolation narrows the gap.
- **Verdict.** He calls both Fun models a preview, noting most creators already use ControlNets and first-last-frame methods for short scenes.

## Quotes

> "But here, with fun control, it feels more like a doll on a rotating platform." — Benji

> "Well, honestly, both fun control and fun inpaint are still pretty experimental." — Benji
