---
title: "ComfyUI Wan 2.1 Vace Video2Video With Long Video Length Generation - Tutorial"
date: 2025-07-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=4Y3s1_4FnwE"
youtube: "https://www.youtube.com/watch?v=4Y3s1_4FnwE"
duration_min: 22
hosts: ["Benji"]
guests: []
description: "Benji extends Wan 2.1 VACE video-to-video past one sampler's limit by splitting a control video into 129-frame chunks, passing overlap frames between samplers and trimming them before stitching."
tags: ["wan-vace", "comfyui", "video-to-video", "long-video", "controlnet"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-04-comfyui-wan-2-1-vace-video2video-with-long-video-length-generation-tut.md"
draft: false
---

## Thesis

Benji shows how to generate long video-to-video clips with Wan 2.1 VACE in ComfyUI by dividing a source motion video into chunks, sampling each chunk separately and carrying the last few frames of one part into the start of the next. He argues that VACE's start and end frame conditioning is what makes the joins smooth, and presents the three-part workflow as a template to extend, not a finished tool.

## Key points

- **Use cases.** Benji demonstrates dance clips at 480p and 720p, three characters dancing at once in 19- and 31-second clips, and a multi-character fight scene from a film, which he says is for testing only and not for publishing.
- **Chunking.** A 501-frame source cannot be generated in one sampler, so the workflow splits it. Benji found 129 frames per chunk worked best for Wan 2.1; around 200 broke the overlap calculations. Each sampler produces about 5 seconds.
- **Overlap frames.** The last four to eight frames (he prefers six) of each part are fed as start frames to the next part and prepended to its DWPose or Depth Anything V2 control video, so the next sampler continues the motion.
- **Trimming and stitching.** Before joining, the overlap frames are cut from each later part; otherwise motions repeat at the seams. The trimmed parts and audio are then batched into one video. In his test, Benji saw no flicker at the 5-6 and 10-11 second joins.
- **Native nodes for low VRAM.** He uses native ComfyUI nodes, not the Wan Video Wrapper, so he can load GGUF quantisations of the FusionX VACE model through the MultiGPU loader, which borrows system RAM (16 GB in his example) as VRAM.
- **Reference image.** A Flux Kontext group restyles the first frame of the source video, or users can load their own image instead.

## Quotes

> "So the best values I have tested is 129 for one 2.1." — Benji

> "if you keep that first chunk size of overlap frames, you will have repeat motions in between those videos." — Benji
