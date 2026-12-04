---
title: "LTX 2.3 Video Reasoning Released - VBVR Framework That Helps Video Generation!"
date: 2026-04-13
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=wPAImw9XaW8"
youtube: "https://www.youtube.com/watch?v=wPAImw9XaW8"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows that a VBVR video-reasoning LoRA for LTX 2.3 noticeably improves physics, spatial relationships and body motion in local image-to-video generation."
tags: ["video-generation", "comfyui", "lora", "video-reasoning", "ltx-video"]
source_transcript: "benji-ai-playground/episodes/2026/04/2026-04-13-ltx-2-3-video-reasoning-released-vbvr-framework-that-helps-video-gener.md"
draft: false
---

## Thesis

Benji argues that a LoRA trained on the VBVR (Very Big Video Reasoning) dataset gives LTX 2.3 a real gain in physical and spatial logic. Objects keep their trajectories, people respect walls and doors, and motion looks more natural. Raw image quality is still capped by the base model, so he presents this as a logic upgrade rather than a quality upgrade.

## Key points

- **Who made it.** Benji stresses that the LoRA comes from LiconStudio, not the official VBVR team. LiconStudio trained it on a 96,000-video dataset and plans to grow that to almost half a million videos.
- **Tunnel and glass door tests.** Without the LoRA, the same start frames produce no coherent physics, and a glass door simply vanishes. With it, the walker stays inside the tunnel and the door opens in the right direction. Benji says the model "knows" the character cannot pass through a wall, although the 10-second limit cut the clip off.
- **Rolling ball.** In side-by-side runs with the same prompt and start frame, the ball with VBVR rolls across the table and falls off the edge. Without it, the ball pauses, lifts into the air and spins.
- **Biomechanics and body language.** A sprinter generated with Z-Image Turbo shows better muscle and clothing motion, without the flying or extra legs Benji sees in standard runs. In a two-person tracking shot, hand gestures look like real conversation rather than robotic arm motion.
- **Setup and expectations.** Benji says using it in ComfyUI only means putting the LoRA in the LoRA folder and applying it in an image-to-video workflow. He answers "blurry" comments by explaining that these are raw local outputs for comparing good and bad cases, not Seedance-level finished footage.

## Quotes

> "If I use the VBVR, you'll see it actually working." — Benji

> "Don't expect it to pump out ready-made SeaDance level stuff right out of the gate." — Benji
