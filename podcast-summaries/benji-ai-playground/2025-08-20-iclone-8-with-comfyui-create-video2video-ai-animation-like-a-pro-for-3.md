---
title: "iClone 8 With ComfyUI - Create Video2Video AI Animation Like a Pro for 3D Beginners!"
date: 2025-08-20
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=0Y-RWJdgJYw"
youtube: "https://www.youtube.com/watch?v=0Y-RWJdgJYw"
duration_min: 18
hosts: ["Benji"]
guests: []
description: "Benji, a self-described non-3D artist, argues that posing characters in Reallusion iClone 8 and rendering them through ComfyUI gives controllable AI video instead of random motion."
tags: ["iclone", "character-creator", "comfyui", "video-to-video", "3d-animation"]
source_transcript: "benji-ai-playground/episodes/2025/08/2025-08-20-iclone-8-with-comfyui-create-video2video-ai-animation-like-a-pro-for-3.md"
draft: false
---

## Thesis

Benji says he has no 3D experience. Even so, within a few hours of learning Reallusion's iClone 8 and Character Creator 4 he was building action scenes and rendering them as AI video through the AI Render plugin, which runs on ComfyUI. His argument is that defining motion and camera in 3D first beats "gambling" on random motion from text-to-video or image-to-video models.

## Key points

- **ComfyUI side.** Benji installs the ComfyUI-Reallusion custom nodes through ComfyUI Manager. The RL Set ControlNet node pulls pose, depth and edge passes straight from the Reallusion software instead of using open-source ControlNet preprocessors. The RL AI Render UI Core node takes its parameters from the plugin. Workflows must be saved in API format.
- **Software setup.** iClone 8 and Character Creator 4 come through the Reallusion Hub and have free trials. Each needs its own AI Render plugin patch and a one-time setup to connect to ComfyUI.
- **Building motion.** In Character Creator, Benji drags template motions such as a dying fall onto a character, or imports mocap FBX files. In iClone he poses joints frame by frame. AI-trained pose presets smooth the transitions, and the camera can be set on every frame for two-character Wing Chun fight scenes.
- **Rendering.** AI Render opens the portable ComfyUI that ships with Reallusion. Benji picks a preset such as realism video-to-video, tunes the depth camera until both characters show enough detail, previews the first frame with SD 1.5, and renders with Wan 2.1 VACE FusionX using both dynamic and static camera.
- **Custom templates.** Users can add their own pair of workflows, one for the first frame image (Benji uses Flux image-to-image) and one for video-to-video. Benji sees studio post-production and digital advertising as the main audience, and says this is not for people who just want to download a workflow and click generate.

## Quotes

> "Another cool thing about this tool is you can control the camera on every frame." — Benji

> "When you combine this tool with AI, you can actually leverage it to create better AI videos instead of just gambling with text to video or image to video." — Benji
