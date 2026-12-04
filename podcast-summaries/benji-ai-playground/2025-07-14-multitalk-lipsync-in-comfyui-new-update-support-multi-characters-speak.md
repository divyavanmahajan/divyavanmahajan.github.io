---
title: "MultiTalk Lipsync in ComfyUI - New Update Support Multi-Characters Speaking Workflow"
date: 2025-07-14
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=tDz8wEUoGnI"
youtube: "https://www.youtube.com/watch?v=tDz8wEUoGnI"
duration_min: 20
hosts: ["Benji"]
guests: []
description: "Benji builds a multi-speaker AI podcast pipeline in ComfyUI with Ollama, Chatterbox dialogue TTS and MultiTalk on Wan 2.1, and finds the visuals smooth but the lip sync unreliable."
tags: ["lip-sync", "comfyui", "talking-avatars", "text-to-speech", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-14-multitalk-lipsync-in-comfyui-new-update-support-multi-characters-speak.md"
draft: false
---

## Thesis

Benji demonstrates a ComfyUI workflow, adapted from his friend Manu Le's "Ultimate Talking Avatar", that turns a topic into a two-person AI podcast video. A local LLM writes the script, Chatterbox voices it and MultiTalk animates the hosts. His conclusion is that the result looks natural with the sound off, but MultiTalk often fails to match each voice to the right character.

## Key points

- **New Wan Video Wrapper update.** Benji says the latest Wan Video Wrapper release supports multiple audio inputs for MultiTalk, with up to four speakers, and adds GGUF loading.
- **Script and voices.** Benji uses Ollama with Llama 4 Scout to write a back-and-forth script between speaker A and speaker B. A forked Chatterbox dialogue TTS node clones voices from reference clips (12 seconds for one speaker, about a minute for the other). It splits text into sentence chunks to get around Chatterbox's 1,000-step limit; Benji says he has generated over 20 minutes this way.
- **Speaker separation.** A speaker diarization node splits the mixed audio into one track per voice. Segment Anything creates a separate mask for each person in the image.
- **Cost of length.** Using context options with 81-frame chunks, a 60-second, 1,500-frame video took about 19 minutes to generate. Benji suggests finding something else to do while it runs.
- **Sync problems.** In Benji's tests, the silent character sometimes moves their mouth or overreacts, and both people can appear to talk at once. He proposes an explicit mapping from each mask to its audio track, similar to the character tagging in commercial tools such as Kling and Runway.

## Quotes

> "It doesn't always clearly identify which character is speaking and who should stop moving their facial expressions." — Benji

> "mask one handles only audio input one and mask two handles only audio input two" — Benji
