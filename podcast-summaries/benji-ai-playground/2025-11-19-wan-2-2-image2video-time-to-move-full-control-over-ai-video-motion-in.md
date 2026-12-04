---
title: "Wan 2.2 Image2Video Time-To-Move - Full Control Over AI Video Motion in ComfyUI!"
date: 2025-11-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=NcuUR7hrn-Q"
youtube: "https://www.youtube.com/watch?v=NcuUR7hrn-Q"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji shows how the training-free Time-to-Move framework with Wan 2.2 in ComfyUI lets creators set object motion in image-to-video, provided the prompt matches the drawn motion."
tags: ["wan-video", "comfyui", "image-to-video", "motion-control", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-19-wan-2-2-image2video-time-to-move-full-control-over-ai-video-motion-in.md"
draft: false
---

## Thesis

Benji presents Time-to-Move (TTM) as a training-free way to control motion in image-to-video. The user drags objects to create a rough motion signal and a mask, and the model follows that path while the rest of the scene moves naturally. He runs it with Wan 2.2 through Kijai's WanVideoWrapper in ComfyUI. His main lesson is that the text prompt has to describe the same motion that was drawn.

## Key points

- **How TTM works.** Benji says TTM uses "dual-clock denoising", needs no fine-tuning, and works with Stable Video Diffusion, CogVideoX and Wan 2.2. He reports that it beats several methods that require training in the paper's motion-accuracy benchmarks.
- **No extra models.** The workflow uses the standard Wan 2.2 image-to-video high-noise and low-noise models and an optional four-step Light X2V LoRA. With the LoRA it runs 6 total steps split 50/50, or 20-30 steps without it. Three inputs (first frame, motion-signal video and mask) feed a new Time-to-Move latent node.
- **Not ControlNet.** He contrasts TTM with Wan 2.1 VACE or 2.2 Fun VACE, which take motion from existing videos. Generation took only slightly longer than plain image-to-video at 480p.
- **Making inputs.** The TTM repo's GUI script (cut_and_drag.py) lets the user outline an object with a polygon, then move, scale and rotate it across segments. It cannot flip objects, and the default is 81 frames. It saves four files, including the prompt.
- **Prompting the motion.** In his Superman test, a generic prompt ignored the drawn path. A prompt with motion keywords ("flies toward camera for a close-up shot, speeds upward into the sky") followed it. A two-skier demo worked, but it ran out of frames, so he suggests raising the frame count.

## Quotes

> "Neural networks care more about keywords that trigger the right motions. That's the key." — Benji

> "You're not just gambling with text prompts and hoping for the best. You actually get to direct the motion." — Benji
