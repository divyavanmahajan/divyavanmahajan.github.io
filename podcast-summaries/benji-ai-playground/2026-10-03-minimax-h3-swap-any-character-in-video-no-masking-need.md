---
title: "MiniMax H3 Swap Any Character in Video - No Masking Need"
date: 2026-10-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=koI_VOTe0nM"
youtube: "https://www.youtube.com/watch?v=koI_VOTe0nM"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows that a MiniMax H3 Character Swap LoRA can replace a person in video from a character sheet and a one-sentence prompt, without SAM masking."
tags: ["ai-video", "comfyui", "lora", "character-swap", "minimax-h3"]
source_transcript: "benji-ai-playground/episodes/2026/10/2026-10-03-minimax-h3-swap-any-character-in-video-no-masking-need.md"
draft: false
---

## Thesis

Benji tests a Character Swap LoRA for MiniMax H3 in ComfyUI. The swap needs only three inputs: a character sheet image, a reference video and a one-sentence prompt naming the person to replace. Because MiniMax H3 is an omni model, Benji argues that the old SAM 2 or SAM 3 masking step is no longer needed. In his view, the prompt that names the target is what makes the reference mechanism work.

## Key points

- **Own prompt format.** Benji says the LoRA uses its own template ("replace only the character in the video with the character in picture one"). The only part a user needs to change is the target, such as "the man with the white shirt".
- **No masking artefacts.** Everything connects to the ReferenceToVideo node. Benji reports no blurry edges or shadow residue of the kind left by SAM masking, and says objects held in hand, such as a camera, are preserved.
- **Sampler settings.** Benji follows the author's advice to use res multistep, because he finds Euler hit-and-miss. He says the beta scheduler adds texture. He then uses a latent upscale model at 1.2x to 1.5x.
- **Action tests.** Using a character sheet made in Qwen Image 2.1, Benji swaps a walking man, a woman doing a kick and a ninja doing a backflip. He says the motion follows through.
- **Limits and extras.** Benji says the LoRA is trained for one character. Two characters work only sometimes, so he recommends swapping one at a time. If you depart from the template, extra prompts can add effects such as fire or energy around the character.

## Quotes

> "So you don't really need any masking right now." — Benji

> "The reference is how the context of the text prompts is describing which objects or elements that you are talking about" — Benji
