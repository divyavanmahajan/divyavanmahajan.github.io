---
title: "Wan 2.2 Img2Vid Long Video Gen Using Looping – No More Choppy Long Length Videos!"
date: 2025-09-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=YZTvL8C_xz4"
youtube: "https://www.youtube.com/watch?v=YZTvL8C_xz4"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji shows a looping ComfyUI workflow for Wan 2.2 image-to-video that builds long clips from five-second segments, with per-loop prompts, color matching and frame interpolation."
tags: ["video-generation", "wan-2-2", "comfyui", "long-video", "workflow-design"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-03-wan-2-2-img2vid-long-video-gen-using-looping-no-more-choppy-long-lengt.md"
draft: false
---

## Thesis

Benji argues that long Wan 2.2 image-to-video clips should come from a loop, not from hard-coded chains of sampler groups. He calls those chains "spaghetti" that do not scale. In his workflow, one image and a list of prompts drive repeated five-second segments that are stitched together. He says the result has no choppy transitions and is simpler than his earlier Wan 2.1 VACE approach.

## Key points

- **Frame math.** Benji sets the total frames (726 at 25 fps, about 29 seconds) and the frames per sampler (121 or 129). He prefers 25 or 30 fps to Wan's 16 fps because motion looks smoother, and he warns that long videos use a lot of VRAM and system RAM.
- **Three-sampler method.** He uses a high-noise pass, a high-noise pass with the LightX2V LoRA, and a low-noise refinement pass. He runs the FP16 model and suggests FP8 or GGUF quantized models for low-VRAM machines.
- **Loop logic.** He uses loop begin/end nodes and changed the loop count from round to ceil so the last partial segment is not dropped. The native node works better for looping than the wrapper, in his view.
- **Travel prompts and color match.** Each line in a text box becomes the prompt for one loop, so the number of prompts must match the number of loops. The last frame of the first segment is used as a color reference to stop color drift from LightX2V.
- **Stitching and interpolation.** Each segment starts from the previous segment's last frame, and the duplicate frame is removed. Frame interpolation then doubles 25 fps to 50, or 30 to 60.
- **Speed.** Benji reports about 35 and 37 seconds for the two high-noise stages of a five-second clip, and under a minute overall.

## Quotes

> "For looping mechanism, you can just apply a loop and control how many times you generate based on the video length you need." — Benji

> "I've tested this multiple times. No choppiness between 5-second segments." — Benji
