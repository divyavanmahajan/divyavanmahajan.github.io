---
title: "SteadyDancer Wan AI Video - Create AI Dancer Without Subscription!"
date: 2025-12-04
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=53QdhJcUjvQ"
youtube: "https://www.youtube.com/watch?v=53QdhJcUjvQ"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji tests SteadyDancer, a Wan 2.1 14B image-to-video fine-tune for dance motion, and argues that a well-posed first frame is the key to good results."
tags: ["ai-video", "comfyui", "wan-video", "character-animation", "pose-control", "virtual-try-on"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-04-steadydancer-wan-ai-video-create-ai-dancer-without-subscription.md"
draft: false
---

## Thesis

Benji walks through SteadyDancer, a model fine-tuned from Wan 2.1 14B for dance motion, running locally in ComfyUI. His main takeaway is that it is a first-frame-focused image-to-video model: it keeps the source image as frame one, so the quality of the whole clip depends on matching that image's pose to the driving video. He pairs it with Qwen Image Edit to prepare that first frame.

## Key points

- **How it differs.** Benji explains that most animation tools loosely combine the source image and pose sequence, while SteadyDancer reconciles appearance and motion and adapts driving poses to the image's body structure. He says it also handles cartoon characters and non-dance motions.
- **Running it.** Benji uses Kijai's Wan Video Wrapper nodes. The FP16 model is 32 GB; he runs the 16 GB FP8 version so lower-VRAM users can follow along. Motion comes from OpenPose or DWPose skeletons, and both worked in his tests.
- **Pose mismatch costs a second.** When the reference image's pose differs from the video's first frame, Benji observes the character spending about one second transitioning into alignment. His fix is a Qwen Image Edit group that re-poses the character, and optionally swaps outfits, before generation.
- **Long clips.** Using Wan video context options with 81-frame batches and overlap, Benji generated 405 frames in what he says was about three minutes on his hardware, with the dance audio attached.
- **Physics and turnarounds.** Even at 480p, Benji notes hair, dresses and jackets move naturally with the body without an extra LoRA, and turnarounds mostly hold up, though he says some videos still produce odd head-versus-body motion and outputs need upscaling.
- **Speed.** Benji finds it faster than Wan 2.2 Animate because it is based on Wan 2.1.

## Quotes

> "it guarantees the first frame of your animation is exactly your source image, locking that identity in place from the start." — Benji

> "your first image is very important to align the character pose with the reference video pose." — Benji
