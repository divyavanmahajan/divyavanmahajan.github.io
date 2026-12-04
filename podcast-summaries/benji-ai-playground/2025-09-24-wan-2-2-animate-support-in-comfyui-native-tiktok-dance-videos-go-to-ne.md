---
title: "Wan 2.2 Animate Support In ComfyUI Native - TikTok Dance Videos Go to Next Level!"
date: 2025-09-24
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=W7-u2tYZiFo"
youtube: "https://www.youtube.com/watch?v=W7-u2tYZiFo"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji runs Wan 2.2 Animate with native ComfyUI nodes and argues the official workflow needs fixes, a single DW Pose pass, a loop and auto-masking, to make long dance videos practical."
tags: ["wan-2-2-animate", "comfyui", "ai-video", "pose-transfer", "character-animation"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-24-wan-2-2-animate-support-in-comfyui-native-tiktok-dance-videos-go-to-ne.md"
draft: false
---

## Thesis

Benji walks through the official native ComfyUI workflow for Wan 2.2 Animate, which swaps a reference character into a source video or transfers its pose, without the Wan video wrapper. His view is that the template works but is inefficient, and that with a few changes the new frame-offset features make long, single-character motion-transfer videos realistic on consumer hardware.

## Key points

- **New native node.** Benji explains that newer ComfyUI versions add a Wan Animate to Video node that takes the reference image, CLIP vision output, face video and pose video; disconnecting the background and character mask inputs gives pure pose transfer instead of a character swap.
- **Long videos by chaining.** The node's video frame offset and "continue motion max frames" settings let batches of about 77 or 81 frames be chained, with the offset acting as a running counter (77, 154, 231) and a trim value removing overlapping frames.
- **Flaws in the template.** Benji criticises the default 4,096-frame setting in the image-from-batch node, recommending an image count node from Video Helper Suite instead, and the point editor, which he says feels like manual rotoscoping.
- **One DW Pose, not two.** He calls DW Pose the main bottleneck (about 10 minutes for a 300-plus-frame test) and replaces the template's separate face and body estimators with one pass, cropping the face region from the pose key points.
- **Loop plus DINO-SAM masking.** His modified workflow uses a for loop rather than copy-pasted node groups (nine sampler runs for a 700-frame clip) and text-prompted segmentation such as "dancer" to mask the subject automatically, producing a 24-second dance video.
- **Verdict.** Benji says the results show some shadow artifacts from the mask but follow the reference motion well, and compares the model to the older Animate Anything and MimicMotion approaches, while saying he personally prefers VACE.

## Quotes

> "Since one 2.2 Animate supports long videos, why limit yourself to 2 to 4 seconds? Use the full capability. Just remember, DW pose is the bottleneck." — Benji

> "I think the Comfy UI team realized that nobody wants just 3-second clips anymore." — Benji
