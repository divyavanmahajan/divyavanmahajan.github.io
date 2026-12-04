---
title: "SkyReels V1 Image2Video Released With ComfyUI! How To Animate Image Using AI"
date: 2025-02-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=ZGjJG_kT9Ew"
youtube: "https://www.youtube.com/watch?v=ZGjJG_kT9Ew"
duration_min: 22
hosts: ["Benji"]
guests: []
description: "Benji builds a basic ComfyUI image-to-video workflow for SkyReels V1, a Hunyuan Video fine-tune, and shows how a second sampling pass and upscaling improve the output."
tags: ["image-to-video", "comfyui", "skyreels", "hunyuan-video", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-19-skyreels-v1-image2video-released-with-comfyui-how-to-animate-image-usi.md"
draft: false
---

## Thesis

Benji argues that SkyReels V1, a fine-tune of Hunyuan Video that does both text-to-video and image-to-video, gives local PC users a usable image-to-video model. With Kijai's ComfyUI conversions and native ComfyUI support, he builds a basic workflow and shows that a second sampling pass gives noticeably better results.

## Key points

- **Setup.** Benji notes that the SkyReels GitHub repository asks for at least 79 GB of VRAM. Kijai converted the image-to-video and text-to-video weights to BF16 and FP8 safetensors for ComfyUI. Users update ComfyUI with the portable update script or `git pull` and place the files in a SkyReels subfolder under diffusion models.
- **Workflow structure.** Benji reuses Hunyuan Video components: the dual CLIP loader (CLIP-L plus LLaVA Llama 3), the Hunyuan VAE, and ModelSamplingSD3 with shift 7. The input image enters through InstructPix2Pix conditioning instead of a VAE encode, and guidance is set to 1.
- **Settings.** For the demos he uses the FP8 model, 49 frames (about 2 seconds) or 129 frames (about 5 seconds), 20 steps, CFG 4 and a tiled VAE decode. He says higher CFG values of 6 or more often don't perform well.
- **First results.** A McLaren clip at roughly 720p keeps the car solid without much morphing. The 5-second version has a poor camera transition in its first second, which Benji would trim.
- **Second pass and upscale.** Benji reports that a second sampler at denoise 0.3 changes little, while 0.6-0.7 gives smoother motion and less pixelation. An optional Flux upscale group with Turbo Alpha is disabled by default and is run on a fixed seed once a good clip exists.
- **Next steps.** Since SkyReels is based on Hunyuan, he expects FlowEdit video-to-video and image-based style references to work with it, and plans to cover them in later tutorials.

## Quotes

> "this looks amazing we have as a local PC usable AI video model" — Benji

> "this has some potential to create some longer length of videos but then we just need to see how we can optimize that" — Benji
