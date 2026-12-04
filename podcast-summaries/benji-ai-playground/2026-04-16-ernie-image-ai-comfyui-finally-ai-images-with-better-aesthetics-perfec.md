---
title: "Ernie Image AI + ComfyUI: Finally, AI Images with Better Aesthetics & Perfect Text Rendering!"
date: 2026-04-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=8yP1uf33NC8"
youtube: "https://www.youtube.com/watch?v=8yP1uf33NC8"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji tests Baidu's open-source Ernie Image in ComfyUI and finds it strong at text rendering, comic layouts and anime, but weaker than Z-Image Turbo for photorealistic skin."
tags: ["image-generation", "comfyui", "open-weights", "text-rendering", "baidu"]
source_transcript: "benji-ai-playground/episodes/2026/04/2026-04-16-ernie-image-ai-comfyui-finally-ai-images-with-better-aesthetics-perfec.md"
draft: false
---

## Thesis

Benji argues that Ernie Image, Baidu's new open-source image model, is a specialist rather than an all-rounder. In his tests it handles multilingual text, comic panels, layouts and anime styles well, but struggles with photorealistic skin, where he still prefers Z-Image Turbo. He sees it as part of a wider shift toward a variety of models suited to different jobs.

## Key points

- **Small model, full stack.** Benji notes the diffusion transformer has only 8 billion parameters. Running it needs four files: the Ernie Image Turbo diffusion model, a Mistral 3 text encoder with 3 billion parameters, a dedicated prompt enhancer, and the Flux 2 VAE. ComfyUI supported it natively from launch.
- **Turbo over base.** The base model runs at 50 sampling steps and Turbo at eight. Benji recommends Turbo for local consumer PCs unless the output needs fine detail, such as a billboard poster. He says published benchmarks put it close to Z-Image.
- **Skin texture problems.** After generating almost 100 images, Benji found that prompting for wrinkles, freckles or detailed skin produces over-textured, "reptilian" skin. He also saw warped table surfaces, and advises leaving skin-texture keywords out.
- **Comics and text.** A K-pop zombie comic prompt produced legible speech bubbles with no gibberish. Text placement across panels was hit and miss between seeds, though. A colour 2x2 grid followed panel-by-panel instructions, and Benji suggests feeding such images into video models like Seedance 2.0 or Kling 3.0.
- **Anime and upscaling.** Naming a series and character reproduces that character closely, and Benji encourages adapting traits rather than copying them. He shows a side-by-side workflow against Z-Image Turbo and a three-stage pipeline (base, second pass, SeedVR2 or RTX Super Resolution) that goes from 720p to 4K.

## Quotes

> "So, for consumer PC local running, I suggest just go with the turbo model." — Benji

> "It doesn't look like a normal human. It's like reptilian skin." — Benji
