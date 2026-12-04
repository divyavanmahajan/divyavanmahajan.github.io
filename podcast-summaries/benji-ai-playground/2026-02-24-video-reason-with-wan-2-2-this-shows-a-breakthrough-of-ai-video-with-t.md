---
title: "Video-Reason With Wan 2.2 - This Shows A Breakthrough Of AI Video With Thinking"
date: 2026-02-24
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=kFgU0tgYUl8"
youtube: "https://www.youtube.com/watch?v=kFgU0tgYUl8"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji runs the Video-Reason (VBVR) LoRA on Wan 2.2 in ComfyUI and argues that step-by-step reasoning between first and last frames is the baseline video models need for physical realism."
tags: ["video-reasoning", "wan-2-2", "comfyui", "lora", "video-generation"]
source_transcript: "benji-ai-playground/episodes/2026/02/2026-02-24-video-reason-with-wan-2-2-this-shows-a-breakthrough-of-ai-video-with-t.md"
draft: false
---

## Thesis

Benji presents Video-Reason, a multi-university research project and dataset that aims to give video models reasoning across perception, abstraction, spatiality, transformations and general knowledge. After testing its Wan 2.2 LoRA locally, he argues that video models without reasoning will not reach physical realism, and that this is the baseline improvement the field needs.

## Key points

- **Logic, not cinema.** Benji says the project's prompts read like precise instructions rather than scene descriptions. In a sliding-puzzle demo, the model is given only the first frame (the question) and the last (the answer) and moves tiles in a deliberate order rather than at random.
- **Setup.** Benji loads the VBVR LoRA from Kijai's WanVideo ComfyUI repo on the high-noise path of Wan 2.2 image-to-video, with LightX2V at four steps. His first attempt failed because he used a plain image-to-video node; the first-last-frame node is required.
- **Box reordering.** Image quality was weak at low steps with FP8, Benji says, but a purple box that started to move and then returned to its correct position looked to him like the reasoning at work.
- **Physics and mazes.** A ball bounced exactly twice under elastic-collision rules, and a green marker moved through a maze without clipping walls. Benji cites benchmark data of about 68% improvement on reasoning tasks, which he calls optimistic, and suggests LTX Video should adopt the approach.
- **Shape fitting.** Without the LoRA, blocks moved illogically and duplicated. With it, the correct piece moved into place as a single unit. Benji reports overall scores of up to 0.6 across the five domains.

## Quotes

> "It wasn't just animating, it was solving a problem, and that's the breakthrough" — Benji

> "Without reasoning, AI video models will never achieve true physical realism. This is the baseline improvement we've been waiting for." — Benji
