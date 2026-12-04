---
title: "Minimax H3 Local AI Video Character Swap LoRA With Facial Expressions"
date: 2026-10-14
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=CxfuCZNDb4o"
youtube: "https://www.youtube.com/watch?v=CxfuCZNDb4o"
duration_min: 5
hosts: ["Benji"]
guests: []
description: "Benji tests an updated MiniMax H3 character-swap LoRA in ComfyUI and finds it now carries over facial expressions and eye contact without masking, even from a single sampler."
tags: ["ai-video", "lora", "comfyui", "character-swap", "video-to-video"]
source_transcript: "benji-ai-playground/episodes/2026/10/2026-10-14-minimax-h3-local-ai-video-character-swap-lora-with-facial-expressions.md"
draft: false
---

## Thesis

Benji tests the updated character-swap LoRA for MiniMax H3 in ComfyUI. He reports that, unlike the previous version, it now follows the facial expressions of the reference video while keeping pose, scale and motion. He uses the result to argue that open video models are now good enough, and that hobbyist LoRA authors with domain expertise are the ones making the difference.

## Key points

- **A quiet update.** Benji says the LoRA from akatz-ai keeps the same filename, h3_character_swap_pro4500_1000. The changed hash on Hugging Face is how he knew it had been updated.
- **Setup.** He uses the Singularity model with a sparse-attention option for a small speed gain. Each test is a video-to-video swap of 8 to 10 seconds at 0.5 to 0.7 megapixels. The prompt format is unchanged from his earlier tutorial: target the person in the video and replace them with the character in picture one, keeping pose, scale, facial expressions and movement.
- **No masking needed.** Benji reports clean swap edges in MiniMax H3 without masks. In a two-pass setup, he says the first pass can look blurry because it only supplies latent noise to the second sampler.
- **Hard cases.** A selfie-style clip with makeup and objects overlapping the face still gives what he calls a "pretty nice" output from one sampler at 0.5 megapixels. An animation-to-realism swap at 0.7 megapixels shows eye contact following different camera angles.
- **Where AI is now.** Benji contrasts this with last year, when he says the models were not good enough. He sees many LoRA authors as single hobbyists building what they care about.

## Quotes

> "And this Laura doesn't need masking at all." — Benji

> "Now they are good enough. And how you handle them with some domain expertise makes the difference." — Benji
