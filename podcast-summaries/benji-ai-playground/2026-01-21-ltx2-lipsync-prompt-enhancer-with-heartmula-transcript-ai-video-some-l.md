---
title: "LTX2 Lipsync Prompt Enhancer With HeartMula Transcript AI Video - Some Little Tricks!"
date: 2026-01-21
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=MKQ2Ck9rGEs"
youtube: "https://www.youtube.com/watch?v=MKQ2Ck9rGEs"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji shows how an LTX2 image-to-video workflow with your own audio, a HeartMuLa lyrics transcript and an enhanced prompt gives better lip-sync and multi-angle camera motion."
tags: ["ltx2", "comfyui", "ai-video", "lip-sync", "prompt-engineering", "heartmula"]
source_transcript: "benji-ai-playground/episodes/2026/01/2026-01-21-ltx2-lipsync-prompt-enhancer-with-heartmula-transcript-ai-video-some-l.md"
draft: false
---

## Thesis

Benji argues that LTX2 image-to-video output improves noticeably when the text prompt is rewritten by a prompt enhancer that follows the LTX team's guidelines and when it includes a transcript of the audio. In this ComfyUI video he combines HeartMuLa-generated (or any user-supplied) music, a HeartMuLa lyrics transcription and an enhanced prompt to produce music-video style clips with lip-sync and multiple camera angles.

## Key points

- **HeartMuLa nodes on smaller GPUs.** Benji says his HeartMuLa ComfyUI custom nodes, improved with help from the GitHub community, now run on a 12 GB VRAM GPU thanks to memory optimisations.
- **Two text encoders.** He keeps both the native ComfyUI loader and the Gemma 3 loader from the LTX team's custom nodes, preferring the latter because it ships with a built-in prompt enhancer that also accepts the input image.
- **Low-VRAM workaround.** If the enhancer cannot run alongside the full workflow, Benji copies the newer LTX2 enhancer system prompt into another vision-language model such as Qwen 3, feeds it the image plus a short idea, and pastes the detailed result into LTX2.
- **Transcript tag.** He always adds a transcript tag to the prompt, filled by the HeartMuLa Lyrics Transcriptor, which he says loads much faster than VoxCPM TTS. Audio length (20 seconds in his example) sets the frame count.
- **Audio handling.** Benji generates several music clips, picks the best, and loads it separately rather than wiring the generator in, since lyrics and seeds often need several attempts. He trims clips where a new lyric line starts and finds about 20 seconds is where the models perform best.
- **Mixed results from extras.** The IC-LoRA detailer in the second stage sometimes helps and sometimes looks over-contrasty; Benji admits his demo output is "not the best" but shows decent lip-sync and smoother motion across angles.

## Quotes

> "with LTX2, it's best to include the transcript or the spoken words from the audio directly in your text prompts, too." — Benji

> "If I'm not using the prompt enhancer, it can still do this, but you'll notice the graphics sometimes morph a bit or have a lot of errors" — Benji
