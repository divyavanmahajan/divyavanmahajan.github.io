---
title: "InfiniteTalk in ComfyUI Tutorial – The Next Level of AI Talking Avatar!"
date: 2025-08-22
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=6MS-KAnvTBg"
youtube: "https://www.youtube.com/watch?v=6MS-KAnvTBg"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji sets up MeiGen-AI's InfiniteTalk in ComfyUI via the Wan Video Wrapper and finds it produces long, audio-driven talking avatars with fewer glitches than MultiTalk."
tags: ["infinitetalk", "talking-avatar", "lip-sync", "comfyui", "text-to-speech"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-22-infinitetalk-in-comfyui-tutorial-the-next-level-of-ai-talking-avatar.md"
draft: false
---

## Thesis

Benji tests InfiniteTalk, the audio-driven talking avatar framework from the MeiGen-AI team behind MultiTalk. Its main feature is video of unlimited length, limited only by local RAM and VRAM. In his tests it animates the whole portrait, not just the lips, and he calls it the best-performing open-source option for portrait animation at the time of recording.

## Key points

- **Setup.** Benji says existing users only need to update Kijai's Wan Video Wrapper custom nodes. The ComfyUI folder of the official Hugging Face repository has two models, InfiniteTalk Single and InfiniteTalk Multi. These go in the diffusion models folder and load through the renamed MultiTalk/InfiniteTalk loader node.
- **Base workflow.** The example workflow uses the Wan 2.1 14B image-to-video model as safetensors or a GGUF quantised version, plus the LightX2V LoRA so fewer sampling steps are needed. Benji uses four steps and 480p by default because some viewers had trouble running 720p.
- **Text-to-speech front end.** Benji's own workflow can generate a script with Ollama or take typed text. It then clones a reference voice with the ChatterBox SRT Voice nodes, because he found the original Chatterbox project broken on current ComfyUI. The audio length sets the video length, about 52 seconds in his retail example.
- **Quality versus MultiTalk.** Benji reports no broken arms or overreactions across the full clip, with natural head turns and body language. Fast eye blinking and flicker remain. He reduces them with frame interpolation to double the FPS and suggests upscaling may help further.
- **How long video works.** Sampling runs in chunks. Benji sets 81 frames per chunk with 25 overlapping motion frames carried into the next chunk, and says this overlap keeps the animation smooth.

## Quotes

> "It can generate videos of infinite length. That means we're not stuck with just 10 or 15 seconds anymore." — Benji

> "I should mention this isn't just about moving lips anymore. The whole portrait gets animated." — Benji
