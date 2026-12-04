---
title: "Hunyuan Video In ComfyUI With MultiLora For Txt2Vid and V2V"
date: 2025-02-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=uJcQjhfwssM"
youtube: "https://www.youtube.com/watch?v=uJcQjhfwssM"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji shows how a double-blocks multi-LoRA loader and tuned Flow Edit skip/drift steps let Hunyuan Video reskin footage, such as a John Wick 4 scene, into Star Wars style with fewer artifacts."
tags: ["comfyui", "hunyuan-video", "lora", "video-to-video", "video-generation"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-04-hunyuan-video-in-comfyui-with-multilora-for-txt2vid-and-v2v.md"
draft: false
---

## Thesis

Benji argues that combining several LoRAs in Hunyuan Video works much better with the custom HunyuanVideo MultiLora loader, whose double-blocks option reduces the blur and noise artifacts that ComfyUI's default LoRA loader produces. He pairs it with the Flow Edit video-to-video workflow. In his demo, a John Wick 4 gunfight becomes a Star Wars-style laser fight, and the balance between skip steps and drift steps decides how much of the source survives.

## Key points

- **Why a custom loader.** Benji explains that the native loader only sets model and CLIP strength. Mixing LoRAs can leave unsampled noise, "big pixel dots" and styles that do not appear. The double-blocks option targets the diffusion transformer blocks and fixes this.
- **Two LoRAs at most.** From his experience, Benji recommends no more than two LoRAs per generation, for example a style LoRA plus a character-face LoRA.
- **Skip vs drift steps.** In Flow Edit, skip steps keep the source and drift steps restyle it, and the two must add up to the scheduler total (he uses 40). A 20/20 split gives roughly 50% similarity to the source. Very low skip steps (3 of 40) lose the motion and camera path. Benji settles on about 15 skip and 25 drift steps.
- **Longer clips locally.** With TeaCache, lower resolution and tiled VAE encoding at a smaller tile size, Benji says he can generate around 200 frames. Runs took between about 1 minute and 2 minutes 24 seconds.
- **Text-to-video shows LoRAs best.** Because video-to-video is driven mostly by the source footage, Benji uses text-to-video to show LoRA effects clearly, for example an anime-style LoRA combined with a face LoRA.
- **Limits.** There is no ControlNet or pose conditioning yet, so dance motion is imperfect. Official image-to-video weights were not yet released, so his image-guided workaround only approximates the input composition. FP8 and GGUF quantized weights help consumer PCs.

## Quotes

> "I personally recommend using up to two Laura models per each video generated" — Benji

> "placing the Laura at the front using double blocks remember to do that it will help eliminate artifacts and blurriness caused by mixing different multiple Laura models" — Benji
