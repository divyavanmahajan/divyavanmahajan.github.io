---
title: "LTX 2.3 New Camera Control Using IC-LoRA + Krea 2 + Boogu Edit Mix Models Play Time!"
date: 2026-06-28
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Lp9-o3cEVRQ"
youtube: "https://www.youtube.com/watch?v=Lp9-o3cEVRQ"
duration_min: 8
hosts: ["Benji"]
guests: []
description: "Benji uses the IC-LoRA Cameraman V2 for LTX Video 2.3 to copy camera motion from real footage onto keyframes built with Krea 2 and Boogu Image Edit."
tags: ["ai-video", "camera-control", "comfyui", "ltx-video", "video-to-video"]
source_transcript: "benji-ai-playground/episodes/2026/06/2026-06-28-ltx-2-3-new-camera-control-using-ic-lora-krea-2-boogu-edit-mix-models.md"
draft: false
---

## Thesis

Benji demonstrates a video-to-video workflow in ComfyUI. The scene is built as a keyframe first, using Krea 2 for generation and Boogu Image 0.1 Edit for compositing. The camera motion then comes from an existing reference clip through the IC-LoRA Cameraman V2 for LTX Video 2.3 22B. He presents it as a way to get specific camera moves without writing long text prompts.

## Key points

- **Keyframe pipeline.** Krea 2 generates a character (a motorbike rider) and a background (a stormy highway) separately. Boogu Image 0.1 Edit combines them, though Benji says Flux 2 Klein or Qwen Image Edit would also work. A second Krea 2 pass then restores the road and concrete textures that the editing model tends to lose.
- **Only the camera transfers.** The reference is a clip of two dancers. Benji stresses that the LoRA takes how the camera pans and tracks the subjects, not the dancers' movement, and applies that tracking shot to the motorbike.
- **Recommended settings.** Citing the LoRA author, he advises resolutions of at least 960x512 and an image strength of 0.5 to 0.7 in the LTX image-to-video conditioning. That range balances keyframe consistency against the reference motion. He runs a single pass at 720p for 10 seconds.
- **Variety from one keyframe.** Other reference clips give a steady front-of-bike shot, a 9-second tracking shot and a 7-second move to the other side of the bike. Benji says one set of keyframes can produce many different videos.
- **Different subjects work.** In another test, a spaceship over a city follows the pans and the left-right cut of an earlier sports-car clip, although the reference contains no matching object.

## Quotes

> "The camera movement is the key here, not the character pose or movement." — Benji

> "You can even record your own video motions and put something like this together." — Benji
