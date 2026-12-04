---
title: "LTX 2.3 MSR V2 Update - Single Image to Multiple Scenes Workflow & Review"
date: 2026-07-25
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=EFm4z0ZF20M"
youtube: "https://www.youtube.com/watch?v=EFm4z0ZF20M"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji finds the MSR V2 LoRA for LTX 2.3 keeps outfits and style consistent across scenes from one reference image, but argues faces still need a dedicated character LoRA."
tags: ["ltx-video", "comfyui", "lora", "reference-to-video", "character-consistency"]
source_transcript: "benji-ai-playground/episodes/2026/07/2026-07-25-ltx-2-3-msr-v2-update-single-image-to-multiple-scenes-workflow-review.md"
draft: false
---

## Thesis

Benji tests version 2 of Licon Studio's Multi-Subject Reference (MSR) LoRA for LTX Video 2.3 in ComfyUI and concludes it is a clear step up from V1 for keeping outfits, accessories and tattoos consistent across many scenes generated from a single reference image. He argues, though, that reference-to-video still cannot reproduce a character's exact face, so recurring characters still call for a trained character LoRA.

## Key points

- **Drop-in upgrade.** Benji says the V1 workflow works unchanged when the LoRA file is swapped for V2. He recommends raising the frame count in the LiconMSR custom node (41, or 50-65 in newer node versions), although he got usable results at 17 frames.
- **Better consistency.** In his music-video demo, a jacket with neon light straps and tattoos on both sides of the neck stay recognisable across close-ups, far shots and an orbiting camera. Benji notes the tattoo patterns are similar rather than identical.
- **Characters that enter mid-shot.** Benji highlights that reference-to-video can introduce a character partway through a clip (for example, walking in through a door), which he says almost never works with image-to-video.
- **V1 vs V2 side by side.** With identical settings and Prompt Relay prompts, the V1 output's face drifts from the reference and looks much younger; V2 is closer to the character's age and look.
- **Faces remain the limit.** A second test with a close-up face in the Krea 2 reference image helped only a little. Benji puts outfit and style likeness at about 80% with high-precision models such as BF16, and says even frontier paid models struggle with facial identity.
- **Recommendation.** For one-off demos he relies on reference-to-video; for characters used repeatedly he advises training a character LoRA, for example with Krea 2.

## Quotes

> "By just using the MSR LoRA models, you will not be able to get that face exactly the same." — Benji

> "if you can do it for the repeating usage of a character, then consider training that character's Laura models. That is the best way to go." — Benji
