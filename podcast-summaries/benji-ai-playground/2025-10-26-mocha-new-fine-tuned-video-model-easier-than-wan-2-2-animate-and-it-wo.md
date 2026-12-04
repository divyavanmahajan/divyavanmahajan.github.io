---
title: "MoCha New Fine-Tuned Video Model - Easier Than Wan 2.2 Animate And It Works!"
date: 2025-10-26
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=yypmE5VXkro"
youtube: "https://www.youtube.com/watch?v=yypmE5VXkro"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji tests MoCha, a Wan 2.1 fine-tune that swaps a character through a whole video from one masked frame, and finds it simpler than Wan 2.2 Animate."
tags: ["comfyui", "ai-video", "character-replacement", "wan-video", "qwen-image-edit"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-26-mocha-new-fine-tuned-video-model-easier-than-wan-2-2-animate-and-it-wo.md"
draft: false
---

## Thesis

Benji argues that MoCha, a fine-tuned version of the Wan 2.1 text-to-video model, delivers character replacement close to Wan 2.2 Animate with far less setup. It needs no ControlNet poses and no frame-by-frame masking: one masked frame plus reference images is enough. In his tests the main weakness was facial detail, which he fixes by adding a generated face close-up as a second reference.

## Key points

- **One mask, whole video.** Benji explains that MoCha takes a single mask from the first frame of the source video (made here with a segmentation model loader) and tracks the character's motion from there. He uses a fast action scene that he says Wan 2.2 Animate handled badly as a stress test.
- **Lighting and gaze.** Walking through the project's comparison clips, Benji points to relighting when a light bulb moves around the character, eye movement that follows the source, and a dark Spider-Man scene that stays balanced.
- **Setup and size.** The preview model is 28 GB; Benji uses Kijai's FP8 version of about 14 GB in the ComfyUI WanVideoWrapper, which must be updated first. He pairs it with the LightX2V LoRA, six sampling steps, the Wan 2.1 VAE and UMT5 text encoder.
- **Clean references matter.** Without background removal the wall behind the character moved with them, Benji says, so he adds a BEN2 background-removal node before resizing the reference images.
- **Face close-up via Qwen Image Edit.** Reference two should be a face close-up. Benji generates it automatically from the full-body reference with Qwen Image Edit inside the same workflow, and reports clearer faces in the Luffy and anime examples.
- **Cost of a run.** His first clip took about 1 minute 22 seconds and around 20 GB of VRAM with 20 block swaps; the author's note suggests 40 for lower-VRAM systems. Benji stresses this is still a preview release.

## Quotes

> "It just uses a single masked frame from the beginning of your source video." — Benji

> "No ControlNet needed, fewer things to manage, just a cleaner, more straightforward way to do character replacement in video editing." — Benji
