---
title: "ComfyUI LTX 2.3 AI Video Dialogue Solved With Multi-Character Consistency And Speech"
date: 2026-05-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=RY4VJ2exMj4"
youtube: "https://www.youtube.com/watch?v=RY4VJ2exMj4"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji shows that LTX 2.3's Dual Character IC-LoRA, combined with Prompt Relay and LTX2-NAG, produces multi-shot dialogue scenes where two consistent characters speak one at a time without subtitle artefacts."
tags: ["ai-video", "comfyui", "ltx-video", "lora", "character-consistency"]
source_transcript: "benji-ai-playground/episodes/2026/05/2026-05-23-comfyui-ltx-2-3-ai-video-dialogue-solved-with-multi-character-consiste.md"
draft: false
---

## Thesis

Benji argues that multi-character dialogue, one of the harder problems in local AI video, becomes workable in ComfyUI with the LTX 2.3 Dual Character IC-LoRA. On its own the LoRA tends to burn gibberish subtitles into the frame and gives weak camera control, so he pairs it with Prompt Relay for multi-shot direction and LTX2-NAG negative conditioning to keep the output clean.

## Key points

- **The subtitle problem.** Benji shows that when a prompt carries too many speech lines, the Dual Character LoRA reads them as subtitles and renders garbled on-screen text, especially when stacked with other LoRAs.
- **LoRA stack.** He runs the Dual Character IC-LoRA at strengths between 0.5 and 1.0 without problems, alongside VBVR for video reasoning and OmniNFT for audio-video consistency, plus distilled LoRAs for fewer sampling steps.
- **Reference images first.** Backgrounds (such as an elevator rising up a tower) and white-background characters come from Z-Image Turbo; a Flux 2 image-reference setup combines two characters and one background into a start keyframe, which is then upscaled.
- **Prompt format and Prompt Relay.** Following the Hugging Face model page, the global prompt defines the scene and names each character, then each camera shot gets its own dialogue and action. Benji says this gives more precision per shot than LTX alone; his test used three shots.
- **NAG removes text.** In his tests the plain zero-conditioning path kept producing subtitles, while LTX2-NAG suppressed captions, watermarks and stray text.
- **Length and seeds.** Because the LoRA was trained on 5-second clips, Benji compared 10- and 15-second outputs; results vary by seed, so he treats it as trial and error. He prefers native ComfyUI nodes over pre-made custom nodes so the logic stays transferable.

## Quotes

> "It won't have all the characters mouths moving like uh those lip sync talking avatar frameworks we've seen before." — Benji

> "I'd rather use as many native nodes as I can and focus on the logic behind it. That's what really matters." — Benji
