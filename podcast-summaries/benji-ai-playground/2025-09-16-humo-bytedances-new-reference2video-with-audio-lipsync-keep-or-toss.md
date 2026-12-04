---
title: "HuMo ByteDance’s New Reference2Video With Audio Lipsync - Keep Or Toss?"
date: 2025-09-16
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=DB7wGLFp4LQ"
youtube: "https://www.youtube.com/watch?v=DB7wGLFp4LQ"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji tests HuMo, ByteDance and Tsinghua's audio-driven reference-to-video model, in ComfyUI and concludes it is not a must-have given Wan 2.2 with MultiTalk or InfiniteTalk."
tags: ["humo", "lip-sync", "comfyui", "talking-avatars", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-16-humo-bytedances-new-reference2video-with-audio-lipsync-keep-or-toss.md"
draft: false
---

## Thesis

Benji walks through installing and running HuMo, the human-centric video model from ByteDance and Tsinghua University. HuMo is built on Wan 2.1 14B and conditions on text, reference images and audio. It produces natural lip-synced talking characters. Benji's verdict is that it is not worth keeping for now: quality is not the best available, it handles only one speaking character, and Wan 2.2 paired with MultiTalk or InfiniteTalk already covers the use case.

## Key points

- **What HuMo does.** Benji explains that HuMo extends ByteDance's earlier Phantom project with multimodal conditioning. It can generate from text plus audio with no image, place multiple reference subjects (a man and a dog) in a scene, and vary output through text prompts.
- **Setup.** Kijai's WanVideo_comfy repo combines the full 17B weights into a single Wan 2.1 HuMo 14B FP16 file. It uses the Whisper Large v3 audio encoder instead of the wav2vec2 encoder that InfiniteTalk uses. The HuMo embed node connects directly to the WanVideo sampler's image embeds input, and MelBand RoFormer separates vocals from background music.
- **Frame-count maths.** Benji converts audio duration to frames as milliseconds divided by 1,000, times 25 FPS. A 12-second clip therefore gives 300 frames. He says 720p or 480p works best.
- **Observed behaviour.** Without explicit action or camera prompts, HuMo gives a standard talking-avatar shot. Colours shift for about half a second at the start. Pushing the audio scale above 1.5 exaggerates expressions, and context windows of 81 frames cause flicker roughly every 3 seconds.
- **Single speaker only.** Using VibeVoice 1.5B for text-to-speech, Benji found that two reference characters lip-sync the same line. Unlike MultiTalk's four audio inputs, HuMo cannot assign audio per character, and he notes that ByteDance's demos show no two-person dialogue.

## Quotes

> "If you push it above 1.5, you'll get super dramatic, almost over-the-top facial expressions." — Benji

> "It's not a must-have tool for video content generation." — Benji
