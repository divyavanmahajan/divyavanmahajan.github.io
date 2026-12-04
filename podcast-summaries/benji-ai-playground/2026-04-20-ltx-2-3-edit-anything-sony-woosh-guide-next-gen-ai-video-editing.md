---
title: "LTX 2.3 Edit Anything & Sony Woosh Guide Next Gen AI Video Editing"
date: 2026-04-20
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=_7G8RWW_GqQ"
youtube: "https://www.youtube.com/watch?v=_7G8RWW_GqQ"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji tests Sony's Woosh, a video-to-audio sound effect model with tight timing, and the LTX 2.3 Edit Anything LoRA for mask-free, text-instructed video editing in ComfyUI."
tags: ["ai-video", "comfyui", "video-to-audio", "video-editing", "ltx-video", "lora"]
source_transcript: "benji-ai-playground/episodes/2026/04/2026-04-20-ltx-2-3-edit-anything-sony-woosh-guide-next-gen-ai-video-editing.md"
draft: false
---

## Thesis

Benji presents two new open-source tools for local AI video post-production. Sony Research's Woosh generates sound effects synchronised to on-screen events, which he says beats earlier models such as MMAudio on timing, and the LTX 2.3 Edit Anything LoRA turns LTX into a prompt-driven editor that adds, removes or replaces objects without masks.

## Key points

- **Woosh timing.** Benji runs Woosh on silent stock clips: a street scene where a passing car and footsteps line up with the audio, fireworks where each burst is timed accurately, and a police car. He says the model is small and samples in a second or two.
- **Model variants.** The ComfyUI-Woosh node and Hugging Face files include DVFlow (distilled, text-to-audio) and VFlow (video-to-audio), with up to 8 seconds of audio. Benji found the distilled output weaker and stuck with VFlow 8 seconds. Woosh makes sound effects only, not speech.
- **Simplified workflow.** He drops the default text-to-audio branch and uses Qwen 3 VL to describe the video's sounds as comma-separated keywords, e.g. engine roars, tires screech and crushing leaves for a supercar clip, where loudness also tracks distance from the camera.
- **Layering over dialogue.** For LTX image-to-video output, he keeps only the vocal track from LTX's audio, regenerates background sound with Woosh, and merges them with adjustable volume and merge methods (add, mean, subtract, multiply).
- **Edit Anything LoRA.** The LoRA comes in 6,000- and 9,000-step versions (Benji uses 9,000) and supports add, remove, replace and convert-style instructions from short prompts, with no masking or segmentation. He highlights an added dog that puts its paw on a vlogger's lap, which he says looks regenerated rather than pasted on.
- **Replace limits.** Replace has no image reference, so the new character's face is random; Benji suggests face swap in post-processing or the earlier reference-to-video inpainting LoRA for consistency.

## Quotes

> "But this one nails it. It improves the synchronization for the video and audio" — Benji

> "This is not just an object that copy and paste on top of the video footage." — Benji
