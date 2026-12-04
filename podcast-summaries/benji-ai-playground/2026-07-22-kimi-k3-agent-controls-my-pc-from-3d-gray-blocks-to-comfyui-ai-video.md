---
title: "Kimi K3 Agent Controls My PC From 3D Gray Blocks to ComfyUI AI Video"
date: 2026-07-22
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=tdAQ1akS-_E"
youtube: "https://www.youtube.com/watch?v=tdAQ1akS-_E"
duration_min: 12
hosts: ["Benji"]
guests: []
description: "Benji drives Blender with Kimi K3 through the Hermes agent and Blender MCP, then turns the gray blockout into photoreal video with LTX 2.3 and the 3DREAL LoRA, all locally."
tags: ["ai-agents", "open-weights", "blender-mcp", "comfyui", "ltx-video", "video-to-video"]
source_transcript: "benji-ai-playground/episodes/2026/07/2026-07-22-kimi-k3-agent-controls-my-pc-from-3d-gray-blocks-to-comfyui-ai-video.md"
draft: false
---

## Thesis

Benji argues that open-source language models such as Kimi K3 have caught up with proprietary models closely enough to act as the "3D artist" in AI video pre-production. He shows a fully local pipeline: Kimi K3 inside the Hermes agent builds and animates a Blender scene through Blender MCP, and LTX 2.3 with the 3DREAL LoRA in ComfyUI turns the gray blockout into photoreal video with controlled camera motion.

## Key points

- **Open models catching up.** Benji describes Kimi K3 as a 2.8 trillion parameter multimodal model that takes image and video input and handles front-end and graphics work well. He also tested Qwen 3.8 (2.4 trillion parameters) on Qwen.ai and says some benchmarks and real-world tests now match closed-source models.
- **Agent setup.** He installs the Blender MCP skill in Hermes (noting OpenClaw, Codex or Claude Code also work), installs Blender and its add-on, and connects the MCP server from the viewport's N panel. The agent sometimes got the install command wrong and asked him to choose.
- **Scene from a reference image.** Given a landscape photo, Kimi K3 planned and built mountains, trees, a road and a steam train in about half an hour, reviewing each step itself. Benji says he touched no Blender controls, and fixed errors, such as a train sitting on the lake, by sending screenshots back to the agent.
- **Gray blocks to photoreal.** The agent stripped colours to gray clay and rendered an MP4 with the camera motion. Benji feeds it to the 3DREAL Strong v2 IC-LoRA, keeping its trigger keyword, with a Krea 2 + ControlNet depth image as the first frame; the output is 1080p and follows that frame's colours.
- **Local and extensible.** Benji says the method is not limited to landscapes, and suggests his local ComfyUI MCP as an alternative to ComfyUI's official cloud MCP for people concerned about data sovereignty.

## Quotes

> "Open- source isn't behind the proprietary AI models anymore. It's catching up." — Benji

> "Because I'm not a 3D artist, but I'm still able to use AI to create these video scenes." — Benji
