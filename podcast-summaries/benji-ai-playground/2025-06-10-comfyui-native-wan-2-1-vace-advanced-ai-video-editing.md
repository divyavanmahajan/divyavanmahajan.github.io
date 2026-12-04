---
title: "ComfyUI Native Wan 2.1 VACE Advanced AI Video Editing"
date: 2025-06-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=XTYwSht6n9Y"
youtube: "https://www.youtube.com/watch?v=XTYwSht6n9Y"
duration_min: 17
hosts: ["Benji"]
guests: []
description: "Benji builds a ComfyUI native-node workflow that chains several Wan 2.1 VACE nodes for pose, depth and mask control, then uses it for character, background and face swaps."
tags: ["wan-2-1", "comfyui", "ai-video", "video-editing", "controlnet"]
source_transcript: "benji-ai-playground/episodes/2025/06/2025-06-10-comfyui-native-wan-2-1-vace-advanced-ai-video-editing.md"
draft: false
---

## Thesis

Benji shows that ComfyUI's native nodes are enough for advanced Wan 2.1 VACE video editing. His workflow stacks several VACE conditioning nodes, each fed by a different control, and switches them on or off per task. He argues that the same graph can restyle a whole scene, swap a character or background, or replace a face, as long as you understand what each VACE input does.

## Key points

- **Chained VACE nodes.** Benji connects three VACE-to-video nodes in series, like stacking ControlNets in AnimateDiff. The first two take DW Pose and DepthAnything V2 preprocessor output as control videos, and the third handles masking. Each node also accepts a control mask and a reference image.
- **Masking choices.** He uses text-prompted Segment Anything for simplicity and mentions SAM 2.1 Large with the KJ Nodes point editor as an alternative. The mask output targets the character, and the inverted mask targets the background.
- **Bypassing safely.** When a VACE node is bypassed, Benji says you must reconnect the latent and trim-latent outputs from the last active node to the KSampler, or the run fails. A fast group bypass lets you preview control and mask outputs before spending GPU time on sampling.
- **Examples.** These include a robot replacing a basketball player, a boxing ring swapped for a volcanic backdrop, and a snowy mountain drive restyled as an eruption. In the drive example, Benji compares control strength 0.8, which follows the source footage closely, with 0.25, which keeps the motion but loses most of the original trees.
- **Speed vs quality.** He says the CausVid LoRA is fine for proof-of-concept runs but doesn't improve quality. For final output he recommends turning it off and raising the step count.
- **Face swap.** For a close-up of a man talking in a coffee shop, Benji keeps depth low, sets DW Pose to around 50-60% (lower if you want the model to vary the expressions) and uses 15 steps.

## Quotes

> "There's no one answer to say this is black and white." — Benji

> "it's quite amazing that just after one year of AI video development we can have pretty nice generated results locally." — Benji
