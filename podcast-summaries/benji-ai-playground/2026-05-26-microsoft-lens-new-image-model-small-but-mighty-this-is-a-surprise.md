---
title: "Microsoft Lens New Image Model — Small But Mighty! This Is A Surprise!"
date: 2026-05-26
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=h-WzGGoWU5E"
youtube: "https://www.youtube.com/watch?v=h-WzGGoWU5E"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji finds Microsoft's 3.8-billion-parameter open-source Lens model competitive with larger image models, crediting its GPT-4.1-captioned training data, though Z-Image Turbo wins on anime and cultural detail."
tags: ["image-generation", "open-source-models", "comfyui", "microsoft", "model-comparison"]
source_transcript: "benji-ai-playground/episodes/2026/05/2026-05-26-microsoft-lens-new-image-model-small-but-mighty-this-is-a-surprise.md"
draft: false
---

## Thesis

Benji tests Microsoft Lens, a 3.8-billion-parameter MIT-licensed text-to-image model, and argues it produces images that look like they came from much larger models. He credits this to Microsoft retraining on 800 million images captioned with GPT-4.1. In a head-to-head with Z-Image Turbo, Lens wins on texture, contrast and camera angles, but loses on anime and culturally specific details.

## Key points

- **Architecture.** Benji says Lens uses a 48-block diffusion transformer on the Flux-2 latent space and VAE, with OpenAI's GPT-OSS 20B as text encoder, quantised to MXFP4. Resolutions go up to 1,440 by 1,440.
- **Variants and settings.** ComfyUI offers Lens and Lens Turbo in BF16 and MXFP8; the MXFP8 files are about 5-6 GB, roughly SDXL size. Benji used Lens Turbo BF16 at eight steps and CFG 1, saying four steps is the minimum but gives weak results.
- **Speed and texture.** He reports about 3 seconds per 1080p image and calls the texture aesthetics better than Flux-2 in his ninja and bamboo tests. Small models, he says, also make LoRA training fast.
- **Weak spots.** Muay Thai scenes showed overly shiny sweat, odd background hands and awkward anatomy. Benji attributes this to missing domain-specific training and suggests LoRAs. Calm animal scenes such as a tiger and polar bears came out well.
- **Against Z-Image Turbo.** With shared seed, steps and size, Benji preferred Lens for skin texture, the dragon's face, volcanic rock detail, contrast, hair highlights and dress embroidery. He preferred Z-Image Turbo for an anime swordsman and an elderly monk, where Lens drew a ball chain instead of mala beads.
- **Use for video.** Benji argues Lens's higher contrast and depth make better source images for video models such as LTX-2 than Z-Image Turbo's flatter output.

## Quotes

> "When your data set is captioned by something like GPT-4.1 instead of open-source captioners, you can tell. The model understands prompts better." — Benji

> "For anime styles, Z just nails it better." — Benji
