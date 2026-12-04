---
title: "LTX Video 0.9.5 In ComfyUI - Keyframes Conditioning Run In Consumer PC"
date: 2025-03-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=-QG_N_Gi5Tk"
youtube: "https://www.youtube.com/watch?v=-QG_N_Gi5Tk"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji finds LTX Video 0.9.5 weak for general image-to-video but useful for keyframe conditioning, where small localised motions between two guide images animate well and fast."
tags: ["ltx-video", "keyframe-conditioning", "comfyui", "local-ai", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-19-ltx-video-0-9-5-in-comfyui-keyframes-conditioning-run-in-consumer-pc.md"
draft: false
---

## Thesis

Benji tests the LTX Video 0.9.5 update in ComfyUI and concludes it is not his choice for general image-to-video, where Wan 2.1 is clearly better. Its new keyframe conditioning is where he sees value: when most of a scene stays still and only a small part changes, the small model produces clean animation on a consumer PC in seconds.

## Key points

- **Quality gap.** Comparing the same image animated in LTX and Wan 2.1, Benji says the Wan result is on another level. Adding STG and enhancement did not noticeably improve LTX's quality or motion.
- **How keyframe conditioning works.** The LTX Add Guide node inserts an image at a chosen frame index, for example image one at frame 0 and image two at frame 50, so the model interpolates between them.
- **Small motions only.** Benji shows a beetle flapping its wings and a man whose hair grows, both of which work well. A beetle climbing from a mushroom up a tree, a large motion, came out blurry and inconsistent.
- **One-image workflow.** Benji builds the second keyframe from the first using the mask editor and Flux inpainting, optionally with Redux style transfer for effects such as a bomb hairstyle that text prompts alone did not produce. He used 97 frames and also tried three keyframes, noting frame-index timing must be tuned per video.
- **Speed as the selling point.** Benji estimates general LTX image-to-video may need about 10 attempts against one or two for Wan 2.1, but says LTX generates in 10 or 15 seconds.

## Quotes

> "I don't think LTX will be my go-to for general image to video use." — Benji

> "When the position stays still, it does a pretty good job, but not for big motions like this." — Benji
