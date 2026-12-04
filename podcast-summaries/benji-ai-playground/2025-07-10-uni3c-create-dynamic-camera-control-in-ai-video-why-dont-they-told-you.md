---
title: "Uni3C Create Dynamic Camera Control In AI Video - Why Don't They Told You This?"
date: 2025-07-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=b69Qs0wvaFE"
youtube: "https://www.youtube.com/watch?v=b69Qs0wvaFE"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji shows the Uni3C ControlNet on its own in Wan 2.1 image-to-video, using a reference clip to drive multi-directional camera motion instead of static or one-way pans."
tags: ["uni3c", "camera-control", "wan-2-1", "comfyui", "ai-video"]
source_transcript: "benji-ai-playground/episodes/2025/07/2025-07-10-uni3c-create-dynamic-camera-control-in-ai-video-why-dont-they-told-you.md"
draft: false
---

## Thesis

Benji argues that Uni3C, Alibaba DAMO Academy's camera and human motion control model, deserves use as a standalone ControlNet rather than only as a helper inside MultiTalk. Fed a reference video, it lets a Wan 2.1 image-to-video clip copy that clip's camera movement, which he says gives far livelier results than the static or single-direction motion that image-to-video usually produces.

## Key points

- **What Uni3C does.** Benji explains that Uni3C takes another video or 3D object as a guide for camera and character motion. He stresses it is mainly about camera control, not pose transfer like DWPose or line-art ControlNets.
- **Setup in ComfyUI.** He runs it through Kijai's WanVideoWrapper with the Wan 2.1 image-to-video 14B 720p model. The Uni3C ControlNet file comes from Kijai's Hugging Face repo, goes in the models/controlnet folder and loads at FP16. The encoder is fed the reference video, here stock footage of a man dancing on a rooftop.
- **Only image-to-video.** Benji says it works only with the image-to-video model; his video-to-video tests with VACE did not work at all.
- **With and without Uni3C.** Without the Uni3C embed, a simple "girl is walking" prompt gave a near-static camera. The run used about 11 GB of VRAM (13 GB reserved) and took 48 seconds for 81 frames.
- **Compared with ReCamMaster.** Benji calls the ReCamMaster LoRA simpler but limited to one camera direction, while Uni3C can swing left and right within a 5-second clip.
- **Longer clips.** Using the wrapper's context options, which split work into 81-frame chunks, he renders 217 frames at 720p in one batch and gets a camera that moves left, then back right.

## Quotes

> "it won't just be simple camera panning left and right or tilting up and down which we usually see in AI videos." — Benji

> "So something like this is using the camera motions rather than more for the character pose." — Benji
