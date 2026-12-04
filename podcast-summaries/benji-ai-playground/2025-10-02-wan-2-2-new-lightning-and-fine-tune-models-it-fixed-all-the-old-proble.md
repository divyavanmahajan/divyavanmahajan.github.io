---
title: "Wan 2.2 New Lightning and Fine-Tune Models - It Fixed All the Old Problems!"
date: 2025-10-02
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=tIQNxi95AzQ"
youtube: "https://www.youtube.com/watch?v=tIQNxi95AzQ"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji finds the new Wan 2.2 Lightning high-noise model and the Palingenesis fine-tune fix earlier weak motion and slow sampling, giving fast 720p text-to-video in ComfyUI."
tags: ["wan-video", "comfyui", "video-generation", "lora", "model-acceleration"]
source_transcript: "benji-ai-playground/episodes/2025/10/2025-10-02-wan-2-2-new-lightning-and-fine-tune-models-it-fixed-all-the-old-proble.md"
draft: false
---

## Thesis

Benji argues that the September 2025 Wan 2.2 Lightning release, which merges LightX2V into a dedicated four-step high-noise diffusion model, fixes the stiff motion and slow sampling of the earlier Lightning LoRAs. Paired with the Palingenesis fine-tune and a few add-ons, he sees it as a clear upgrade for local 720p text-to-video in ComfyUI.

## Key points

- **What changed.** Benji says older Lightning versions 1 and 1.1 lacked motion at low step counts. The new release adds the 250928 four-step LoRA and a "Dyno" high-noise model of about 28 GB; he notes the high-noise LoRA alone gives no obvious speed-up.
- **Palingenesis fine-tune.** He credits eddy1111111 for WAN22.XX_Palingenesis, a fine-tune with image-to-video and text-to-video high- and low-noise models in FP8, which he finds slightly better than the base model on quality, prompt adherence and camera work.
- **Simpler sampling.** The new high-noise model does not work with his previous three-KSampler method, so he drops back to two KSamplers. On an Nvidia RTX Pro 6000 at 720p, Benji measured 38 seconds for the high-noise pass and 41 seconds for low-noise at two steps each, with motion matching his old setup.
- **Artifacts and seeds.** A four-step run produced extra hands, fixed with a new seed and eight steps; a rooftop clip morphed instead of climbing until the seed changed. Benji still rates prompt adherence far above older Lightning versions.
- **Reward LoRA and Sage Attention.** Adding HPS reward LoRAs improved quality, Benji reports. Sage Attention with Torch Compile left the high-noise pass at roughly 37 to 38 seconds but cut low-noise time from 1 minute 33 seconds to 1 minute 4 seconds.

## Quotes

> "So, I'd say Sage Attention doesn't help much on the high noise side, but it's definitely worth using on the low-noise model to speed things up." — Benji

> "So yeah, sometimes switching seeds fixes weird artifacts like that." — Benji
