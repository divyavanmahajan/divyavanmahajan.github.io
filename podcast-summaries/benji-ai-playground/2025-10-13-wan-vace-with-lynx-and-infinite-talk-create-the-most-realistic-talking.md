---
title: "Wan Vace With Lynx And Infinite Talk - Create the Most Realistic Talking Avatar Video Ever!"
date: 2025-10-13
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=wQ6zf9wxo7Q"
youtube: "https://www.youtube.com/watch?v=wQ6zf9wxo7Q"
duration_min: 8
hosts: ["Benji"]
guests: []
description: "Benji combines Wan 2.1 VACE, ByteDance Lynx and InfiniteTalk in one ComfyUI sampling pass to do flicker-free video face swaps with consistent identity and natural lip sync."
tags: ["wan-vace", "lynx", "infinitetalk", "face-swap", "lip-sync", "comfyui"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-13-wan-vace-with-lynx-and-infinite-talk-create-the-most-realistic-talking.md"
draft: false
---

## Thesis

Benji argues that stacking three Wan 2.1-based models in a single ComfyUI workflow solves problems that older face-swap tools could not: Wan VACE handles the masked face swap, ByteDance Lynx holds the face identity steady, and InfiniteTalk adds lip sync in the same sampling pass. He sees the result as a practical route to talking-avatar video for ads and AI storytelling.

## Key points

- **Two VACE inputs.** Benji's workflow uses one VACE input for ControlNet-style video-to-video or style reference, and a second with a mask that marks the face and hair region to replace, created with Segment Anything.
- **No flicker on occlusion.** On stock footage of someone flicking a phone, fingers pass over the face, yet Benji says transitions stay smooth. He contrasts this with ReActor and other frame-by-frame swaps, which flicker and crop-and-paste without matching style or lighting, and with VACE alone, which often fails to keep the face consistent.
- **Lynx face ID.** Lynx prepares the face embedding that feeds the sampler; Benji recommends a close-up or medium portrait as the identity image. His demo used 10 steps and 81 frames.
- **Long-video trade-offs.** Context windows let you go past 81 frames, but Benji saw the face drift by the end of an 8-second test. Rendering about 200 frames in one batch avoids that but needs a lot of RAM and VRAM.
- **Lip sync in the same pass.** Adding InfiniteTalk lets the swapped character speak from a reference audio track. In a perfume-bottle ad demo of about 200 frames with DWPose face detection, Benji notes the mouth stops moving while she smells the bottle, which he finds natural.
- **Use cases.** Benji points to UGC video ads on Facebook and Instagram, and to AI stories where characters need to talk rather than sit silent.

## Quotes

> "So, instead of hitting two bird with one stone, you're hitting three birds with one stone with this combination." — Benji

> "Face identity has improved a ton by combining one 2.1 vase with the link's video model." — Benji
