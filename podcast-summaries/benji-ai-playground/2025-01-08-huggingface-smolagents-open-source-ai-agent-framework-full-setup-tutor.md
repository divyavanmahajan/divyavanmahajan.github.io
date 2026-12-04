---
title: "HuggingFace Smolagents Open Source AI Agent Framework Full Setup Tutorial Guide"
date: 2025-01-08
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=WoosiKbOAqU"
youtube: "https://www.youtube.com/watch?v=WoosiKbOAqU"
duration_min: 15
hosts: ["Benji"]
guests: []
description: "Benji installs Hugging Face's smolagents framework, wires it to a local Llama 3.2 Vision model via Ollama, and runs a three-agent team that outlines a short sci-fi film."
tags: ["ai-agents", "smolagents", "hugging-face", "ollama", "local-llm", "content-creation"]
source_transcript: "benji-ai-playground/episodes/2025/01/2025-01-08-huggingface-smolagents-open-source-ai-agent-framework-full-setup-tutor.md"
draft: false
---

## Thesis

Benji argues that AI agents will define the AI industry in 2025, and that Hugging Face's smolagents makes them practical with a few lines of readable code. He shows that a small team of agents running on a local open-source model can handle a multi-step creative task on a consumer PC, with web search, review and retries built in.

## Key points

- **Framework, not a model.** Benji stresses that smolagents is an agent framework that must be paired with a language model. He says it supports models loaded through Transformers, including OpenAI, Anthropic and open-source models on Hugging Face, and finds it better in performance and ease of use than Hugging Face's earlier agent frameworks.
- **Setup.** He installs it with `pip install smolagents` inside a dedicated conda environment on Python 3.10, after hitting warnings with Python 3.11, and recommends a virtual environment so the main system Python is not affected.
- **Local model.** His script adapts the project's Ollama tool-calling example, pointing the agents at Llama 3.2 Vision running on a local Ollama endpoint.
- **Three-agent workflow.** Benji defines a web agent using the built-in DuckDuckGo search and visit-webpage tools (Google search is an option with an API key), a managed web agent that supervises it, and a code-agent manager that assigns tasks and processes results. He compares them to team members in a workforce.
- **Test run.** Asked to outline a 20-minute sci-fi action crime short film, the agents hit repeated regex and code-parsing errors but retried automatically, ran to the 10-step limit, used about 2,068 output tokens, and returned a report with a title, logline, characters and a timed act breakdown.
- **Next steps.** Benji plans to add agents to his own web UI for Hunyuan Video, which he says was mostly built by AI coding agents, so agents can queue text-to-video jobs and stitch clips into longer videos.

## Quotes

> "this is an AI agent framework not a language model or AI model you'll need to incorporate this with language models to complete certain tasks or automations for your work" — Benji

> "it's all about automating tasks in an autonomous style" — Benji
