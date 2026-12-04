---
title: "AI Video Generation Upgrade In ComfyUI - Unlimited Length Workflow Using Logical Conditions"
date: 2025-07-08
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=BR1Lgnh--ok"
youtube: "https://www.youtube.com/watch?v=BR1Lgnh--ok"
duration_min: 24
hosts: ["Benji"]
guests: []
description: "Benji replaces his fixed six-part Wan 2.1 long-video workflow with a ComfyUI for-loop that generates chunk after chunk until any target length is reached."
tags: ["comfyui", "wan-2-1", "long-video", "workflow-logic", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-08-ai-video-generation-upgrade-in-comfyui-unlimited-length-workflow-using.md"
draft: false
---

## Thesis

Benji argues that ComfyUI workflows should use programming logic such as loops and if conditions instead of hard-coded copies of sampler groups. He rebuilds his Wan 2.1 long-length video workflow around a for-loop, so a video of any length is generated chunk by chunk in a much slimmer graph.

## Key points

- **The old limit.** Benji's previous workflow, and a more complex community version by JSN full of if-statements, both had six fixed sampler parts. A one-minute video was therefore out of reach.
- **The loop fix.** Prompted by a question from Usako USA, Benji used the For Loop Start/End nodes from the ComfyUI Easy Use pack. Each pass takes the overlap frames from the previous chunk, generates the next section and stitches it onto a running image list.
- **Image-to-video.** The user sets total seconds, much like FramePack, and the workflow works out the loop count. A 15-second target looped four times. Benji says this mode is faster because there is no ControlNet to carry, at about a minute per section on his machine.
- **Video-to-video.** With Wan 2.1 VACE and DWPose, the loop count comes from the source video's frame count. A K-pop dance clip of about 500 frames needed six loops at 54 seconds per 81-frame chunk, using GGUF models and multi-GPU nodes that add 8 GB of system RAM to his 96 GB of VRAM.
- **Colour drift and upscaling.** Benji says a colour-match step before trimming the overlap frames removes the saturation shifts between sections. For upscaling he offers JSN's suggested tensor upscaler (faster, but needs an Nvidia tensor install) or a simpler upscale-with-model group.
- **Beyond video.** He suggests the same loop could batch 1,000 Flux images, feeding prompts or files from a folder on each pass.

## Quotes

> "this is really useful not only for videos, long length videos, but you can handle like a batch of image generations." — Benji

> "Trim it down less garbage bulky junk at the bottom of the workflow." — Benji
