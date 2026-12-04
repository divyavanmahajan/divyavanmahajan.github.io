---
title: "Wan 2.2 Sound To Video Released! Tutorial Guide To Make Your AI Character Talk!"
date: 2025-08-28
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=MegoM8KSO_s"
youtube: "https://www.youtube.com/watch?v=MegoM8KSO_s"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji tests Wan 2.2 Sound-to-Video in ComfyUI and finds that lip sync only works with normal sampling settings; speed LoRAs like LightX2V produce stiff, unusable output."
tags: ["wan-2-2", "lip-sync", "comfyui", "talking-avatars", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-28-wan-2-2-sound-to-video-released-tutorial-guide-to-make-your-ai-charact.md"
draft: false
---

## Thesis

Benji walks through the newly released Wan 2.2 Sound-to-Video (S2V) model in ComfyUI, in both image-to-video and video-to-video modes. His verdict is that it can produce natural talking avatars, but in his tests its lip sync is less smooth than InfiniteTalk on Wan 2.1, and it falls apart if you use speed shortcuts such as the LightX2V LoRA with low step counts.

## Key points

- **Setup.** Benji updates ComfyUI with a git pull to get the native "Wan sound image to video" node. It needs the Wan 2.1 VAE, the UMT5 text encoder, the new wav2vec2 large English FP16 audio encoder and the S2V diffusion model. He says the Chinese FP32 wav2vec version threw errors with the native node.
- **Model sizes.** Benji says the official BF16 file is about 32 GB and uses roughly 32 GB of VRAM. For smaller GPUs he points to Kijai's FP8 version and QuantStack's GGUF quantizations. In his test the Q4 GGUF looked pixelated, with blurry faces and hands.
- **Known flaws.** In his tests the first frames always came out blurry and colour-degraded before recovering, in both modes.
- **Speed LoRAs hurt quality.** With LightX2V at CFG 1 and 8 steps, Benji got barely moving lips and flat expressions. Going back to 20 steps and CFG 6 gave far more facial motion and hand gestures. He reports that block swap, Sage Attention, torch compile and the new context window node cut generation time from about four minutes to about three.
- **Video-to-video.** The first frame of the input video becomes the reference image and the remaining frames drive motion. Benji says that with normal settings the lip sync timing was accurate, and that the possible video length depends on the input frame count (169 frames gave about 6 seconds).

## Quotes

> "don't use Loras to lower sampling steps, especially light X2V. It doesn't work for video. You end up with a stone age mouth and a frozen face." — Benji

> "So yeah, my suggestion, stick with normal sampling settings, even for video to video. It takes a little longer, but it's worth it." — Benji
