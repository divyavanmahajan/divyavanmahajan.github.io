---
title: "ComfyUI Wan 2.1 Skip Layer Guidance - Fix Bad AI Video Morphing Broken Parts No Problem!"
date: 2025-03-20
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=xY56o8wxQu0"
youtube: "https://www.youtube.com/watch?v=xY56o8wxQu0"
duration_min: 25
hosts: ["Benji"]
guests: []
description: "Benji uses Wan 2.1 video-to-video with Skip Layer Guidance, with or without a Tile LoRA, to repair morphing faces and broken details in existing AI-generated clips."
tags: ["wan-2-1", "skip-layer-guidance", "comfyui", "video-enhancement", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-20-comfyui-wan-2-1-skip-layer-guidance-fix-bad-ai-video-morphing-broken-p.md"
draft: false
---

## Thesis

Benji argues that a flawed AI video with good motion does not need to be regenerated. A Wan 2.1 video-to-video pass in ComfyUI with Skip Layer Guidance can repair morphing faces and broken parts in clips from LTX, Hunyuan or Wan itself. The choice between sampling with or without a Tile LoRA depends on how broken the source is.

## Key points

- **What Skip Layer Guidance does.** Benji describes it as a training-free sampling guidance method that skips selected diffusion layers. He finds blocks 9 and 10 the most stable, with an end percentage of 0.6 to 0.8 as the sweet spot.
- **Without Tile LoRA: more freedom.** For badly broken sources, Benji skips the Tile LoRA and uses denoise to control change. At 0.6 the face improves but new elements appear (a fork, a diamond ring); at 0.4 the output stays close to the source. A 49-frame run at 40 steps and CFG 6 took 1 minute 44 seconds.
- **With Tile LoRA: keep shape, add detail.** A community control LoRA (tile, versions 0.2 and 1.0 on Hugging Face) is fed blurred source frames through InstructPix2Pix conditioning, acting like a tile ControlNet. Denoise stays at 1.0; Benji suggests 30-40 steps and CFG 4-5. The result is more coherent but higher in contrast.
- **When Tile LoRA fails.** Because it preserves form, Benji warns it only adds detail to an already broken face. For a heavily morphed LTX clip of a waving woman he switched to the no-tile method at a higher denoise, which restored a recognisable face and some finger shapes.
- **Remaining limits.** The repaired face no longer matches the original character, so Benji suggests a face swap afterwards, and an upscaler for rough backgrounds.

## Quotes

> "rather than spending time generating new video we're using existing ones like this" — Benji

> "if you have broken shapes and you want the AI to keep the same form of that that means your generated result will still look broken" — Benji
