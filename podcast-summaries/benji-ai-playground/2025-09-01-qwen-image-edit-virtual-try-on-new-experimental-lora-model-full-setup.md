---
title: "Qwen Image Edit Virtual Try-On New Experimental LoRA Model – Full Setup & Testing"
date: 2025-09-01
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=CY9U59mcWqQ"
youtube: "https://www.youtube.com/watch?v=CY9U59mcWqQ"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji tests an experimental try-on LoRA for Qwen Image Edit in ComfyUI and finds it a light, simple start for outfit swaps, but not yet production quality."
tags: ["qwen-image-edit", "virtual-try-on", "lora", "comfyui", "e-commerce"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-01-qwen-image-edit-virtual-try-on-new-experimental-lora-model-full-setup.md"
draft: false
---

## Thesis

Benji tests an alpha try-on LoRA for Qwen Image Edit that dresses an AI character in garments from separate reference images. He finds it simple to set up and roughly 80% accurate for basic clothing on plain, front-facing subjects. He sees small task-specific LoRAs as a good direction, but treats this one as an experiment rather than a production tool.

## Key points

- **Why try-on matters.** Benji says the advertisers he works with keep asking for virtual try-on for ad creatives and product detail pages. He also sees a use in AI video, where a trained character could change outfits between projects, like an actor moving between films.
- **Setup.** The LoRA file comes from the FoxBaze Try_On_Qwen_Edit_Lora_Alpha repo on Hugging Face and goes in the ComfyUI LoRA folder. The example workflows stitch the garment images into one canvas next to the character image. Benji keeps the default resize dimensions, the shift value of 3 and the repo's short text prompts.
- **Male character test.** With a white background and three garments, Benji rates the pants about 70 to 80% accurate to the reference. The trousers came out too slim, the grey shirt lost fabric texture and the hat logo was unclear.
- **Female character and accessories.** Necklaces and sunglasses land in the right place, but fine detail such as the necklace pattern is lost. Benji estimates 80 to 90% coverage for general clothing and says niche products would need extra training.
- **Complex scenes.** A busy background and a handbag on the subject produce an inaccurate hat. Benji thinks the LoRA was trained on plain backgrounds with subjects standing straight and facing the camera, so it cannot match dynamic poses. He suggests trying several seeds.
- **Compared with older workflows.** Benji notes the LoRA is only a few hundred megabytes and replaces the masking, IP-Adapter and Redux chains that Stable Diffusion and Flux try-on used to need.

## Quotes

> "Back in the day, with stable diffusion, or even Flux, you'd need masking, IP adapters, or tools like Redux to combine multiple models just to pull this off." — Benji

> "Right now, I'd treat this Laura more as an experimental research project. For production level quality, it'll need more training and better output refinement." — Benji
