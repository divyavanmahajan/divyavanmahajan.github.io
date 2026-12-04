---
title: "AI Video Extend Without Looping - RIFLExRope With Hunyuan Video And Wan 2.1"
date: 2025-03-05
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=CTR2n2Noebg"
youtube: "https://www.youtube.com/watch?v=CTR2n2Noebg"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows how the RIFLEx method, applied via a ComfyUI node, lets Hunyuan Video and Wan 2.1 generate clips beyond five seconds without looping back to earlier motion."
tags: ["riflex", "hunyuan-video", "wan-2-1", "comfyui", "video-length"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-05-ai-video-extend-without-looping-riflexrope-with-hunyuan-video-and-wan.md"
draft: false
---

## Thesis

Benji demonstrates RIFLEx ("A Free Lunch for Length Extrapolation in Video Diffusion Transformers"), a research method that stops video models trained on five-second clips from repeating their opening motion when asked for longer output. Using the Apply RIFLEx RoPE node in ComfyUI, he shows side-by-side tests where extended Hunyuan Video and Wan 2.1 clips keep producing new motion instead of looping.

## Key points

- **The method.** Benji explains that the paper's fix comes down to one line of code, runs on a single GPU, and already supports Hunyuan Video, Wan 2.1 and CogVideoX. The paper's examples stretch five-second clips to 8 and 11 seconds.
- **ComfyUI setup.** After updating the custom node pack, searching "rifle" brings up Apply RIFLEx RoPE nodes for Hunyuan Video and Wan 2.1, which connect to the native ComfyUI model nodes. At recording time Hunyuan Video was still text-to-video only.
- **Why loops happen.** Benji says Hunyuan Video normally uses 129 frames for five seconds. Set 180 or 200 frames without RIFLEx and the clip loops back to its first motions or shows odd artefacts after the five-second mark.
- **Side-by-side results.** With the same prompt and seed at about 200 frames, the RIFLEx version of a product-demo streamer moves on to new actions, holding up the item again and turning her head, while the plain version repeats its opening.
- **Wan 2.1 too.** A live-streamer-with-coffee prompt in Wan 2.1 behaved the same way; Benji skipped frame interpolation to avoid changing clip length. He says he prefers the Hunyuan Video results, where the difference is more visible.

## Quotes

> "after the 129 frames the video will loop back to the same motions sometimes it will be quite disappointing if you're looking forward to having a longer video length" — Benji

> "so far I like the way hanyuan video work more obviously seeing the difference in Hanan video" — Benji
