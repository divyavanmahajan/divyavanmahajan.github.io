---
title: "Minimax H3 ReDiverse Bring Back H3 Turbo Model like Full Steps! And I Create REA Video for ComfyUI!"
date: 2026-11-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=oYRpAddkki8"
youtube: "https://www.youtube.com/watch?v=oYRpAddkki8"
duration_min: 22
hosts: ["Benji"]
guests: []
description: "Benji shows how the ReDiverse LoRA, applied only on the first denoising step, restores motion variety to four-step MiniMax H3 Turbo video, and adds a ComfyUI node that reverse-engineers video prompts."
tags: ["video-generation", "comfyui", "lora", "diffusion-distillation", "prompt-engineering"]
source_transcript: "benji-ai-playground/episodes/2026/11/2026-11-23-minimax-h3-rediverse-bring-back-h3-turbo-model-like-full-steps-and-i-c.md"
draft: false
---

## Thesis

Benji walks through the ReDiverse paper, which finds that distilled few-step video models lose variety in one block during the first denoising step, and tests its LoRA fix in ComfyUI with MiniMax H3. He finds the gain is clearest at low step counts with the Turbo LoRA. He also introduces his own REA Video custom node for turning existing videos into reusable prompts.

## Key points

- **Where diversity dies.** Benji summarises the paper: probing teacher and student models with the same thousand noises showed the collapse sits in one block on step one. The variety was muted, not lost, and pushing the student along a teacher direction restored it.
- **The fix.** ReDiverse is a rank-32 LoRA, trained on 1,600 caption-noise pairs for 200 steps, with ComfyUI builds for MiniMax H3 and Pika H3 Flex. Benji warns that running it on all four steps wrecks output; per the paper, image reward falls from 0.93 to 0.38.
- **Workflow.** He splits sigmas across two samplers: the LoRA applies only to the first step, and the rest runs through the normal pipeline. Same seed, scheduler (LCM) and step count are used for the comparison.
- **Results.** With Pika H3 Flex, already fine-tuned, differences are subtle. With the MiniMax base model plus Turbo LoRA at four steps, Benji reports richer camera and head motion, better texture, and fewer artefacts such as a third hand.
- **REA Video node.** Benji's node adapts an agent-based REA Video pipeline to ComfyUI, producing a video.md report, JSON and per-shot prompts using a vision model plus OpenCV. He finds a shot-detection sensitivity of 0.8 works best and pitches it for remaking successful video ads with your own product.

## Quotes

> "It didn't run out of randomness. It's pouring all of it into one funnel." — Benji

> "If you just broadly look at the two videos, there's not too much difference. Look closely and a lot of differences show up." — Benji
