---
title: "Z-Image Turbo ControlNet Inpaint in ComfyUI Just Leveled Up AI Image Generation!"
date: 2025-12-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=S3PKN2xW0YA"
youtube: "https://www.youtube.com/watch?v=S3PKN2xW0YA"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji demonstrates inpainting with Z-Image Turbo Fun ControlNet Union 2.0 in ComfyUI and compares three upscaling routes, preferring multiple sampling passes for realistic images."
tags: ["inpainting", "comfyui", "controlnet", "image-upscaling", "z-image"]
source_transcript: "benji-ai-playground/episodes/2025/12/2025-12-19-z-image-turbo-controlnet-inpaint-in-comfyui-just-leveled-up-ai-image-g.md"
draft: false
---

## Thesis

Benji shows that Alibaba PAI's Z-Image Turbo Fun ControlNet Union 2.0, supported by a recent ComfyUI update, can also inpaint. He then compares three ways to upscale the result. For realistic images, he prefers gradual multi-pass sampling over single-step upscalers because it keeps the original look of the image.

## Key points

- **Update first.** The new Z-Image Fun ControlNet node requires a git pull of ComfyUI and a reinstall of the requirements. Users need the 2.0 model, not 1.0. Benji notes that a 2.1 release, which claims faster generation, appeared a day earlier.
- **Inpainting setup.** He masks a region (here, just the face) in the mask editor, feeds the image and mask into the node, and passes an empty latent of the right size to the KSampler so the model fills in the blank.
- **Second sampling pass.** Upscaling the output by 1.5x and resampling at 0.5 denoise with the base model and LoRA, without the ControlNet, adds detail to the face and background. Benji says the skin looks more human and less plastic.
- **Ultimate SD Upscale.** Benji likes this older Stable Diffusion-era node for its flexibility, such as adding LoRAs or picking an upscale model. He uses RealESRGAN 4x but notes the output can look oversharpened.
- **SeedVR2.** Set to 4K, SeedVR2 stays closer to the input image but strengthens skin texture, wrinkles and noise. Benji says Ultimate SD Upscale smooths skin but can reintroduce artifacts, and suits anime, 3D or fantasy styles better.
- **Verdict.** Benji says there is no single best upscaler. For realistic work, he would rather stack sampling groups to reach 4K gradually.

## Quotes

> "There's no exact answer for what the best upscale model is. It really depends on what you're looking for in your upscaled image." — Benji

> "Multiple sampling is I think more preferable for me with this kind of realistic image style." — Benji
