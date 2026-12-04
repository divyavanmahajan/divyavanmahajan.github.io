---
title: "Qwen 3 Coder Next with OpenCode - A Local Agentic AI That Does Way More Than Just Code"
date: 2026-02-10
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=CjR_o8nNIm4"
youtube: "https://www.youtube.com/watch?v=CjR_o8nNIm4"
duration_min: 11
hosts: ["Benji"]
guests: []
description: "Benji runs Qwen 3 Coder Next locally through Ollama and OpenCode and argues it is useful beyond coding, for example turning a web page into a filtered research report."
tags: ["local-llm", "coding-agents", "qwen", "ollama", "opencode"]
source_transcript: "benji-ai-playground/episodes/2026/02/2026-02-10-qwen-3-coder-next-with-opencode-a-local-agentic-ai-that-does-way-more.md"
draft: false
---

## Thesis

Benji argues that Alibaba's Qwen 3 Coder Next, run locally via Ollama inside the OpenCode IDE, is easy to set up and useful beyond writing code. His main example is an everyday task: having the agent scrape Hugging Face's daily papers page and produce a filtered, summarised HTML report.

## Key points

- **The model.** Benji describes Qwen 3 Coder Next as an 80 billion parameter model with 3 billion active parameters. He says it performs well locally and plugs into coding tools such as Claude Code, Qwen Code and OpenCode. He cites a 200K context window, if memory allows.
- **Hosting with Ollama.** Benji installs Ollama, runs the Q8 quantised build, and points to smaller GGUF quantisations on Hugging Face. He stresses matching the file size to your GPU VRAM and system RAM before downloading.
- **OpenCode CLI and desktop.** A single command, ollama launch opencode, links the two and opens the model in the OpenCode CLI. Benji finds the terminal fast but awkward for managing files, so he also installs the desktop app for Windows, Linux or Mac. He calls it intuitive for anyone who has used a modern IDE.
- **Research digests.** Benji pastes the Hugging Face daily papers URL with a plain prompt asking for image and video diffusion papers, summarised in a styled HTML file named with the date. Skipping the plan step, the build took about 1 minute 40 seconds. The report covered items such as a video-audio generation model and a rolling video diffusion approach.
- **Limits and other uses.** Benji warns it is not a search engine and may not find the pages you want. He has also used it to build a custom LTX-2 training interface and suggests pointing it at news sites, product catalogues or stock dashboards.

## Quotes

> "Just a heads-up though, this isn't a search engine and it doesn't connect directly to Google or Bing or anything like that." — Benji

> "Let the AI do the heavy lifting, summarize the abstract, highlight the key points, and let you decide if it's worth diving deeper." — Benji
