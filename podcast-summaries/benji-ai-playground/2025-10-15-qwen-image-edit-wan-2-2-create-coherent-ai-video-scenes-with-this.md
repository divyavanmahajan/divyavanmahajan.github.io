---
title: "Qwen Image Edit & Wan 2.2 - Create Coherent AI Video Scenes With This!"
date: 2025-10-15
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=YQLq--X--HY"
youtube: "https://www.youtube.com/watch?v=YQLq--X--HY"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji builds a scene-by-scene AI short-film pipeline: Qwen3-Max prompts, Qwen Image Edit with the Next Scene LoRA, Wan 2.2 image-to-video and HunyuanVideo-Foley sound."
tags: ["ai-video", "comfyui", "qwen-image-edit", "wan-video", "storytelling", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-15-qwen-image-edit-wan-2-2-create-coherent-ai-video-scenes-with-this.md"
draft: false
---

## Thesis

Benji argues that coherent AI video is better built like an edited film than generated as one long clip. He chains a language model for scene prompts, Qwen Image Edit with a new Next Scene LoRA for consistent stills, Wan 2.2 image-to-video for 5-second clips, and HunyuanVideo-Foley for sound, producing a 30-second, six-scene short with a consistent character and setting.

## Key points

- **Next Scene LoRA.** Built on Qwen Image Edit 2509, it generates follow-on shots from a reference image. Benji notes it was in the top four on Hugging Face's model chart when he recorded, prompts must start with "next scene", and a strength of 0.7 to 0.8 is recommended.
- **Scene planning with an LLM.** Benji asks Qwen3-Max for six 5-second scene prompts covering subject, scene and action. The first image comes from Flux.1 Dev with the SRPO LoRA. He changed a from-behind camera direction to a close-up so later edits had a clear face to keep consistent.
- **Stacking LoRAs.** He combines Qwen Image Lightning 4-step, Consistent Edit V2 and Next Scene, feeding each new scene the previous image, and regenerates seeds to pick the best shot. Examples include a Japanese special agent moving through Tokyo and a scientist chased by zombies.
- **Image to video.** Each still becomes a clip using the latest Lightx2v image-to-video LoRAs for Wan 2.2's MoE model. Benji stitches the six clips into 30 seconds and doubles the frame rate with interpolation.
- **Sound.** A small workflow with HunyuanVideo-Foley and MiniCPM-V adds per-clip sound effects. Benji says this works better than MMAudio.
- **Limits.** He says the method gives distinct edited shots, not continuous 30-second motion.

## Quotes

> "Instead, it's designed for edited sequences, distinct shots with consistent characters, and cohesive environments." — Benji

> "By combining multiple AI models into one pipeline, you get richer, more dynamic results." — Benji
