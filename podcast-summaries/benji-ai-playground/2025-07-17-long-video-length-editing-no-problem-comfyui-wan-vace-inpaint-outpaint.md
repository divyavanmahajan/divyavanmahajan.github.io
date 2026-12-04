---
title: "Long Video Length Editing No Problem! ComfyUI Wan Vace Inpaint Outpaint"
date: 2025-07-17
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=64gMlqxbgTk"
youtube: "https://www.youtube.com/watch?v=64gMlqxbgTk"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji shows a ComfyUI Wan 2.1 VACE workflow that uses looping logic to outpaint or inpaint long videos chunk by chunk, adding DWPose conditioning for complex motion."
tags: ["ai-video", "comfyui", "wan-vace", "outpainting", "inpainting", "video-editing"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-17-long-video-length-editing-no-problem-comfyui-wan-vace-inpaint-outpaint.md"
draft: false
---

## Thesis

Benji argues that Wan 2.1 VACE is flexible enough to serve as a video editor, not just a generator. Using mask editing, he outpaints portrait clips into widescreen and inpaints characters with new costumes. A looping workflow processes the video in chunks, so long clips of 300 frames or more fit in local memory.

## Key points

- **Outpainting examples.** Benji widens a portrait clip into landscape, plus Kling AI clips such as an F1 car and parachuting cats. He says the result inherits the source clip's colour and quality. He also restyles a dancer and a beach model into futuristic or cyberpunk looks.
- **Pad, don't oversize.** He resizes 309 frames with pad settings so white side regions become the area to fill. He advises staying at Wan 2.1's native 720p to save memory, then upscaling afterwards.
- **Automatic prompting and model choice.** Ollama with Qwen 2.5 VL captions the input image and feeds the positive prompt. Benji says blurry or mismatched results from his earlier long-length workflows usually came from loading the wrong model type; here he uses the FusionX 14B text-to-video VACE model in FP16.
- **Looping logic.** The first sampler handles 81 frames, then loops continue with 10 overlap frames for context. Benji says some stitching and morphing issues remain, but smoother clips work well.
- **Inpainting with Segment Anything.** He masks a person across a 217-frame video and applies a Wonder Woman reference image. He recommends testing only the first sampler on a few seconds before running the full loop.
- **DWPose for complex motion.** For crossed arms or fast punches, Benji adds a second VACE conditioning with DWPose, possibly at a lower strength such as 0.7. Without it, he says, hands can vanish or break apart.

## Quotes

> "If you try to process 300 or 500 frames in one batch, you'll likely run out of memory." — Benji

> "Overall, mask editing is pretty fun. I'd say it's the most enjoyable part of using the Juan 2.1 vase." — Benji
