---
title: "Wan 2.1 VACE Video Inpaint Editing - Restyle Anything In A Video By Reference"
date: 2025-04-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=3tu-sTY0k6M"
youtube: "https://www.youtube.com/watch?v=3tu-sTY0k6M"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji shows video inpainting with Wan 2.1 VACE in ComfyUI: SAM 2 masks a character, a reference image restyles it, and outfits transfer well while fine details and props get lost."
tags: ["wan-vace", "video-inpainting", "comfyui", "sam2", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/04/2025-04-07-wan-2-1-vace-video-inpaint-editing-restyle-anything-in-a-video-by-refe.md"
draft: false
---

## Thesis

In part two of his VACE series, Benji builds a ComfyUI workflow, based on the Wan Video Wrapper, that replaces a masked character in existing footage with a character from a reference image. He deliberately tests fast-motion action scenes. His conclusion is that outfits and overall style transfer well, but fine details and accessories often do not.

## Key points

- **Fast motion is the hard case.** Benji says quickly moving characters and blurry frames make masking difficult. He tests a clip where he replaces soldiers with a ninja, then with a green-armoured futuristic warrior he generated in Flux.
- **Simple prompts plus a VLM.** He uses Ollama with Llama 3.2 Vision to describe the reference image and notes that VACE's own prompts are usually one or two sentences. He keeps to one masked region, because multiple references and regions use far more VRAM than most consumer PCs have.
- **SAM 2 point masking.** Green dots on the first frame track the subject through the clip, and red dots mark areas to exclude. About three dots per character are usually enough. He expands the mask by about 30 pixels and keeps the blur radius at 1.
- **Two samplers.** The first sampler does the inpainting from the reference. An optional second pass with a tile LoRA sharpens the frames and boosts colour. Benji skips the refinement pass for real footage that already looks good.
- **Limits.** Benji says inpainting has no ControlNet to guide motion and relies only on the source footage and mask. Detailed clothing, such as the sleeves of a traditional Chinese outfit, does not carry over exactly, and in his horse-riding demo the elf's sword never appears.

## Quotes

> "That's one downside of in painting. It lacks a control net to guide character movements. It relies solely on the source footage and mask regions." — Benji

> "I tried an iconic character costume, Superman, but the face looks like John Cena. Still, we replicated the costume." — Benji
