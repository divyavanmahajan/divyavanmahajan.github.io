---
title: "LTX 2.3 Prompt Relay Multi-Shot Advance Prompt - Turn Video Into A Dynamic Video!"
date: 2026-04-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Ni02fbF3cec"
youtube: "https://www.youtube.com/watch?v=Ni02fbF3cec"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji shows how Prompt Relay, a training-free prompt-routing method, lets LTX 2.3 in ComfyUI generate multi-shot, multi-scene video while keeping characters consistent."
tags: ["ai-video", "comfyui", "ltx-video", "prompt-engineering", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/04/2026-04-23-ltx-2-3-prompt-relay-multi-shot-advance-prompt-turn-video-into-a-dynam.md"
draft: false
---

## Thesis

Benji argues that Prompt Relay, a training-free method that routes different prompts to different time segments through temporal cross-attention, makes long multi-event video practical with local open models. Run on LTX 2.3 in ComfyUI, it lets one generation cut between scenes or camera angles with less morphing and steadier characters, without extra LoRAs or fine-tuning.

## Key points

- **How it works.** Benji explains that Prompt Relay is just a formula applied to the attention mechanism, splitting one long generation into masked segments. He contrasts it with earlier long-video attempts using Wan 2.1 and 2.2 VACE, where characters tended to morph or faces broke.
- **Global and local prompts.** The setup uses one global prompt describing the whole video plus segment (local) prompts joined by a separator character. Benji likens this to the travel prompts of AnimateDiff, with much better smoothness.
- **ComfyUI setup.** He uses Kijai's ComfyUI-PromptRelay node and its example image-to-video workflow, wiring in the LTX 2.3 distilled model, video and audio VAEs, and the Gemma 3 text encoder. Segment lengths can be set manually in frames (default total 497) or left empty for even distribution, which he prefers for three or four segments over 15-20 seconds.
- **Epsilon controls transitions.** The default epsilon from the paper is 0.001; Benji says higher values give sharper cuts between scenes and lower values softer transitions.
- **Showcases.** His tests include a selfie-style campus vlog with hard cuts between entrance, classroom and library, a smooth camera follow from computer lab to hallway, and influencer-style UGC where the character keeps the same hairstyle across a cut.
- **Automating segment prompts.** In his own variant, Qwen 3 VL reads the global story idea and first frame and writes the segment prompts, including speech lines. Benji says LTX 2.3 is strong at close-up talking shots, making the combination suited to UGC-style content.

## Quotes

> "It is a training free method that you don't need any additional fine-tuned Laura models for." — Benji

> "LTX 2.3 usually does really well with close-up shots of a character talking." — Benji
