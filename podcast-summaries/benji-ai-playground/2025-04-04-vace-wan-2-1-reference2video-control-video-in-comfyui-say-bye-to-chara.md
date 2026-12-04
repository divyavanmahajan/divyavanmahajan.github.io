---
title: "VACE Wan 2.1 Reference2Video & Control Video In ComfyUI - Say Bye To Character Sheet!"
date: 2025-04-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=3wcYbI8s6aU"
youtube: "https://www.youtube.com/watch?v=3wcYbI8s6aU"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji tests the VACE preview for Wan 2.1 in ComfyUI and argues that reference-to-video and pose control can keep characters consistent from a single image, if prompts stay simple."
tags: ["ai-video", "comfyui", "wan-2-1", "character-consistency", "pose-control"]
source_transcript: "benji-ai-playground/episodes/2025/04/2025-04-04-vace-wan-2-1-reference2video-control-video-in-comfyui-say-bye-to-chara.md"
draft: false
---

## Thesis

Benji walks through VACE, an all-in-one video creation and editing model built on Wan 2.1 by the same team, which applies the in-context editing idea of Flux ACE Plus to video. He argues that referencing a single image can replace character sheets or custom LoRA training for consistent characters. His main practical lesson is that short, hand-written prompts work much better than long machine-generated descriptions.

## Key points

- **What VACE does.** Benji explains that VACE takes input frames, reference images and masks, and supports reference-to-video, video-to-video and masked editing. Only preview weights (Wan 2.1 1.3B) were out; he notes a 14B model is still to come and that the team also trained LTX Video with VACE.
- **Local alternative to cloud tools.** He compares reference-to-video to the reference features in Kling and MiniMax, with the difference that VACE runs locally through Kijai's Wan video wrapper nodes in ComfyUI.
- **Multi-reference workflow.** His demo combines a male character, a female character and a background, captioned with Ollama (Llama 3.2 Vision). He finds that by three references consistency and prompt adherence start to slip, and points out that Kling caps references at four.
- **Settings.** Benji skips skip-layer guidance because output gets "overcooked", bypasses TeaCache, and finds CFG 4 a reasonable value while treating other settings as experimental.
- **Prompting.** Long vision-model captions added unwanted details such as a white background and long trousers. He recommends copying only the needed phrases into a combined prompt, or using Florence 2 inside ComfyUI instead of Ollama.
- **Pose control.** With a DWPose-processed reference video and a soldier reference image, VACE kept the walking motion and added some creative variation. He plans to match the first frame's composition in a part two for more accurate motion transfer.

## Quotes

> "I don't think we need to worry too much about consistent characters anymore because with just one image like this, you can already get your consistent style character." — Benji

> "It gets overwhelming if you put too much text into the video input text prompts. Less is more and keeping it simple works better sometimes" — Benji
