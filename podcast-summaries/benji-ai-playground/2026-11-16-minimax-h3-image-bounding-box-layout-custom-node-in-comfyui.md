---
title: "MiniMax H3 Image Bounding Box Layout Custom Node in ComfyUI"
date: 2026-11-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Y1m6R8shJcw"
youtube: "https://www.youtube.com/watch?v=Y1m6R8shJcw"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji's custom ComfyUI nodes turn drawn bounding boxes into layout prompts for MiniMax H3 Image, giving more control over multi-subject scenes and video start frames, though results are still experimental."
tags: ["image-generation", "comfyui", "bounding-boxes", "prompt-engineering", "image-editing"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-16-minimax-h3-image-bounding-box-layout-custom-node-in-comfyui.md"
draft: false
---

## Thesis

Benji argues that MiniMax H3 Image inherited enough reference-based editing ability from its video sibling to accept bounding-box layout control, much as video models accept ControlNet-style boxes. He built two ComfyUI nodes that turn drawn boxes into a layout prompt, and he presents the approach as experimental: some scenes work, others need manual box adjustment or perhaps a LoRA.

## Key points

- **Two nodes.** The H3 Bounding Box Canvas lets users draw as many boxes as they want; Benji says it works on both the 1.0 and 2.0 ComfyUI node systems. Box colours exist only for the human; the model reads coordinates and descriptions.
- **Layout prompt builder.** Each box gets a short label such as picture one, subject one, plus a description. The builder collects the coordinates on a 0-1000 grid and passes them, with an optional extra brief on lighting or mood, through a local 9B language model, following ComfyUI's use of Qwen 3.5 9B.
- **Coordinate mode.** Options are relational, coords only, or both. Benji always uses both, saying coordinates alone produce stiff, centred, robot-like placements while relational language blends characters into the background.
- **Reference slots.** By default reference one is the bounding-box image, reference two the background, and the remaining slots hold character sheets. His demo puts two characters in a hotel hallway; he resizes boxes after the first result made them too large, and places subjects off centre for a more dynamic start frame for video.
- **Breaking the official rules.** Benji says the official MiniMax H3 prompt-writing skills only cover text-to-image and general editing, so his system prompt deliberately departs from them; the logic and template are on GitHub.

## Quotes

> "The model never looks at the box color. It only reads the X and Y axis data attached to each box and what that box represents." — Benji

> "I'm deliberately not following the exact rules, trying to think out of the box and push the limits to see what this model can actually do." — Benji
