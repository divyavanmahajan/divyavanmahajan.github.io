---
title: "MiniMax H3 and Krea 2 - I Created This AI App for Idea-To-Video"
date: 2026-08-19
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=szJF38GzvWk"
youtube: "https://www.youtube.com/watch?v=szJF38GzvWk"
duration_min: 16
hosts: ["Benji"]
guests: []
description: "Benji demos Calliope, his local-first app that chains ComfyUI workflows and an LLM into a human-approved pipeline from story idea to a stitched MiniMax H3 video."
tags: ["ai-video", "comfyui", "minimax-h3", "agentic-workflows", "human-in-the-loop"]
source_transcript: "benji-ai-playground/episodes/2026/08/2026-08-19-minimax-h3-and-krea-2-i-created-this-ai-app-for-idea-to-video.md"
draft: false
---

## Thesis

Benji argues that story-based AI video needs a pipeline, not a single-shot generator. His app, Calliope, runs locally on top of ComfyUI and treats each workflow as a tool. A language model drafts the story, assets, script and prompts in an agentic loop, and a human approves each step before any video is generated. He uses Krea 2 for images and MiniMax H3 for video.

## Key points

- **Rebuilt for artists.** Calliope replaces his earlier Muse Studio, which Benji calls "enterprise UI/UX". He says users with an art background asked for something simpler. The backend talks to any OpenAI-compatible API, so setup is a base URL, a model name and an optional API key.
- **Workflow import by title tags.** Users export ComfyUI workflows in API-format JSON and drag them into the app. Calliope detects inputs and outputs, including durations and reference images, from bracketed name tags on the node titles. Example workflows ship in the GitHub repo.
- **Story to assets to script.** In his sci-fi demo, the LLM drafts story beats for a 5-minute target. It then writes character and environment prompts, which he edits before using "generate missing images" to batch-render them. Finally it produces a per-scene script with durations, places and characters.
- **Timeline and MiniMax H3 prompts.** The video step is a timeline where scenes are already arranged and timed. Benji points out that ComfyUI reference-to-video workflows have a fixed number of reference slots, so his use at least two. The backend rewrites plain prompts into MiniMax H3's required format, and the finished clips are stitched into one export.
- **Prompting still matters.** Benji says that pasting in the script works, but camera movement should be stated explicitly, or MiniMax H3 gives generic results.
- **Playground and grid view.** An Omni-style playground lets users test images and videos freely. Results can be assigned to a project's locations or characters through dropdowns built from that project's script.

## Quotes

> "That's why I always say, nowadays, the ComfyUI workflow is just a tool for me." — Benji

> "a lot of the time, AI video, especially MiniMax H3, is all about the prompting." — Benji
