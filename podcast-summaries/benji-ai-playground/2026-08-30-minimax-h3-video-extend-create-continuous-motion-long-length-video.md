---
title: "MiniMax H3 Video Extend — Create Continuous Motion Long Length Video"
date: 2026-08-30
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=ttz62U4XRsg"
youtube: "https://www.youtube.com/watch?v=ttz62U4XRsg"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji chains MiniMax H3 clips by passing each segment's latent into the next, keeping motion and environments continuous across multi-shot scenes, and builds the same mechanism into his Calliope studio."
tags: ["ai-video", "comfyui", "minimax-h3", "video-extension", "agentic-workflows"]
source_transcript: "benji-ai-playground/episodes/2026/08/2026-08-30-minimax-h3-video-extend-create-continuous-motion-long-length-video.md"
draft: false
---

## Thesis

Benji argues that long AI video is still, at heart, a loop: each new MiniMax H3 segment takes the context latent of the previous one, so motion, characters and backgrounds carry across clips. He is less interested in steady single-shot extensions than in multi-camera scenes that stay coherent, and he treats each ComfyUI workflow as one callable feature in a larger pipeline.

## Key points

- **The extend node.** Benji uses ComfyUI-MiniMax-H3-Extend, a custom node by community member Kate (kat3ri), which feeds the previous video's latent into the next generation; he forked it with small experimental changes. He says many other extend nodes were overcomplicated or limited to first/last-frame generation.
- **Workflow wiring.** The first segment uses native reference-to-video nodes; later segments use the extend conditioning with two character-sheet references and an audio reference so sound stays consistent. To add segments he duplicates the node group and points each input at the previous segment's latent output rather than files saved to disk.
- **Resolution and stitching.** He tests at 480p, then 0.8 megapixels (1,216 by 672), with 12-second segments, and trims about the first second of each extension to remove overlapping frames. A four-segment zombie-fight demo keeps the same environment across different camera angles.
- **Upscaling and agents.** Benji suggests a second-stage latent upscale for higher resolution and keeping generation and extension as separate workflows so they can be called through the ComfyUI API or MCP.
- **Calliope.** His open-source video studio now has a "continue from previous video" toggle that uses the imported extend workflow, character/item/environment sheets and MiniMax H3 prompt generation from natural language; he demos a rooftop scene continuing from a close-up.

## Quotes

> "And today, the new shiny objects, so-called AI agent in 2026, it is basically a loop too." — Benji

> "The way I look at workflows now, each one is just one feature, one function that I can call in a system." — Benji
