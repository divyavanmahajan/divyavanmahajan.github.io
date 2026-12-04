---
title: "InfiniteTalk Video2Video ComfyUI - This AI Can Make Anyone Talk And Sing!"
date: 2025-08-25
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=CA-CQo_Q198"
youtube: "https://www.youtube.com/watch?v=CA-CQo_Q198"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji shows InfiniteTalk's video-to-video lip sync in ComfyUI, arguing it is practical for re-voicing ads and product footage despite glitches in longer clips."
tags: ["infinitetalk", "lip-sync", "comfyui", "talking-avatars", "text-to-speech"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-25-infinitetalk-video2video-comfyui-this-ai-can-make-anyone-talk-and-sing.md"
draft: false
---

## Thesis

In this follow-up to his InfiniteTalk image-to-video tutorial, Benji demonstrates the video-to-video mode. It takes existing footage and re-animates the subject's lips and face to match new audio. He argues it is practical for commercials, product videos and podcast-style clips, while noting it still glitches in longer sequences.

## Key points

- **Use cases.** Benji shows a re-voiced TikTok dance clip, a TV-commercial-style walk-and-talk, and an e-commerce clip of a model holding a serum bottle. He calls the e-commerce one the most practical case: originally expressionless footage gains lip movement, blinking and wrinkles, and the tracking holds even when the head turns away.
- **Limitations.** In longer generations Benji saw colour fading at the edges, odd artefacts, and two extra people appearing in a scene. The product bottle also deformed mid-clip.
- **Model choice matters.** The workflow runs on the Wan 2.1 image-to-video model, even for video-to-video. Benji says users who complained that it ignored the first frame were loading the text-to-video model. He uses the InfiniteTalk single model and the LightX2V LoRA, and says the Tencent wav2vec model works for any language while the Facebook one throws errors.
- **Audio inputs.** The script can come from a local LLM through Ollama, from pasted text, or from an audio file. Chatterbox TTS clones a reference voice. An audio scale of about 1.6 exaggerates mouth and body motion; 1.0 gives less.
- **Tuning.** Benji caps the audio at the video's frame count (237 frames in his demo) to avoid looping, and doubles the FPS with frame interpolation. He uses 8 steps starting at step 4 instead of the default 4 and says the extra time is small. He leaves the ByteDance SeedVR2 upscaler off by default because of its VRAM demands.

## Quotes

> "it's not a perfect framework yet, but it's got a ton of improvements for animating the character." — Benji

> "this infinite talk videotovideo method is really nice and super practical for situations where you want your character to talk with your voice over script" — Benji
