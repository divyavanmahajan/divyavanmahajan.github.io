---
title: "Wan 2.2 Animate In ComfyUI Using WanVideoWrapper - Tutorial And Usage Examples"
date: 2025-09-21
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=lXS5ZdCcnuo"
youtube: "https://www.youtube.com/watch?v=lXS5ZdCcnuo"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji walks through running Wan 2.2 Animate locally with Kijai's WanVideoWrapper, explaining the WanVideo Animate node's inputs, frame windows, masking and LoRA pairing for character animation."
tags: ["wan-animate", "comfyui", "character-animation", "ai-video", "lora"]
source_transcript: "benji-ai-playground/episodes/2025/09/2025-09-21-wan-2-2-animate-in-comfyui-using-wanvideowrapper-tutorial-and-usage-ex.md"
draft: false
---

## Thesis

Benji argues that Wan 2.2 Animate, now runnable in ComfyUI through Kijai's WanVideoWrapper, is a large quality step over earlier local tools such as AnimateDiff and Wan 2.1 VACE. Once you understand how the reference, pose, face, background and mask inputs flow into the new WanVideo Animate node, he says, the same workflow covers character swapping, full character animation and expression transfer.

## Key points

- **Setup and model choice.** Benji installs the latest WanVideoWrapper into the custom nodes folder and runs its requirements. He recommends the FP8 scaled model (E4M3FN for newer GPUs, E5 for older cards such as some Nvidia 30 series) over the BF16 file, which needs far more VRAM. GGUF Q8 and Q4 files also exist; he says Q8 is close to FP8 quality but has not tested GGUF himself.
- **Image-to-video base.** Because Wan 2.2 Animate is built on an image-to-video model, it uses CLIP Vision on the reference image, and any LoRA compatible with Wan 2.2 image-to-video can be added. Benji uses the LightX2V LoRA for low step counts and suggests a character LoRA for stronger identity consistency.
- **Masking.** The Points Editor segments the subject with green (Shift+left click) and red (Shift+right click) dots. Benji advises growing the mask with some margin and keeping it blocky.
- **Frame windows.** Long videos are processed in windows of 77 or 81 frames. In his 81-frame test, the first 77-frame batch took 42 seconds, and the leftover frames triggered a second full batch that invented extra motion, so he recommends matching the frame count to the reference video.
- **Use cases.** Using only reference, pose and face images, Benji animates characters into new scenes, transfers a talk-show host's expressions to an anime character and reproduces a TikTok-style dance. He highlights correctly repeated accessories and a shadow that matches the light direction.

## Quotes

> "This isn't just masking a character. It's full character animation driven by the reference video." — Benji

> "if you need more detailed character consistency, I'd suggest adding a character Laura in the model section." — Benji
