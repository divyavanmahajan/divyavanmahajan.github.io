---
title: "ReCamMaster Wan 2.1 In ComfyUI - Re-capture Video With Novel Camera Trajectories Using AI"
date: 2025-04-14
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=uP0x0hinSTU"
youtube: "https://www.youtube.com/watch?v=uP0x0hinSTU"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji shows how ReCamMaster, plugged into Wan 2.1 in ComfyUI, re-renders existing static footage with new camera moves such as arcs, tilts, pans and zooms."
tags: ["comfyui", "ai-video", "camera-motion", "wan-2-1", "video-to-video"]
source_transcript: "benji-ai-playground/episodes/2025/04/2025-04-14-recammaster-wan-2-1-in-comfyui-re-capture-video-with-novel-camera-traj.md"
draft: false
---

## Thesis

Benji demonstrates ReCamMaster, an open-source framework from Kuaishou, the company behind Kling. It plugs into Wan 2.1 and re-captures an existing video along a new camera path. He argues that this goes beyond the basic camera prompts of earlier image-to-video models. In his view, it makes static shots more dynamic, matching the constant camera movement found in films.

## Key points

- **What it does.** Benji says ReCamMaster takes a real or AI-generated source video and synthesizes it from new trajectories. These include arcs, upward and downward transits, pans left and right, tilts and zooms. Kuaishou released both the inference and the training code.
- **Model files.** Benji says either works: the original ReCamMaster checkpoint from KwaiVGI or Kijai's repackaged 1.3B safetensors version. Both go in the diffusion_models folder, and Kijai's repository also has the text encoder and VAE.
- **Workflow.** The latest ComfyUI-WanVideoWrapper adds two ReCamMaster nodes. A camera pose visualizer graphs the path and passes it through the image embeds to the Wan video sampler. All trajectories are in a dropdown menu, so no extra files are needed. Florence 2 auto-captions the source clip to produce the prompt.
- **Best inputs.** Benji says static, locked-off shots work best, because the new motion is more obvious. He tested stock footage and an AI-generated live-streamer clip in portrait orientation, applying an arc-left move. He reminds viewers to resize the input, since full-HD frames exceed the VRAM Wan 2.1 can handle.
- **Speed.** Benji reports about 2 minutes of sampling plus 49 seconds of VAE decoding per clip on his Nvidia PC.

## Quotes

> "Recam Master works best with static stay still video shots like this." — Benji

> "Basically, Recam Master does exactly what it's supposed to do." — Benji
