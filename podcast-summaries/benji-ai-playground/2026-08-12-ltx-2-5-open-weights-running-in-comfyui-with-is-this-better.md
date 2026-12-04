---
title: "LTX-2.5 Open Weights Running In ComfyUI With - Is this Better?"
date: 2026-08-12
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=XAhuGRCI2tM"
youtube: "https://www.youtube.com/watch?v=XAhuGRCI2tM"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji runs the LTX-2.5 open weights locally in ComfyUI and finds them strong for multi-shot dialogue and close-up talking scenes, but still weak on fast action."
tags: ["ltx-video", "comfyui", "video-generation", "open-weights", "multi-shot"]
source_transcript: "benji-ai-playground/episodes/2026/08/2026-08-12-ltx-2-5-open-weights-running-in-comfyui-with-is-this-better.md"
draft: false
---

## Thesis

Benji takes a first look at LTX-2.5, the new open-weights video model from LTX (Lightricks), and runs it locally in ComfyUI. He concludes that the release is a real step up from LTX 2.3 for conversational, multi-shot scenes and upscaling. In his view, high-action scenes and camera motion still need work. The LTX team supported the video, which he discloses on camera.

## Key points

- **Diffusion Fidelity Rendering.** Benji explains that LTX 2.3 used a fixed compression rate on every frame. LTX-2.5 allocates compute dynamically, so faces, textures and motion get more power and simpler regions get less.
- **Specs and new features.** He describes a 22-billion-parameter model with native 4K output that needs a minimum of 16 GB of VRAM with the default weights. It adds native multi-shot generation, so cuts and camera angles stay consistent within one generation without LoRAs, and a custom Gemma 4 12B text encoder. He says it can produce a video in under a minute on an average GPU.
- **Choosing weights.** The Hugging Face repo offers BF16, a new int8 variant that Benji says runs fast in ComfyUI, and NVFP4. Three files are distilled and need only a few sampling steps. He recommends the ComfyUI-LTXVideo custom nodes, which IC-LoRA needs, and the official example workflows.
- **Workflow structure.** The example workflow has four stages: pre-processing, a first distilled sampling pass, a pass through the new 2.5 latent spatial upscaler, and VAE decoding. A 720p first pass with the 2x upscaler gives 1080p output. Benji turns off the built-in prompt enhancer because his own agent prompt skill writes his prompts, including the screenplay-style multi-shot format.
- **Test results.** He tests text-to-video courtroom and drama dialogue scenes and image-to-video with a Krea 2 start frame. He rates LTX-2.5 as good for close-up talking characters and says the upscaling is solid. Smoother character and camera motion in action scenes is where he thinks it still falls short.

## Quotes

> "LTX 2.5 was built from the ground up for local AI running with ComfyUI." — Benji

> "For high action scenes, I think LTX still needs to work on that." — Benji
