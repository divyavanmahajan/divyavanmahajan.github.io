---
title: "Qwen Image ControlNet - DiffSynth and InstantX ControlNet integration in ComfyUI"
date: 2025-08-27
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Aznt-YEaPBI"
youtube: "https://www.youtube.com/watch?v=Aznt-YEaPBI"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji compares DiffSynth and InstantX ControlNets for Qwen Image in ComfyUI and concludes that a real ControlNet model follows depth and pose references more precisely than the LoRA approach."
tags: ["qwen-image", "controlnet", "comfyui", "inpainting", "image-generation"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-27-qwen-image-controlnet-diffsynth-and-instantx-controlnet-integration-in.md"
draft: false
---

## Thesis

Benji tests three ways to use ControlNet with Qwen Image in ComfyUI: DiffSynth's inpaint model patch, DiffSynth's union LoRA, and InstantX's union ControlNet. He finds DiffSynth's model patch convenient for inpainting. For structural control, he concludes that a properly trained ControlNet model loaded the traditional way (InstantX) follows the reference much more closely than the LoRA approach.

## Key points

- **Two ControlNet families.** Benji explains that DiffSynth first shipped separate LoRAs and then merged all control types (line art, soft edge, normal, OpenPose) into one union LoRA. InstantX, which made the Flux union ControlNet, released a standard union ControlNet that he says was trained at high resolution in BF16 with batch size 64.
- **Inpainting via model patch.** DiffSynth's inpaint model patch goes in a new model_patches folder and turns Qwen Image into an inpainting model through a new native node, once ComfyUI is updated with git pull. Benji gets a solid "red hair" inpaint with a basic sampler.
- **Fewer knobs.** The patch node exposes only strength. Benji notes that the traditional ControlNet nodes also offer start and end percentages, which he says give more control over when the influence applies.
- **LoRA method wiring.** The union LoRA sits between the diffusion model and other LoRAs, such as Qwen Image Lightning. A Depth Anything V2 depth map is VAE-encoded into a reference latent for both positive and negative conditioning.
- **Head-to-head results.** With identical prompt, seed, steps and CFG, Benji found that InstantX matched depth-map shape, face direction and pose better on close-ups, wide shots and OpenPose tests. The DiffSynth LoRA output drifted, and in one OpenPose test it ignored the pose entirely.

## Quotes

> "the best way is to use a real control net model like Instant X's Union control net." — Benji

> "The one using the Laura model is way off. It doesn't match the pose at all." — Benji
