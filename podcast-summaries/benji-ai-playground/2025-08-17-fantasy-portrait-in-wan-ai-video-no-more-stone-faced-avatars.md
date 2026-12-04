---
title: "Fantasy Portrait in Wan AI Video - No More Stone-Faced Avatars!"
date: 2025-08-17
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=iJ4ehmFr2jg"
youtube: "https://www.youtube.com/watch?v=iJ4ehmFr2jg"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji tests Alibaba's FantasyPortrait, a Wan 2.1 facial animation framework, in ComfyUI and finds it transfers expressions and head turns well, even to non-human characters."
tags: ["fantasy-portrait", "wan-2-1", "comfyui", "facial-animation", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-17-fantasy-portrait-in-wan-ai-video-no-more-stone-faced-avatars.md"
draft: false
---

## Thesis

Benji presents FantasyPortrait, a portrait animation framework from an Alibaba team built on the Wan 2.1 image-to-video model, as a practical way to copy facial expressions from a driving video onto any AI-generated character. He runs it locally through Kijai's updated Wan Video Wrapper in ComfyUI and concludes it is usable for real talking-character work, including in his own ad production.

## Key points

- **Better than older tools.** Benji says FantasyPortrait can outperform FantasyTalking and the older LivePortrait, mainly because it follows head turns from side to front, which LivePortrait's bounding-box crop cannot handle.
- **Not just humans.** Expressions from a human driving video can be applied to dogs, cats, 3D models, cartoons, line art or hyperrealistic characters, as long as there is a face in the driving video.
- **Setup.** The FantasyPortrait GitHub repo announced ComfyUI integration on August 14th; users update the Wan Video Wrapper with git pull, which adds face landmark and face detection files. The FP16 model file is about 2 GB, used alongside the Wan 2.1 I2V 14B model (720p, or 480p for less VRAM).
- **Settings.** Benji uses the LightX2V LoRA with six sampling steps by default, shift 5 for face-focused work, and the DPM++ sampler rather than UniPC. Landmark visualisation shows tracking of eyes, brows, lips, cheeks and nose.
- **Longer clips.** He adds context options to split generation into 81-frame chunks; an elf character driven for 546 frames took about 7 minutes and produced 34 seconds of video, with some colour shifts between chunks.
- **Use cases.** Benji sees value for content creators: record yourself as the reference and have an AI character mimic you, cutting production costs for online ads.

## Quotes

> "Take live portrait, the good old one. It just crops the bounding box and animates that region. So, it can't really handle head turns like this." — Benji

> "That can seriously cut down production costs for things like online ads like what my company does." — Benji
