---
title: "n8n with ComfyUI AI Video Automation Local Setup Walkthrough"
date: 2025-05-27
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=S8Lv-CdGMJU"
youtube: "https://www.youtube.com/watch?v=S8Lv-CdGMJU"
duration_min: 23
hosts: ["Benji"]
guests: []
description: "Benji argues ComfyUI should be treated as one tool inside a larger n8n automation, chaining an AI agent, Flux text-to-image and Wan 2.1 image-to-video in a local pipeline."
tags: ["n8n", "comfyui", "ai-automation", "ai-agents", "video-generation", "docker"]
source_transcript: "benji-ai-playground/episodes/2025/05/2025-05-27-n8n-with-comfyui-ai-video-automation-local-setup-walkthrough.md"
draft: false
---

## Thesis

Benji argues that generating single images or clips by hand in ComfyUI is a narrow way to use generative AI. He sets up the open-source automation tool n8n locally and wires ComfyUI in as one step of a larger workflow, so that an AI agent writes prompts, ComfyUI renders images and video, and further steps can save or publish the output at scale.

## Key points

- **Local install via Docker.** Benji pulls the n8n image in Docker Desktop and runs the container on the default port 5678, with data stored locally. He rates n8n's interface as clearer than ComfyUI's for laying out workflows.
- **Credentials from inside Docker.** Because n8n runs in a container, the ComfyUI (port 8188) and Ollama credentials use the Docker-internal host URL instead of localhost. He also adds an OpenRouter API key for free hosted language and vision models.
- **Community nodes.** ComfyUI support is not built in; Benji installs the ComfyUI and ComfyUI image-to-video community nodes from npm through n8n's settings, and notes an MCP node pack is also available.
- **The demo pipeline.** A chat trigger feeds an AI agent whose system prompt makes it an art director writing Flux prompts (subject, scene, background). ComfyUI renders the image, n8n converts the returned base64 string to a file, and a Wan 2.1 VACE workflow with the CausVid LoRA turns it into video. Benji reports 81 frames generated in 1 minute 39 seconds.
- **Extending the flow.** He points to Google Drive and YouTube upload nodes and a future workflow that writes a full story and generates a clip per script line.
- **Automation mindset.** Citing rising Google Trends interest in AI automation, Benji says manual clicking in ComfyUI wastes time compared with workflows that scale.

## Quotes

> "So think about that Comfy UI I is not the whole thing that you have. Think big." — Benji

> "AI automation is the trend happening right now in this world." — Benji
