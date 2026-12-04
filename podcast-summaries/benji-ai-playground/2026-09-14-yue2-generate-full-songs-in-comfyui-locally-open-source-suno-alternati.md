---
title: "YuE2 Generate Full Songs In ComfyUI Locally - Open Source Suno Alternative"
date: 2026-09-14
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=kzTo8pLUKJY"
youtube: "https://www.youtube.com/watch?v=kzTo8pLUKJY"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji presents YuE2 as a local, open-source Suno alternative whose editable ABC-notation score lets users change melody and key before generating full songs in ComfyUI."
tags: ["ai-music", "comfyui", "open-source-models", "music-generation", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/09/2026-09-14-yue2-generate-full-songs-in-comfyui-locally-open-source-suno-alternati.md"
draft: false
---

## Thesis

Benji presents YuE2, an open-source music model of about 3.6 billion parameters, as a local alternative to Suno and Udio. In his view, its main difference is that it plans a song as an ABC-notation score before rendering audio, so users can edit the melody, chords or key and regenerate. His ComfyUI workflow puts that score between the planning and audio-generation steps so it can be edited.

## Key points

- **Benchmark claims.** Benji reports that YuE2 scored 6.96 on the WildSong benchmark, ahead of Suno V5 (6.87) and V6 (6.56). He describes those as the best proprietary music models.
- **Capabilities and hardware.** According to Benji, it generates full songs with vocals and accompaniment together in English, Mandarin, Japanese and Korean, in 48 kHz stereo. A 3.6-minute song takes about 71 seconds on an RTX 4090. The official model needs 24 GB of VRAM, while a GGUF quantisation from audio-cpp runs in 8-9 GB, enough for a 4070 or 3080.
- **ComfyUI setup.** Only two files are needed: an audio encoder of 1.3 GB and a checkpoint that combines the text and diffusion models. Benji notes that the int8 checkpoint is under 4 GB. A "generate ABC" node writes the score, which is the slowest step, and a "generate music" node takes style, lyrics and the score.
- **Editing the score.** Benji suggests rolling random seeds on the ABC node until a plan appeals, then pasting the score into a native multi-line text node to edit it. He changed a K-pop track from F minor to C minor and got a clearly different song from the same lyrics. He compares this to artists writing notation before recording.
- **Audio reference mode.** A switch sends reference audio through SheetSage 2 transcription instead of the ABC generator. Benji finds the output follows the reference far more closely than random scores. He also suggests pairing the songs with MiniMax H3 or LTX for music videos.

## Quotes

> "That's a level of control you don't get anywhere else." — Benji

> "Sometimes the simplest thing is the most effective." — Benji
