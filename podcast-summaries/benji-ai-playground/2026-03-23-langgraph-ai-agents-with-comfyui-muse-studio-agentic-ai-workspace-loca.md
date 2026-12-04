---
title: "LangGraph AI Agents With ComfyUI - Muse Studio Agentic AI Workspace Locally"
date: 2026-03-23
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=N9FTtNYHzIU"
youtube: "https://www.youtube.com/watch?v=N9FTtNYHzIU"
duration_min: 42
hosts: ["Benji"]
guests: []
description: "Benji demos Muse Studio, his open-source local workspace that uses LangGraph agents to plan stories and calls ComfyUI workflows as tools to produce and edit full AI films."
tags: ["ai-agents", "langgraph", "comfyui", "ai-video", "local-ai", "open-source"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-23-langgraph-ai-agents-with-comfyui-muse-studio-agentic-ai-workspace-loca.md"
draft: false
---

## Thesis

Benji argues that most AI video tools stop at generating single clips, and that local creators need a pipeline from story outline to finished export. His rebuilt open-source Muse Studio uses LangGraph agents for planning and editing, treats ComfyUI workflows as callable tools, and keeps a human in the loop for approval and final timeline edits.

## Key points

- **Rule-based to agentic.** Benji says he rewrote the back end, replacing a rule-based version with LangGraph sub-agents. The stack is a Node.js front end, a Python FastAPI back end, and an optional Remotion package for programmatic editing; launch scripts are provided for Windows and Linux.
- **ComfyUI workflows as tools.** Nodes titled with an "input" or "output" tag are auto-detected when an API-format JSON workflow (exported with developer mode on) is dropped into the library. Benji recommends the native ComfyUI Save Video node over Video Helper Suite for cleaner API output.
- **Story first, in batches.** A writer agent, running locally on Ollama with Qwen 3.5 32B in his demo, drafts a logline, outline, characters and scenes. Scenes are generated 24 per batch; Benji advises starting small to fit local context limits.
- **Kanban production flow.** Each scene card moves through image prompt, keyframe, video draft and approval columns. Failed generations fall back to draft. Character sheets made with Z-Image Turbo or Flux 2 Klein serve as references, which Benji says avoids training a LoRA per character. Videos use Wan 2.2 or LTX 2.3.
- **Playground and RAG.** A media playground builds input fields dynamically from each workflow, and a per-project "Ask Muse" chatbot uses RAG split into story, visual and motion contexts.
- **Export options.** Basic stitching, a "smart edit" with director and editor agents, and a Remotion polish export. Benji suggests a vision-capable model such as Qwen 3.5 for checking clips against the script, with humans doing final trims and transitions.

## Quotes

> "So, I treat those workflows in ComfyUI right now as calling tools for a whole system." — Benji

> "So, that's how sometimes we need humans to step into the agentic AI process to edit the stuff." — Benji
