---
title: "MiniMax H3 & Music 3 in ComfyUI — Full Music Video Pipeline Locally"
date: 2026-08-14
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=OvvaHcqbhmk"
youtube: "https://www.youtube.com/watch?v=OvvaHcqbhmk"
duration_min: 22
hosts: ["Benji"]
guests: []
description: "Benji runs the open-weight MiniMax Music 3 locally in ComfyUI and pairs it with MiniMax H3 and an AI agent to build a human-reviewed music video pipeline."
tags: ["ai-music", "comfyui", "minimax-h3", "ai-video", "ai-agents"]
source_transcript: "benji-ai-playground/episodes/2026/08/2026-08-14-minimax-h3-music-3-in-comfyui-full-music-video-pipeline-locally.md"
draft: false
---

## Thesis

Benji shows that MiniMax's open-weight Music 3 model can run locally in ComfyUI and feed MiniMax H3 reference-to-video to produce a full music video. He argues that the hard part of AI music is writing captions and lyrics, not generating audio. He also argues that an agent with a human reviewing each step beats long chained ComfyUI graphs.

## Key points

- **Model specs.** Benji relays that Music 3 makes songs of up to five minutes in 32 kHz stereo and needs 8GB of VRAM for the official weights. ComfyUI's quantized INT8 versions run lower, with a diffusion model of about 2.5 GB. He says the architecture pairs an 8B language model, initialized from Qwen3 8B, with an eight-layer music tokenizer. Lyrics can carry tags such as intro, verse and chorus. One use he cites from his own company is background music for e-commerce video ads.
- **M3 Songwriter node.** Benji built a node that turns a rough idea, genre, vocal type, language and duration into a caption and tagged lyrics formatted for Music 3. He limits the language options to the ones he found stable, because pronunciation in other languages was unreliable. He advises reviewing the text before generating audio.
- **Leave headroom.** His 60-second demo song ran out of time at the end. He recommends setting the maximum duration to 80-90 seconds for 60 seconds of lyrics.
- **Agent-planned scenes.** For the video, Benji uses the Hermes agent with DeepSeek V4 Flash for orchestration. An MCP server handles audio understanding and transcription, and his H3 Video Prompt Enhancer skill writes the scene prompts. The agent proposed 15-second clips, and he notes that shorter cuts suit a music-video style. He then fed six scenes into MiniMax H3 using a reference image and reference audio.
- **Agentic over spaghetti.** Benji calls single, chained "meatball spaghetti" workflows the 2024 approach. He says the six clips kept character consistency, though some need regenerating when the audio falls out of sync.

## Quotes

> "in the creation of music, it's not hard to create an audio file. The hardest part is the ideas." — Benji

> "which is better than just automating the whole pipeline and at the end creating AI slop without any meaning" — Benji
