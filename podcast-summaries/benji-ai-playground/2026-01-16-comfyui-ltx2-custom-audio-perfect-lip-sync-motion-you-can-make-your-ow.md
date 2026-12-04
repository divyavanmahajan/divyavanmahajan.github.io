---
title: "ComfyUI LTX2 + Custom Audio = Perfect Lip Sync & Motion! You Can Make Your Own MV!"
date: 2026-01-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=AqyyLY_ajTQ"
youtube: "https://www.youtube.com/watch?v=AqyyLY_ajTQ"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji argues that pairing LTX-2 video-to-video ControlNet with your own audio gives far more control over motion and expression than image-to-video for music-video-style clips."
tags: ["ai-video", "ltx-2", "comfyui", "audio-conditioning", "lip-sync"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-16-comfyui-ltx2-custom-audio-perfect-lip-sync-motion-you-can-make-your-ow.md"
draft: false
---

## Thesis

Benji shows a ComfyUI workflow that feeds a custom audio track into Lightricks' LTX-2 alongside an IC-LoRA ControlNet driven by reference footage. His argument is that image-to-video can lip-sync to audio but gives no real control over how a character moves, so video-to-video with audio conditioning is the better route for music videos and talking avatars.

## Key points

- **Audio as a latent.** The audio file is encoded with the LTX Audio VAE Encode node, much as an image is encoded, and a mask defines which parts of the audio latent blend with the video latent.
- **Why video-to-video.** Benji says image-to-video leaves motion to text prompts, with weak results; source footage (in his demo, a simple walking clip) bakes the motion in. He adds that LTX-2 does not lip-sync in the traditional sense but generates video, including mouth movement and expression, that matches the audio.
- **Transcript-driven prompts.** He uses the VoxCPM text-to-speech model to transcribe an isolated vocal track, then a string-replace node swaps a placeholder tag in a prompt template for the lyrics. The spoken content must be wrapped in double quotes for LTX-2 to trigger audio generation.
- **Frame count logic.** Length can follow audio or video frame count; he prefers video frame count (20 seconds by default) because once the ControlNet video runs out, the model falls back to image-to-video and motion control is lost.
- **Two-stage sampling.** Stage two adds an IC-LoRA detailer using the distilled LoRA with little overhead; Benji notes it should be bypassed when running a distilled model such as a GGUF version, while his FP8 setup can use it. A toggle switches between high- and low-VRAM modes.
- **Changing the start image.** He swaps in a first frame made with Qwen Image Edit 2511 from a DW pose and his own character LoRA, removing the glasses, and reports clearer, more expressive results.

## Quotes

> "Well, technically LTX2 doesn't do lip-syncing in the traditional sense. Instead, it natively generates video that matches your audio, including facial expressions and mouth movements." — Benji

> "Since the whole point of using control net here is to lock in those motions, it makes sense to let the video dictate the timeline." — Benji
