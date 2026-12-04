---
title: "Qwen Image Edit 2511 Pose Transfer And Anime Stylize LoRAs Made It Easy To Edit!"
date: 2026-01-06
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=RQAX_IrcgrM"
youtube: "https://www.youtube.com/watch?v=RQAX_IrcgrM"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji tests two community LoRAs for Qwen Image Edit 2511, AnyPose for pose transfer and an anime-style LoRA, and finds both practical but still in need of refinement passes."
tags: ["image-editing", "comfyui", "qwen-image-edit", "lora", "pose-transfer"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-06-qwen-image-edit-2511-pose-transfer-and-anime-stylize-loras-made-it-eas.md"
draft: false
---

## Thesis

Benji argues that two add-on LoRAs make Qwen Image Edit 2511 more useful for character editing: AnyPose improves pose transfer from a reference image, and an anime LoRA converts realistic images into a flat cel-shaded style while keeping details. He presents both as practical tools for quick edits, with a separate refinement step when sharper detail is needed.

## Key points

- **AnyPose.** The LoRA takes an input image plus a pose reference image and reposes the character. Benji notes Qwen Image Edit already supports OpenPose, depth and line-art control, but says pose accuracy can be off, especially in 2511, and that AnyPose improves it within the limits of a LoRA.
- **Use both files.** AnyPose ships a helper model and a base model; Benji found the base alone was not very accurate and got results close to the Hugging Face examples only with both loaded.
- **Test results.** A yoga pose transferred onto a woman beside a motorcycle came out accurate, though her feet ended up on the bike. He notes the LoRA moves poses but not objects from the reference unless the prompt asks for them.
- **Blurriness and refinement.** Eyes and hands came out soft at low sampling steps. Benji says Qwen Image Edit is meant for quick macro edits, and suggests more steps, a Z Image Turbo refinement pass, or raising denoise to 0.45 for more texture.
- **Anime LoRA.** The anime LoRA by prithivMLmods works with Qwen Image Edit 2509 and 2511, including the four-step distilled setup, and is triggered by phrases such as "anime style" or flat cel shading. Benji says it keeps details like glasses, earrings and lip shape.

## Quotes

> "Remember, it's just a Laura. It can't do everything on its own." — Benji

> "Quinn image edit isn't meant to produce hyperdetailed results like Z image turbo or Quinn image might." — Benji
