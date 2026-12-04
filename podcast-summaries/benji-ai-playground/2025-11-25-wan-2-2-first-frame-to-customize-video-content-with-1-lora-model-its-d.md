---
title: "Wan 2.2 First Frame To Customize Video Content - With 1 LoRA Model It's Done!"
date: 2025-11-25
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Dks3q5w7sdw"
youtube: "https://www.youtube.com/watch?v=Dks3q5w7sdw"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji tests the lightweight FFGO LoRA for Wan 2.2 in ComfyUI and finds it keeps subjects consistent in image-to-video for up to about three objects plus a background."
tags: ["wan-2-2", "ffgo", "comfyui", "video-generation", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-25-wan-2-2-first-frame-to-customize-video-content-with-1-lora-model-its-d.md"
draft: false
---

## Thesis

Benji argues that FFGO ("First Frame Is the Place to Go"), a pair of lightweight LoRA adapters for Wan 2.2, makes multi-subject video customisation possible without fine-tuning: the first frame acts as a reference canvas whose subjects carry through the video. In his tests it clearly beats plain image-to-video on consistency, but quality drops beyond about three subjects and the first frames need trimming.

## Key points

- **How it works.** Benji describes FFGO as turning the first frame into a memory buffer, trained on only 20 to 50 reference images, with no architectural changes to the base model. Because it builds on Wan 2.2 rather than Wan 2.1, he expects richer motion than earlier ByteDance and Phantom-style reference frameworks.
- **Setup.** In Kijai's ComfyUI WanVideo wrapper, the high-noise and low-noise FFGO LoRAs simply load alongside the LightX2V LoRA in the standard image-to-video example workflow.
- **A/B comparison.** Running two pipelines with identical inputs, prompts and steps, plain Wan 2.2 lost character outfits as the camera moved, while FFGO kept characters more consistent, though Naruto's hair still went missing. Scenes such as a man riding a tiger only worked with FFGO.
- **Limits.** Benji found the LoRA handles about three objects with one background well; a five-character scene lost context. He rates it fine for quick merges of subjects and backgrounds, but not top quality for every scene.
- **Canvas preparation.** He built a canvas group that removes backgrounds from up to four object images, resizes them to common dimensions and stitches them with a background, with optional bypass toggles and a vision-language captioning step.
- **Trimming the first frame.** Since the reference canvas appears at the start of each output, Benji drops the first four frames with an image batch node, which removes the flicker. Examples include a dining-room scene, an influencer livestream and a cat dancing with a dancer on a stage.

## Quotes

> "The Laura model is able to handle about three objects with one background and do it well." — Benji

> "So it just can't handle too many characters referenced in one scene." — Benji
