---
title: "ComfyUI With SAM 3.1 Segmentation Native Support! No Custom Nodes"
date: 2026-04-27
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=b5aGCaYBtCU"
youtube: "https://www.youtube.com/watch?v=b5aGCaYBtCU"
duration_min: 10
hosts: ["Benji"]
guests: []
description: "Benji shows that SAM 3.1 now runs natively in ComfyUI, covering text-prompted image segmentation, ID-based video tracking and a character swap with the LTX inpainting LoRA."
tags: ["comfyui", "segmentation", "video-editing", "inpainting", "object-tracking"]
source_transcript: "benji-ai-playground/episodes/2026/04/2026-04-27-comfyui-with-sam-3-1-segmentation-native-support-no-custom-nodes.md"
draft: false
---

## Thesis

Benji walks through the SAM 3.1 segmentation model, now built into ComfyUI as native nodes, so no custom nodes are needed. He argues its main strength is video: detecting objects with natural language, tracking them across frames and isolating individual people by ID. He then swaps it into an existing reference-to-video inpainting workflow for LTX.

## Key points

- **Setup.** Download the SAM 3.1 FP16 model from the Comfy-Org Hugging Face repo or the ComfyUI manager into the checkpoints folder and update ComfyUI (he runs 0.19.3). Native nodes appear in search without a custom-node label, which is how Benji tells them apart from older SAM nodes.
- **Text-prompted image segmentation.** The SAM 3 Detect node takes plain text such as jeans and a pair of shoes and returns a mask and a bounding box. Benji notes it can miss objects on the first try, so he previews with the bounding box before using the mask downstream.
- **Video tracking by ID.** He runs Detect on the first frame with the one-word prompt human, then feeds that mask into the video tracking node, rather than relying on tracking alone. On a crowded LTX 2.3 scene each person gets an ID and confidence score (93 for a clear foreground figure). Entering IDs 0 and 12 in the Track to Mask node isolates just two characters.
- **Invert mask.** Inverting the mask selects everything except the characters, which Benji uses for background replacement.
- **Character swap results.** Replacing the custom SAM node in the LTX reference-to-video inpainting LoRA workflow works, but results are mixed. Because the LoRA has no ControlNet, a robot's side flip did not hold up. Benji says larger 1:1 reference images transfer clothing and detail much better than characters squeezed into 16:9.

## Quotes

> "Now, I'll be honest, just relying on the video tracks alone, without an initial mask, can be a bit hit or miss on accuracy." — Benji

> "So yeah, using the right reference image makes a huge difference." — Benji
