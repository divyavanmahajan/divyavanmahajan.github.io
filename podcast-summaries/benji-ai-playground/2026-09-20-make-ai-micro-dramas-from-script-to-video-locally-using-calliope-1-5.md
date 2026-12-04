---
title: "Make AI Micro Dramas From Script to Video Locally Using Calliope 1.5"
date: 2026-09-20
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=JcGqt3DYn6c"
youtube: "https://www.youtube.com/watch?v=JcGqt3DYn6c"
duration_min: 20
hosts: ["Benji"]
guests: []
description: "Benji presents Calliope 1.5, his local agentic story-to-video app, arguing that multi-shot scenes and a story bible make AI micro drama production practical without cloud dependency."
tags: ["ai-video", "micro-dramas", "ai-agents", "comfyui", "local-llm"]
source_transcript: "benji-ai-playground/episodes/2026/09/2026-09-20-make-ai-micro-dramas-from-script-to-video-locally-using-calliope-1-5.md"
draft: false
---

## Thesis

Benji demonstrates Calliope 1.5, the local AI software he built for turning ideas into video, and argues that its new multi-shot scene breakdown is what makes short AI drama series workable. Combined with a story bible, sub-agents on local language models and ComfyUI workflows, he presents it as a full script-to-video pipeline that runs on your own machine.

## Key points

- **Multi-shot scenes.** Previously one scene mapped to one clip. After talking to movie producers, Benji split scenes into several shots with different angles and speakers; an agent uses tool calling to plan three or four clips per scene, and export stitches them into one video.
- **Story bible on the AI Canvas.** The node-based canvas looks like ComfyUI but serves as an overview of recurring characters, locations and props across episodes, with a conversational interface for review and approval.
- **Generation with MiniMax H3.** Calliope detects MiniMax H3 workflows and pre-generates an enhanced prompt. Jobs queue asynchronously because prompt writing runs on a separate pipeline, and a reference-to-video-extend workflow continues motion between shots. Benji's demo produced 38 seconds of video.
- **Split agents for uncensored content.** Benji routes the main and planner agents to larger or API models such as DeepSeek, while story, script and asset sub-agents can use local uncensored models via llama.cpp, Ollama or LM Studio, since API providers refuse some scripts.
- **Memory, skills and settings.** A built-in memory stores preferences, conventions and corrections; skills live in folders with a skill.md file, as in Hermes Agent, Claude Code or Codex; job queue and storage are configurable.
- **Sandbox with a human gate.** In the canvas sandbox, Benji asks agents for ten futuristic city images; they propose ideas and wait for confirmation before running ComfyUI, then turn a chosen image into a 10-second video.

## Quotes

> "Previously, each scene was one video clip. Now, one scene can have multiple shots, different angles, different characters talking, camera switches, just like real film making." — Benji

> "I put a gate here. This is normal practice for enterprise agentic systems." — Benji
