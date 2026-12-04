---
title: "ComfyUI With Wan 2.1 Fun Control - Video2Video With ControlNet Finally For AI Video!"
date: 2025-03-28
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=YiVkevHuXIU"
youtube: "https://www.youtube.com/watch?v=YiVkevHuXIU"
duration_min: 33
hosts: ["Benji"]
guests: []
description: "Benji builds a ComfyUI video-to-video workflow with Alibaba PAI's Wan 2.1 Fun Control, arguing it keeps styles more consistent across shots than AnimateDiff-era methods."
tags: ["ai-video", "comfyui", "controlnet", "video-to-video", "wan-2-1"]
source_transcript: "benji-ai-playground/episodes/2025/03/2025-03-28-comfyui-with-wan-2-1-fun-control-video2video-with-controlnet-finally-f.md"
draft: false
---

## Thesis

Benji walks through Alibaba PAI's Wan 2.1 Fun Control model, now native in ComfyUI, which brings ControlNet-style motion guidance to video. His argument is that a Flux-restyled first frame plus pose or line-art control gives more consistent characters and backgrounds than the older AnimateDiff and IP-Adapter approach, because the diffusion transformer holds one style through the whole clip.

## Key points

- **The models.** Benji explains that Wan 2.1 Fun comes in Inpaint and Control variants; Control supports Canny, depth, pose and line art. He uses the 1.3B Control model as more consumer-PC friendly, noting the 14B version for users with more VRAM. Only the diffusion model file is new; the existing Wan 2.1 VAE and UMT5-XXL text encoder are reused.
- **Updating ComfyUI.** He recommends updating with `git pull` from the command line rather than the ComfyUI Manager's update button, which he says has problems with core files. The update adds the native Wan Fun Control to Video node and a native skip layer guidance node.
- **First-frame restyle.** His workflow takes the reference video's first frame, restyles it with Flux (Union Pro ControlNet, a character LoRA, a turbo LoRA for speed) and feeds it as the start image, since a start image with a different pose makes mimicry harder.
- **Memory management.** He clears cache and unloads models after the Flux step, warning that Flux and Wan 2.1 together in one workflow can run out of memory on many machines.
- **Control trade-offs.** Benji finds that combining line art and DWPose follows the source closely, while DWPose alone allows more creative freedom, such as adding wings to a demon character or more dress movement.
- **Refinement.** A second pass upscales frames 1.5x and adds 30 sampling steps with a tile LoRA, plus CFG-Zero Star and skip layer guidance (he typically uses 10 for the layers). He says faces still need post-production.

## Quotes

> "So it will be having less creativity when we use more control net into our video generation." — Benji

> "Diffusion transformer models running locally, especially on local PCs, require us to handle our memory usage in our workflow." — Benji
