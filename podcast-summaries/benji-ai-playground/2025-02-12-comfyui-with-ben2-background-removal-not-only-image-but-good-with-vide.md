---
title: "ComfyUI With BEN2 Background Removal - Not Only Image But Good With Video! Tutorial Video"
date: 2025-02-12
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=F3FFA3KF7nI"
youtube: "https://www.youtube.com/watch?v=F3FFA3KF7nI"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji tests BEN2 through the ComfyUI RMBG node suite and finds its aggressive edge cutting suits video background removal, while InSPyReNet or BiRefNet remain better for images."
tags: ["background-removal", "ben2", "comfyui", "segmentation", "video-editing"]
source_transcript: "benji-ai-playground/episodes/2025/02/2025-02-12-comfyui-with-ben2-background-removal-not-only-image-but-good-with-vide.md"
draft: false
---

## Thesis

Benji argues that BEN2 is a background removal model best suited to video: its sharper, more aggressive cut between foreground and background reduces flickering across frames. He runs it through the ComfyUI RMBG custom node, which bundles several removal and segmentation models, and still recommends older models for still images.

## Key points

- **Newer is not always better.** Benji notes BEN2's published benchmarks beat older models, but says specialised models still win some tasks, with BiRefNet still doing well on certain images.
- **ComfyUI RMBG instead of the official node.** The official BEN2 node only runs BEN2, so Benji uses ComfyUI RMBG, found by searching "Ben 2" in the ComfyUI Manager. It bundles InSPyReNet, BEN, BEN2, BiRefNet HR, SAM and GroundingDINO, and installs without manual pip steps.
- **Hair as the test.** Benji calls hair and fur the hardest part of background removal. On a purple-backdrop character, InSPyReNet leaves purple outlines on the hair and shoulders, while BEN2 removes more of them but drops some fine strands, which he links to its video tuning.
- **Video comparison.** On a video clip, BEN2's cut looks sharper. Benji says InSPyReNet's edges flickered in his earlier video tests. The node can also replace backgrounds with green, blue or other colours.
- **Extra segmentation.** The suite adds face, clothing and fashion segmentation with auto-downloaded models, mask blur (he uses 20 for hair) and SAM 1 with GroundingDINO. Benji says it replaces chains of Ultralytics detectors and separate Segment Anything nodes, and he may remove duplicate custom nodes.

## Quotes

> "hair or animal fur is very challenging stuff for background removal" — Benji

> "if you use it for images I would suggest you stick with inspir net or some people like to use by refnet HR this is another good one for images" — Benji
