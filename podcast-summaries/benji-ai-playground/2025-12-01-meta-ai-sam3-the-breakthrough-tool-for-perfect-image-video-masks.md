---
title: "Meta AI SAM3 - The Breakthrough Tool for Perfect Image & Video Masks!"
date: 2025-12-01
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=jR-fMaPMYfE"
youtube: "https://www.youtube.com/watch?v=jR-fMaPMYfE"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji shows how Meta's SAM 3 gives prompt-based, per-object masks in ComfyUI, making virtual try-on and multi-person video editing far easier than older masking methods."
tags: ["image-segmentation", "comfyui", "virtual-try-on", "ai-video", "meta-ai"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-01-meta-ai-sam3-the-breakthrough-tool-for-perfect-image-video-masks.md"
draft: false
---

## Thesis

Benji demonstrates Meta's Segment Anything Model 3 (SAM 3) inside ComfyUI and argues that accurate masking, now with prompt-based segmentation and per-object IDs, makes editing workflows such as virtual try-on and character replacement in video much easier than earlier segmentation approaches.

## Key points

- **What was released.** Benji notes Meta shipped three models: general image and video segmentation, body 3D and object 3D. He focuses on the common 2D image and video use. Access requires an approved request on the Hugging Face repo, and the custom node can download the weights automatically.
- **Object IDs.** You give SAM 3 a prompt such as "human" or "person" and it labels each match with an ID. Benji enables the video model option on a party clip, previews a single frame to read the IDs, then masks only people 2 and 4. He says the masks follow clothing edges closely.
- **Virtual try-on.** Benji segments the clothing on a character image, converts the mask to a bounding box, and feeds it to Qwen Image Edit with a try-on LoRA and a Pinterest outfit. A long jacket that he says was nearly impossible to mask before is replaced cleanly, and the handbag is left alone.
- **Light upscaling.** He then upscales with Z-Image Turbo and the RealESRGAN x4 model, which he says sharpens faces and colours without changing the image.
- **Video editing.** In a Wan 2.2 Animate workflow, Benji selects object ID 0 on a TikTok dance video to swap in a new character. He contrasts this with Grounding DINO in earlier versions, where a "person" keyword alone could not isolate specific people.

## Quotes

> "Nowadays, using SAM 3 with the bounding box method works way better than the old approach that relied on flux try-on Laura for this kind of workflow." — Benji

> "Masking this region was almost impossible with older AI models" — Benji
