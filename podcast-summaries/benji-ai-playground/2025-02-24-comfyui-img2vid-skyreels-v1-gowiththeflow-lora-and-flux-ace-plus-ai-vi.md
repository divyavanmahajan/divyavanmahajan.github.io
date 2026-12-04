---
title: "ComfyUI Img2Vid SkyReels V1 GoWithTheFlow Lora And Flux Ace Plus - AI Video Like Pikaswaps"
date: 2025-02-24
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=bjusPYqS3X0"
youtube: "https://www.youtube.com/watch?v=bjusPYqS3X0"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji combines SkyReels V1 image-to-video, a Go-with-the-Flow LoRA and Flux ACE++ in ComfyUI to transfer simple motions from reference clips onto still images, a local take on Pikaswaps."
tags: ["comfyui", "skyreels", "motion-transfer", "lora", "image-to-video"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-24-comfyui-img2vid-skyreels-v1-gowiththeflow-lora-and-flux-ace-plus-ai-vi.md"
draft: false
---

## Thesis

Benji shows how to animate a still image with the motion of a short reference video. He runs the SkyReels V1 image-to-video model in ComfyUI with an unofficial Go-with-the-Flow LoRA, and adds Flux ACE++ to swap outfits or characters first. His conclusion is that this works well for simple, single motions but is not built for long or multi-action clips.

## Key points

- **Examples.** Benji shows a woman turning her head on a beach, retargeted to a bride in a wedding dress, and a boxer's punch-and-step-back and an athlete's jump rope, retargeted to Mortal Kombat-style ninjas. He shows good and bad raw results.
- **Model stack.** SkyReels, a Hunyuan Video fine-tune for image-to-video, loads spacepxl's Go-with-the-Flow LoRA from Hugging Face. Go-with-the-Flow covers motion transfer, camera control and 3D rotation from a source video, so objects do not need to be dragged by hand. Benji credits the underlying research to Netflix.
- **Workflow details.** The example workflow bypasses the empty latent video node for image-to-video. It uses two custom samplers: a base pass and a second pass that refines the animation. Benji keeps the demo clips at low resolution and says better quality needs upscaling.
- **Pikaswaps-style editing.** Inspired by Pika Labs' Pikaswaps, Benji first edits the first frame. He masks the subject and uses Flux ACE++ in-context editing to transfer an outfit, then pastes the result through clipspace into the SkyReels Go-with-the-Flow group. The same source clip then drives the motion.
- **Limits.** Benji stresses that the method suits single motions such as a jump, a head turn or one punch. It does not fit TikTok-style dances or full video-to-video style transfer of the kind AnimateDiff or ControlNet can do.

## Quotes

> "this is not going to generate a long length of Dance videos or anime style style transfer v2v" — Benji

> "the go with the flow framework is able to only capture the Motions with simple or one single Motion in your generated video" — Benji
