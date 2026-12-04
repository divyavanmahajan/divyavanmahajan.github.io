---
title: "LTX 2.3 Video2Video Create Multi-View Videos With Just One LoRA!"
date: 2026-07-14
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=L5raUOa-Dv8"
youtube: "https://www.youtube.com/watch?v=L5raUOa-Dv8"
duration_min: 9
hosts: ["Benji"]
guests: []
description: "Benji shows how the CrossView Prompt IC-LoRA for LTX 2.3 re-renders an existing clip from a new camera angle, keeping most of the scene so creators can fix angles and build camera cuts."
tags: ["ltx-video", "comfyui", "video-to-video", "lora", "camera-control"]
source_transcript: "benji-ai-playground/episodes/2026/07/2026-07-14-ltx-2-3-video2video-create-multi-view-videos-with-just-one-lora.md"
draft: false
---

## Thesis

Benji argues that the CrossView Prompt IC-LoRA turns LTX 2.3 into a virtual second camera: feed it an existing clip and a short angle prompt and it re-shoots the same scene from a new viewpoint. In his view this lets AI video makers fix a badly framed generation, or build multi-camera cuts, without regenerating the scene or adding ControlNet conditioning.

## Key points

- **Same author, complementary tool.** The LoRA comes from Cseti, who also made the Cameraman V2 LoRA. Benji frames Cameraman V2 as controlling camera motion and CrossView Prompt as controlling where the camera stands.
- **Consistency claim.** Benji says the re-angled output keeps about 90 to 95% of the original content, including characters, sofa pillows and window frames. Areas the source never showed, such as a bookshelf, are generated from the surrounding environment.
- **Prompt format.** Prompts start with the trigger word "crossview", then a left/right angle, a high or low camera position and a distance such as further, close-up or extreme close-up. Benji copies the option list from the author's example workflow.
- **Simple workflow.** He runs the IC-LoRA at strength 1.5, following the author's example, at 720p. The pipeline is load video, resize, IC-LoRA guide, sample; the LTX image-to-video node is bypassed, and the source audio is passed through unchanged because the goal is refining an existing clip.
- **Camera cuts.** A separate group splices original and re-angled footage at a set frame (80 frames in an 8-second clip, about 180 in a 15-second one), producing a cut between two viewpoints with the whole environment kept consistent.

## Quotes

> "This video to video does not use any control net or video image frames input." — Benji

> "It is still something generative when we have no context of that reference video" — Benji
