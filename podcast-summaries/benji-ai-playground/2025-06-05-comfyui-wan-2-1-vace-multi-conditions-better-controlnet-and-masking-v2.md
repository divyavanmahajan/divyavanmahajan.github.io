---
title: "ComfyUI Wan 2.1 VACE Multi-Conditions - Better ControlNet And Masking V2V"
date: 2025-06-05
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=wo1Kh5qsUc8"
youtube: "https://www.youtube.com/watch?v=wo1Kh5qsUc8"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji chains several Wan 2.1 VACE encodes (Depth Anything, DWPose and a mask) to capture complex motion like 360-degree turns and restyle only the character, and argues VACE beats Fun Control."
tags: ["wan-vace", "comfyui", "controlnet", "video-to-video", "masking", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-05-comfyui-wan-2-1-vace-multi-conditions-better-controlnet-and-masking-v2.md"
draft: false
---

## Thesis

Benji shows that a single ControlNet condition in Wan 2.1 VACE is not enough for complex motion such as a character spinning 360 degrees mid-run. By chaining several VACE encodes in Kijai's Wan Video Wrapper (depth, pose and a mask), he captures the full motion and restyles only the character, and he argues VACE is a better fit for this than Wan 2.1 Fun Control.

## Key points

- **The single-condition problem.** Benji restyles a running "hacker in a science lab" clip into a futuristic robot. With only Depth Anything V2 as the control, the generated robot stalls mid-clip during the 360-degree turn instead of completing it.
- **Chaining VACE encodes.** He feeds the first VACE embed into a second VACE encode driven by DWPose (OpenPose also works), and only the last output goes to the sampler. Benji says the result is a smooth, completed turn, and likens the pipeline to stacking ControlNets in AnimateDiff.
- **Adding a mask condition.** A third encode with a segmentation mask restricts the restyle to the character, so the hallway background stays as in the source. Benji notes that input frames, reference image and input mask can combine into about nine kinds of conditions; strength and start/end percentages work like ControlNet in Stable Diffusion.
- **Longer clips.** For the full 10-second source, he extends generation batch by batch using frame load cap and skip-first-frames.
- **VACE vs Fun Control.** Fun Control can only blend two preprocessors into one image, has no native masking, and in Benji's tests struggles with fast action, fights or crossed limbs. He reserves it for simple motions.
- **Native nodes.** Benji had not seen multi-condition chaining in ComfyUI's native VACE nodes and treats the wrapper as the most convenient option for now.

## Quotes

> "if you have simple motions where you have a character just walking in one direction, it's fine to use just one depth anything or one open pose pre-processor." — Benji

> "These three combinations can make up of like nine kinds of conditions in here already that we can play around with." — Benji
