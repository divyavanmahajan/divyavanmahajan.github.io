---
title: "ComfyUI Wan 2.1 With Any Trajectory Instruction Motion Control For AI Video"
date: 2025-06-03
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=UM35z2L1XbI"
youtube: "https://www.youtube.com/watch?v=UM35z2L1XbI"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji tests ByteDance's ATI trajectory control for Wan 2.1 image-to-video in ComfyUI, finding it beats CogVideoX for guided motion but fails on complex multi-object paths."
tags: ["ati", "wan-2-1", "comfyui", "motion-control", "image-to-video"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-03-comfyui-wan-2-1-with-any-trajectory-instruction-motion-control-for-ai.md"
draft: false
---

## Thesis

Benji presents ATI (Any Trajectory Instruction) from ByteDance Research as an add-on to Wan 2.1 image-to-video that lets users draw motion paths on a still image. Running it locally through Kijai's Wan Video Wrapper, he finds it clearly better than earlier trajectory control in CogVideoX, while still unreliable when several objects must move in different ways.

## Key points

- **What ATI does.** Per Benji, drawing trajectories on one image can direct object movement, camera pans or zooms, and small details such as a waving arm. ByteDance publishes code and weights on Hugging Face, built on the Wan 2.1 I2V 14B 480p model.
- **Setup.** Benji uses Kijai's repackaged ATI model in FP8 (e4m3fn), about 17 GB, placed in the diffusion models folder, plus the newer CausVid V2 LoRA for faster generation. He stresses updating the wrapper often, since missing nodes usually mean an outdated install.
- **Workflow.** The example workflow from the wrapper's examples folder adds a WanVideo ATI Tracks node between model loader and sampler, fed by three spline editors; an optional visualisation overlays the drawn paths. Benji runs once with sampling bypassed to load a new image into the spline editors.
- **Spartan test.** A Spartan soldier thrusting a blade, the opponent's chest reacting and head tilting back worked across two seeds. Benji says the same image failed in Kling AI, possibly due to censorship, and showed no hand motion in CogVideoX. Path length controls how far and fast things move.
- **Epic fail.** A woman running across a street while her hat blows off did not work over several seeds; a simpler run with hair trailing did.

## Quotes

> "One 2.1 ATI does obviously better than Cog Video X, so there's no need to compare with the old models like that." — Benji

> "Sometimes AI can't handle complex prompts for prompt adherence." — Benji
