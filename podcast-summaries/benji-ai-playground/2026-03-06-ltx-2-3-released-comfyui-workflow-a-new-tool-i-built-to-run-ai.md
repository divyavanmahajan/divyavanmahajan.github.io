---
title: "LTX 2.3 Released - ComfyUI Workflow & A New Tool I Built To Run AI😃😃😃"
date: 2026-03-06
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=IpDTneyFC1o"
youtube: "https://www.youtube.com/watch?v=IpDTneyFC1o"
duration_min: 26
hosts: ["Benji"]
guests: []
description: "Benji tests Lightricks' LTX 2.3 in ComfyUI and finds better camera dynamics and detail than LTX 2.0, but weak motion coherence that demands precise prompts; he also demos his Muse Studio app."
tags: ["ai-video", "comfyui", "ltx-video", "local-ai", "quantization"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-06-ltx-2-3-released-comfyui-workflow-a-new-tool-i-built-to-run-ai.md"
draft: false
---

## Thesis

Benji walks through the LTX 2.3 video model in ComfyUI and concludes that it improves on LTX 2.0 in camera dynamics and texture detail, while motion coherence still lags and vague prompts give poor results. The second half of the video introduces Muse Studio, an open-source web app he built to drive ComfyUI workflows for story-based video production.

## Key points

- **Bigger model, new upscalers.** Benji notes that LTX 2.3 has 22 billion parameters versus 19B for LTX 2.0. Alongside the 2x upscaler there is now a 1.5x upscaler and a temporal upscaler for higher frame-rate pipelines, which he says the official site puts at up to 50 fps.
- **Unified control LoRA, not yet usable.** The GitHub repo lists one IC LoRA that merges pose, canny and depth control, plus an inpainting LoRA whose link returned a 404 at recording time, so only the base features could be tested.
- **Quantization advice.** Benji calls the official FP8 checkpoint, at about 29 GB, still too heavy for consumer GPUs and recommends a GGUF Q8 build from Unsloth or QuantStack instead, loaded through the ComfyUI-GGUF nodes. He tested down to Q2.
- **How the template works.** The official ComfyUI 0.16 template uses Gemma 3 as a prompt enhancer and two-stage sampling: half resolution first, then upscaling with the distilled LoRA. Dimensions must be multiples of 32 plus 1 and frame counts multiples of 8 plus 1; clips cap at 20 seconds. He recommends tiled VAE decoding because decoding is slower in 2.3.
- **Test results.** Fantasy image-to-video clips showed more cinematic camera motion than 2.0, but endings that made no narrative sense. Native lip sync with custom audio worked well in a talking-head test.
- **Muse Studio.** Benji's app uses a local or cloud LLM (Qwen 3.5 9B on Ollama in his setup) to draft a story, split it into scenes, and send keyframe and video jobs to imported ComfyUI API workflows on a Kanban board. He says it took about two weeks of evening vibe coding.

## Quotes

> "If you're lazy with vague descriptions, LTX won't magically deliver what you imagine. So, be specific, guide the AI, and enjoy the progress." — Benji

> "This whole system took me about 2 weeks of spare time coding, mostly evenings after dinner." — Benji
