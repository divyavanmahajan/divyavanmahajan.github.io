---
title: "AI Video Unified Personalized Reward Model - Why Reward Model Helps With Local AI Model?"
date: 2026-02-26
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=5p1p3lRxZaY"
youtube: "https://www.youtube.com/watch?v=5p1p3lRxZaY"
duration_min: 19
hosts: ["Benji"]
guests: []
description: "Benji tests the UnifiedReward-Flex LoRA on Wan 2.2 text-to-video and finds it refines motion and object alignment while keeping the base model's look, unlike style-shifting HPS 2.1."
tags: ["reward-models", "wan-2-2", "comfyui", "lora", "video-generation"]
source_transcript: "benji-ai-playground/episodes/2026/02/2026-02-26-ai-video-unified-personalized-reward-model-why-reward-model-helps-with.md"
draft: false
---

## Thesis

Benji tests the Unified Personalized Reward Model, a research framework for image and video generation, as a LoRA on Wan 2.2 text-to-video in ComfyUI. His conclusion is that it works as a refinement layer: frames stay close to the base model's output while character motion, acting and object alignment change. The older HPS 2.1 reward LoRA, by contrast, shifts the overall style. Which to use is a matter of personal preference.

## Key points

- **Project demos.** Benji walks through the project page, where Wan 2.2 14B clips with and without the reward model share the same motion but differ in detail. In one robot fight, he says the punches look clearer with the LoRA and more like slaps without it.
- **Setup.** Kijai's WanVideo ComfyUI repo has high-noise and low-noise versions of the LoRA, which Benji loads in parallel. He pairs them with LightX2V for fewer sampling steps, uses an FP16 base model, reserves 2 GB of VRAM and notes that GGUF models are an option on smaller GPUs.
- **LoRA strength.** At 1.0 the effect is subtle. At 1.5 motion becomes more dramatic but hands blur. Benji tries 1.2 and 1.3 on a red fox prompt and treats 1 to 1.5 as the practical range for reward LoRAs.
- **Against HPS 2.1.** With six steps (two high-noise, four low-noise), Benji finds HPS 2.1 gives sharper, more game-like colours. In a demon-hunter prompt it merged demon features into the character, while UnifiedReward kept a human look.
- **Natural vs stylised.** For realism and an AI-influencer test prompt, Benji prefers UnifiedReward's calmer, more natural lighting and colour. He notes the framework could also apply to Qwen Image and to Qwen3-VL for judging video quality.

## Quotes

> "I am seeing this unified reward Laura is more on enhancing all the small parts of motions the object alignment" — Benji

> "in the HPS 2.1 you see that the styles are going to be totally changed" — Benji
