---
title: "Ideogram 4.6 In ComfyUI Image Edit Without Drift! Really Say Bye To Photoshop"
date: 2026-12-17
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=_zLYhroV-_Q"
youtube: "https://www.youtube.com/watch?v=_zLYhroV-_Q"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji tests the open-weight Ideogram 4.6 dev model in ComfyUI and finds its image edits change only what is asked while leaving characters and backgrounds intact."
tags: ["image-editing", "comfyui", "open-weight-models", "lora", "diffusion-models"]
source_transcript: "benji-ai-playground/episodes/2026/12/2026-12-17-ideogram-4-6-in-comfyui-image-edit-without-drift-really-say-bye-to-pho.md"
draft: false
---

## Thesis

Benji argues that Ideogram 4.6 dev's main strength is precise local image editing: it changes the requested element and leaves the rest of the picture alone. He tests it on three edits and two community LoRAs. He also lists its limits: heavy files, possible drift, a non-commercial licence, and a benchmark score that does not apply to the local checkpoint.

## Key points

- **Architecture and files.** Benji describes a single-stream transformer with 34 layers, guided by the Qwen 3 VL 8B text encoder and paired with the Flux 2 VAE. He says the int8 quantized weights perform close to BF16 for general use.
- **Native ComfyUI nodes.** The Magic Prompt node uses a LoRA to turn a short natural-language idea into a JSON caption. The Ideogram 4 scheduler runs 12 steps by default, and SnapBack keeps untouched pixels still. The workflows are available in ComfyUI's templates.
- **Caveats.** The 24 GB fit applies only to quantized weights. Edits can still drift, and SnapBack can undo subtle whole-image changes. Magic Prompt is slower and can return broken JSON. The licence is non-commercial, with an exception for small businesses under $1 million.
- **Skin texture test.** Benji edited an old Flux 1 character using the skin texture LoRA at 0.75 strength. The output removed facial shine and added some texture, though he calls the improvement subjective.
- **Shop window edit.** Benji swapped a dress for a wedding dress. He says the model changed only the display and preserved the character, the glass reflections and the character's reflection. He sees this as useful for marketing work that agencies used to charge for.
- **Two-step DMD2 LoRA.** This LoRA is distilled from the 12-step teacher model. In Benji's outfit change it kept the pose and the background of motorcycles. He compares other options unfavourably, saying Sense Nova produced plasticky textures on realistic images.

## Quotes

> "Change one thing and it tries to leave the rest alone." — Benji

> "This model did a really good job of changing only that particular part of the shop window." — Benji
