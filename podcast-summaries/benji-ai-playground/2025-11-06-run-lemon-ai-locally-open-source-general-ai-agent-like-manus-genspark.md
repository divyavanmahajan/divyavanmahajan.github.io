---
title: "Run Lemon AI Locally – Open-Source General AI Agent Like Manus & Genspark AI!"
date: 2025-11-06
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=W6R8Ux0sDsU"
youtube: "https://www.youtube.com/watch?v=W6R8Ux0sDsU"
duration_min: 24
hosts: ["Benji"]
guests: []
description: "Benji installs the open-source Lemon AI agent locally with WSL2, Docker and Ollama, and shows multi-step agent runs producing far more structured output than a single chat prompt."
tags: ["ai-agents", "local-llm", "open-source", "docker", "ollama"]
source_transcript: "benji-ai-playground/episodes/2025/11/2025-11-06-run-lemon-ai-locally-open-source-general-ai-agent-like-manus-genspark.md"
draft: false
---

## Thesis

Benji presents Lemon AI as an open-source, self-hostable alternative to general AI agents such as Manus and Genspark AI. He walks through a Windows install and argues that an agent framework that plans, splits work across agent roles and iterates produces much richer results than prompting a language model directly. In his view, the language model is only the engine; the agent framework is the rest of the vehicle.

## Key points

- **What a general agent is.** Benji describes a general AI agent as a system that plans multi-step actions, uses tools such as web search and APIs, and corrects itself across domains, unlike a single-purpose chatbot or image generator.
- **Windows setup.** On Windows he installs Ubuntu through WSL2, enables WSL integration in Docker Desktop, and pulls the Lemon AI sandbox image, which he says is about six to eight gigabytes.
- **The Docker networking catch.** Because Lemon AI runs inside Docker, Benji stresses that the model API address must be host.docker.internal rather than localhost or 127.0.0.1, or the Ollama connection fails.
- **Model choice.** He runs Qwen3 Coder 30B in FP16 through Ollama (about 61 GB by his account) and suggests OpenRouter for users whose GPU cannot host a model locally. Lemon AI's own hosted models require a paid login.
- **Web agency test.** Using MiniMax through OpenRouter, the agent redesigned a company landing page. Benji interrupted it mid-run with an extra HTML file, and it adjusted its plan; the final page also replaced technical jargon with marketing-friendly wording.
- **Story and research tasks.** With the local Qwen3 Coder, the agent produced a short-film storyline, character prompts, scene descriptions and a production guide. Benji also had it build a Tesla stock analysis report, noting this is data gathering, not investment advice, and recommends giving agents a one-page brief rather than letting them invent the storyline.

## Quotes

> "AI agents use language models as the backbone like a car where the engine is the language model" — Benji

> "that's exactly what AI agents are good at, gathering information and presenting data in a clear, organized way." — Benji
