---
title: "Minimax H3 - Making Combat , Fast Motion Scenes With Local AI"
date: 2026-09-08
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=uhG307gPHco"
youtube: "https://www.youtube.com/watch?v=uhG307gPHco"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests a three-LoRA stack against the fully fine-tuned Singularity model for local MiniMax H3 fight scenes in ComfyUI and finds the single fine-tuned model handles impact and texture better."
tags: ["ai-video", "comfyui", "minimax-h3", "lora", "fine-tuning", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/09/2026-09-08-minimax-h3-making-combat-fast-motion-scenes-with-local-ai.md"
draft: false
---

## Thesis

Benji argues that the high-density fight scenes people usually make with the cloud service Seedance can now be generated locally in ComfyUI with MiniMax H3. He compares two routes, a stack of three LoRAs and the fully fine-tuned Singularity diffusion model, and concludes that the single fine-tuned model gives better impact physics and cleaner textures.

## Key points

- **The LoRA stack.** Benji uses JoJoCodex's Wushu Action LoRA (the 2,000-step version, which ships with a skill file for writing prompts), Combat Base V2 for impact physics and General Motion Continuity Repair to stop limbs looking broken mid-jump. He says one LoRA alone is not enough for combat.
- **Prompting with an agent.** The skill file's keywords are in Chinese, but Benji says this does not matter: loaded into an AI agent or chatbot it writes the prompts, though the user still has to describe the fight and how the characters move.
- **Workflow settings.** He sets the two extra LoRAs to 0.5 strength to keep them from being too aggressive, adds a Turbo LoRA and a chunked-feeding patch for low-VRAM users, and runs two sampling stages, with four extra steps and denoise of 0.35 or below in the second to sharpen textures. He also tries two custom nodes for Nvidia's DLSS 5 enhancement, which give near-identical output.
- **Singularity wins the comparison.** With the same prompt and start frame, Benji finds the Singularity model shows hits landing and hit reactions much better, while the LoRA stack still leaves some pixelation in smoke and dust he prompted on purpose.
- **One model, no trigger words.** Singularity supports text-to-video, image-to-video, reference-to-video and video-to-video in one file and needs no trigger word. Benji uses reference-to-video with character sheets to build a short sequence, a run into a warehouse followed by a barehanded fight, at 0.8 megapixels without latent upscaling.

## Quotes

> "One lore is not enough because you also need to improve the combat motions, the physics, the impact of how the hits and punches land" — Benji

> "So, I guess the winner is going to be the singularity. Just one model." — Benji
