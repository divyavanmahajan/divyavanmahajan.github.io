---
title: "Wan2.2 VACE Fun Released! Tutorial Guide Update To Your VACE Workflows"
date: 2025-09-14
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=hTZfTj5wIiY"
youtube: "https://www.youtube.com/watch?v=hTZfTj5wIiY"
duration_min: 20
hosts: ["Benji"]
guests: []
description: "Benji tests Alibaba PAI's Wan2.2 VACE Fun 14B in ComfyUI and finds much better reference fidelity and lighting than Wan 2.1 VACE, at a higher VRAM cost."
tags: ["wan-video", "vace", "comfyui", "ai-video", "controlnet", "gguf"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-14-wan2-2-vace-fun-released-tutorial-guide-update-to-your-vace-workflows.md"
draft: false
---

## Thesis

Benji walks through the new Wan2.2 VACE Fun A14B models from Alibaba PAI, an all-in-one video creation and editing framework built on the Wan 2.2 text-to-video base. He shows how to load them on different hardware budgets and runs four workflows. His verdict: it is still a preview model, but it keeps reference details far better than Wan 2.1 VACE, though it needs more VRAM.

## Key points

- **Three ways to load it.** Benji says the full Alibaba PAI high- and low-noise files are about 34 GB each. Kijai's WanVideo_comfy repo offers roughly 6 GB VACE modules that attach to the Wan 2.2 text-to-video model. Q8 and Q4 GGUF versions go smaller still, with a Q4 pair at about 1 GB, at some cost to quality.
- **Reference-to-video.** Using a demon queen character with a white background, a three-KSampler setup and the LightX2V LoRA, Benji reports that horns, jewellery, leather texture and hairstyle carry through. Eyes stay sharp at 480p, where Wan 2.1 VACE often blurred them. He also says colour matching between frames no longer needs a fix.
- **Start and end frames.** A 720p, 81-frame run with eight steps split evenly between high and low noise produces a far-to-close camera zoom. Benji found shift 5 better than 8 or 10, which he says were too jumpy.
- **Mask editing with pose.** To swap a character, he combines a segmentation mask with DWPose from an Instagram clip. He says the hands stay coherent and the outfit matches the reference, though a tight mask made a crown morph.
- **WanVideoWrapper route.** Kijai's wrapper offers the same three inputs (frames, reference image, mask). Benji suggests trying UniPC or DPM++ SDE with beta scheduling, and a sigma-based step split around 0.875 to 0.9. He highlights new shadows and lighting on the character as an improvement over Wan 2.1 VACE.

## Quotes

> "This time huge improvement. No blur on the eyes even at small resolution." — Benji

> "It's still kind of a preview model, I think, but it's improved a ton in quality and it has attention to reference objects." — Benji
