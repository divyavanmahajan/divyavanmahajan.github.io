---
title: "MatAnyone In ComfyUI - Requires 1 Alpha Mask For Entire Video Matting"
date: 2025-03-12
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=CEUj4gEfC84"
youtube: "https://www.youtube.com/watch?v=CEUj4gEfC84"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji shows that MatAnyone can matte a whole video from one first-frame mask in ComfyUI, and that result quality depends almost entirely on how clean that first mask is."
tags: ["video-matting", "background-removal", "comfyui", "segment-anything", "video-editing"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-12-matanyone-in-comfyui-requires-1-alpha-mask-for-entire-video-matting.md"
draft: false
---

## Thesis

Benji tests MatAnyone, a memory-based video matting framework that takes a segmentation mask of the first frame and tracks that object through the rest of the clip. His conclusion is that MatAnyone itself works well, but the default ComfyUI workflow's background-removal step produces weak first-frame masks. Swapping in Segment Anything for that one frame gives much cleaner results across the video.

## Key points

- **How MatAnyone works.** Benji explains that the project page describes masking the target in the first frame and then tracing its movement, which he says uses less memory than removing backgrounds frame by frame. It can also handle several objects, such as five dancers with hair edges kept intact.
- **Setup.** He installs the ComfyUI_MatAnyone_Kytra custom node with git clone and pip install of requirements.txt, downloads the model file from Hugging Face into the models folder, and loads the sample workflow JSON that ships with the node. If nodes show as missing, he says a browser refresh fixes the cached interface.
- **Workflow tweaks.** Benji says the default resize dimensions are too large for longer clips and drops them to 1024x768, caps loading at 200 frames, and notes the default ISNet anime model suits cartoons, so he prefers the U2Net general-purpose model for other footage.
- **U2Net vs Segment Anything.** On a street clip, U2Net left parts of a camera badly cut out around the character. With Segment Anything prompted for the character, edges stayed sharp and the output had no blur from the first frame.
- **Second test.** On a dancer clip, U2Net left building edges near the arm and shoulder, while Segment Anything removed them; Benji notes the hand still blurs where the subject moves fast, and overall performance converges toward the end.

## Quotes

> "if you nail the background removal for the first frame Matt anyone will do a fantastic job on the rest of the video" — Benji

> "it relies entirely on your first frame mask as input" — Benji
