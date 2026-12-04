---
title: "Step Audio EditX - This Open-Source AI Voice Sounds Too Human!"
date: 2025-11-17
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=MQqEk2b2b-A"
youtube: "https://www.youtube.com/watch?v=MQqEk2b2b-A"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji tests StepFun's open-source Step-Audio-EditX in ComfyUI: clone a voice first, then layer emotion and style edits, and feed the result into Wan 2.2 S2V and InfiniteTalk avatars."
tags: ["text-to-speech", "voice-cloning", "comfyui", "open-source-models", "talking-avatars"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-17-step-audio-editx-this-open-source-ai-voice-sounds-too-human.md"
draft: false
---

## Thesis

Benji argues that Step-Audio-EditX from StepFun AI is one of the better open-source voice models you can run locally. Its key idea, as he presents it, is a two-step process: clone a voice from a short reference clip, then apply emotion or speaking-style edits on top. He shows that the output can drive lip-synced talking-avatar videos.

## Key points

- **Small, language-model based.** Benji describes the model as about 4 billion parameters and roughly 8 GB on disk (the repo lists it as 3B), including a dedicated audio tokenizer. He says it uses a language model to handle audio rather than only a traditional encoder-decoder, which lets it add emotional and expressive vocal qualities.
- **Features.** He highlights zero-shot voice cloning, emotional editing and speaking styles such as whispering, and says the emotion does not go over the top.
- **Local setup in ComfyUI.** Benji clones the custom node, installs requirements in a conda environment, and places the main model and the Step-Audio tokenizer in two subfolders under the ComfyUI models directory. Both are required.
- **Clone then edit.** His workflow transcribes the reference audio, feeds the transcript into the clone node, then routes the result into an edit node (emotion, speaking style, speed). Edit nodes can be chained. He notes the custom node hardcodes temperature to 0.7 and that long-form chunking handles scripts beyond 2,000 characters, but not unlimited length.
- **Avatar integration.** He adds the audio to a Wan 2.2 S2V workflow (BF16, or GGUF on low VRAM) and advises against LightX2V with S2V because it blurs the character; he suggests about 25 steps. He also feeds the audio into InfiniteTalk for lip-syncing, rendering at 480 and interpolating 16 fps to 32 fps.

## Quotes

> "Now, I've tried this out myself and it doesn't go too over the top. It actually sounds pretty natural, like real conversational speech." — Benji

> "It's definitely one of the better local AI voices I've tried." — Benji
