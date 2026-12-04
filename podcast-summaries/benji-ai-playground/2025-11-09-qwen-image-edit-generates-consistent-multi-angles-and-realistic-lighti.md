---
title: "Qwen Image Edit Generates Consistent Multi-Angles and Realistic Lighting With 1 Prompt!"
date: 2025-11-09
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=VCc2_suVcZ4"
youtube: "https://www.youtube.com/watch?v=VCc2_suVcZ4"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji pairs two Qwen Image Edit LoRAs, multiple angles and light restoration, with short prompts, then feeds the shots into Wan 2.2 first-middle-last-frame video for controllable camera moves."
tags: ["qwen-image-edit", "lora", "comfyui", "camera-control", "relighting", "wan-video"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-09-qwen-image-edit-generates-consistent-multi-angles-and-realistic-lighti.md"
draft: false
---

## Thesis

Benji argues that two lightweight LoRAs from dx8152 for Qwen Image Edit 2509, one for multiple camera angles and one for light restoration, give consistent new viewpoints of a scene from very short prompts. Used together and then passed to Wan 2.2 with a first, middle and last frame, they make camera movement in AI video far more controllable than text prompts alone.

## Key points

- **Short prompts work.** Benji shows prompts such as "move the camera forward" or "turn the camera to a wide-angle lens" producing new views of a Santorini scene with the buildings unchanged, which he credits to good prompt adherence.
- **Setup.** The LoRA files on Hugging Face have Chinese file names, so Benji recommends renaming them to match the page titles and keeping them in a Qwen Image Edit subfolder before refreshing ComfyUI.
- **Consistency first.** For a dance-floor scene built from two references, he first regenerates with a consistency LoRA to lock the character and background, then applies angle changes such as a top-down view shifted right.
- **Relight after moving.** Changing the angle left the image dark; the light restoration LoRA, driven by a fixed Chinese prompt, added spotlight light from the DJ stage behind the character. Benji says the two LoRAs work best together: change the angle, then relight.
- **Three-frame video.** The native first-last-frame node takes only two images, so Benji uses the ComfyUI-Wan22FMLF custom node, which adds a middle frame and splits positive conditioning into high and low noise for more dynamic camera paths.
- **Tuning the middle frame.** Ratios of 0.3, 0.4 and 0.5 gave a fast zoom, the smoothest result and slower motion respectively; at 0.5 with 81 frames he saw an abrupt cut to the last image.

## Quotes

> "This remind us in neural network writing a paragraph or essay style is not necessary." — Benji

> "There's no single best medium shot ratio. It depends on what you're going for." — Benji
