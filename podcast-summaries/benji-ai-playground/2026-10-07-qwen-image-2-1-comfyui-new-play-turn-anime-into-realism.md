---
title: "Qwen Image 2.1 ComfyUI New Play - Turn Anime Into Realism"
date: 2026-10-07
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=j5HUp1DJe-g"
youtube: "https://www.youtube.com/watch?v=j5HUp1DJe-g"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji combines two Qwen Image 2.1 LoRAs in ComfyUI: one turns anime or 3D characters photorealistic, and one uses a 3D mesh to re-render them from any camera angle."
tags: ["image-generation", "comfyui", "lora", "qwen-image", "image-to-3d"]
source_transcript: "benji-ai-playground/episodes/2026/10/2026-10-07-qwen-image-2-1-comfyui-new-play-turn-anime-into-realism.md"
draft: false
---

## Thesis

Benji demonstrates two LoRAs for Qwen Image 2.1 in ComfyUI. The first, Anything to Real Characters, converts anime, flat 2D or 3D characters into a realistic style. The second, AnyAngle, re-renders a character from a new camera angle using a 3D mesh. Benji argues that current image models make the realism conversion routine, and that mesh-guided angles are much more accurate than older prompt-based camera controls.

## Key points

- **Two LoRAs.** Benji says the Anything to Real Characters LoRA comes from a Hugging Face repo that also contains an Anime Consistency LoRA. He notes that AnyAngle needs extra 3D models (TripoSplat or Pixal3D) before Qwen Image produces the output.
- **Multi-pass refinement.** Because the first realism pass is not always fully realistic, Benji recommends a second sampler with more steps and higher resolution. He then uses Nvidia DLSS 5 image enhance for upscaling. In one 3D-character example, he also removes shiny skin.
- **Testing on outside images.** Benji uses a load-image-from-URL node to pull test images from Pinterest. He uses them to check whether the style transfer works beyond his own generated images.
- **TripoSplat over Pixal3D.** Benji picks the TripoSplat Gaussian splat model because the ComfyUI blueprint is built almost entirely from native nodes, including background removal. He says Pixal3D takes more configuration work.
- **Workflow tip.** Benji runs the 3D stage alone first and rotates the mesh to the desired angle. Only then does he enable the image groups, so he does not have to regenerate images for each angle. His example is a realistic character from The Last of Us.

## Quotes

> "There is really no trick to be called the secret of that." — Benji

> "But that one, compared with what you have using the 3D models, the mesh output is just another level of camera accuracy." — Benji
