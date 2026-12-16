---
title: "MiniMax H3 Character Swap CodecOPSD In ComfyUI : Token Drop And How Is That Perform?"
date: 2026-12-15
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=H9o8Tv3A0AM"
youtube: "https://www.youtube.com/watch?v=H9o8Tv3A0AM"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji tests the CodecOPSD LoRA for MiniMax H3 video-to-video character swaps in ComfyUI: faster single-character swaps that keep source motion, but multi-character swaps fail."
tags: ["comfyui", "video-generation", "minimax-h3", "lora", "character-swap"]
source_transcript: "benji-ai-playground/episodes/2026/12/2026-12-15-minimax-h3-character-swap-codecopsd-in-comfyui-token-drop-and-how-is-t.md"
draft: false
---

## Thesis

Benji argues that CodecOPSD, a LoRA for MiniMax H3's reference-to-video-audio model, makes video-to-video character replacement cheaper. It drops most of the reference tokens while leaving the source clip's camera motion and timing intact. His tests show it works well for swapping one character at a time. It does not handle two characters in the same scene, and it gives the best results when paired with careful prompts and a face-refine and upscale chain.

## Key points

- **How the token drop works.** References pass through a standard H.264 codec first. Motion vectors and residuals mark which content is new, and anything that costs no bits is discarded, about 70% of condition tokens. The base model stays untouched under a 2.6 GB LoRA trained with on-policy self-distillation. The release reports roughly 1.9x faster denoising, and up to 8.4x with more conditions. It also deliberately keeps extra face tokens so identity holds.
- **Workflow setup.** Benji reuses his standard MiniMax H3 workflow with two-stage sampling via the SelfLift Progressive Sampler and Pika H3 Flex Turbo as his default model. The LoRA loads through its own custom node and only supports H3's reference-to-video-audio weights.
- **No extra framework needed.** He says character swaps need no special LoRA or ControlNet because H3 is an omni model. Instead, the prompt should name the subject to edit clearly in a summary section. It should also include a retention analysis covering the face, actions, character motion and camera motion.
- **Prompt control of the scene.** Benji adds or removes background people purely through text prompts while preserving the camera, background and lighting of the source clip.
- **Multi-character limit.** In a two-character office scene with a two-character sheet, the swap failed even with a detailed prompt. Benji concludes the LoRA should track one character at a time. Single-character swaps in the same scene succeeded, apart from some laptop morphing.
- **Face refine and upscale.** For a clip where the subject moves toward and away from the camera, he uses the ComfyUI H3 Face Refine node with SAM 3.1 to sharpen faces. He then upscales with RelayVSR and finishes with the NVIDIA RTX node. He leaves the choice of HDR to the viewer.

## Quotes

> "My source clip keeps its camera moves, its cuts, its timing because the Laura only touches the reference tokens." — Benji

> "For the tracking of this, it's better to be one character at a time with the Codec OPSD Laura." — Benji
