---
title: "MiniMax H3 Might Be The Best Local AI Video Now! Multimodal Reference2Video Walkthrough"
date: 2026-08-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=RIFTcIZqaS4"
youtube: "https://www.youtube.com/watch?v=RIFTcIZqaS4"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji sets up the newly open-weight MiniMax H3 in ComfyUI and finds it strong for multimodal reference-to-video with audio, but weak at video-to-video character replacement in fight scenes."
tags: ["minimax-h3", "comfyui", "ai-video", "open-weights", "reference-to-video", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/08/2026-08-03-minimax-h3-might-be-the-best-local-ai-video-now-multimodal-reference2v.md"
draft: false
---

## Thesis

Benji argues that MiniMax H3, now released with open weights on Hugging Face and ModelScope, is one of the most capable open video models that runs on a single consumer or workstation GPU. Its strength is omni-modal input: text, images, video and audio in one model. He is clear that it still trails Seedance for video-to-video character replacement in fast action scenes.

## Key points

- **Two-stage "2K" output.** Benji notes that the marketed 2K output is really an H3 base pass at 768p followed by a second H3 Regenerate 2K pass, so it is not a one-pass 2K generation. His demos use the base output.
- **Choosing model files.** For consumer PCs he recommends the INT8 ConvRot (34 GB) or FP8 scaled diffusion weights over BF16. FL2VA weights cover text- and image-to-video; Ref2VA weights cover reference-to-video with audio. The text encoder is Qwen3-VL 32B (BF16, INT8 ConvRot or NVFP4), and there are separate video and audio VAEs.
- **Prompting with agents.** Benji points to MiniMax's prompt-writing guides in the official repo and shows how he fed them to his Hermes agent as a skill to expand short ideas into detailed prompts.
- **Text-to-video results.** At the default 20 steps (no distillation LoRA yet), each 5-second clip took about 2 minutes on his Pro 6000 workstation GPU. He rates the espresso close-up, an older man's skin detail, a snow leopard and a BMX jump as better than many open-source video models.
- **Reference-to-video.** Using two character references plus generated music at 720p and 10 seconds, he observes that the audio influences lighting and makes the characters move in rhythm. Resolution is set through aspect ratio and megapixels rather than width and height.
- **Limits and uses.** A fight-scene character swap followed the source for about two seconds, then drifted. Benji sees H3 as suited to talking scenes, music-video styles, advertising pipelines, private servers for data sovereignty, and, as MiniMax suggests, world-model style robotics prediction.

## Quotes

> "this AI model is not going to do as good as SeaDance 2.0 or 2.5 for video to video with this kind of footage, character replace" — Benji

> "This video model, it is not just for generating fun things, entertainment, or movie making." — Benji
