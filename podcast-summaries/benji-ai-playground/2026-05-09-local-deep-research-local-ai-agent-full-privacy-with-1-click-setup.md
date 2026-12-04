---
title: "Local Deep Research - Local AI Agent Full Privacy with 1-Click Setup"
date: 2026-05-09
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=nMr2zZcVVWw"
youtube: "https://www.youtube.com/watch?v=nMr2zZcVVWw"
duration_min: 14
hosts: ["Benji"]
guests: []
description: "Benji sets up the open-source Local Deep Research agent on Windows with a one-click installer, showing private, citation-backed research reports built from SearXNG, Ollama and a local knowledge base."
tags: ["local-ai", "deep-research", "ai-agents", "langgraph", "ollama", "rag"]
source_transcript: "benji-ai-playground/episodes/2026/05/2026-05-09-local-deep-research-local-ai-agent-full-privacy-with-1-click-setup.md"
draft: false
---

## Thesis

Benji presents Local Deep Research (LDR) as a practical way for individuals to run an agentic research workflow entirely on their own machine, building a private, domain-specific knowledge base over time. He is clear that it is not a finished enterprise tool, but sees it as a good open-source demonstration of how agent frameworks and local models can automate research.

## Key points

- **Who it is for.** Benji contrasts LDR with enterprise-grade research apps that combine cloud, local and team collaboration; this one targets individuals who want private knowledge built locally. He credits Fahd Mirza's Linux walkthrough as inspiration.
- **Architecture.** LDR is built on LangGraph multi-step agents: plan, gather sources, aggregate, optionally loop in a human, then write a report. Data is stored in a local SQLite database and indexed for semantic search, so Benji says the agent should get better at reports with reuse.
- **Setup.** The core install is `pip install local-deep-research`, plus SearXNG (a local search aggregator running in Docker) and Ollama for models. Benji wrote a Windows BAT file that checks for Python, pip, Docker and Ollama and installs everything in one go. PDF export needs an extra component, which Benji names as Pango and later Pandoc.
- **A test run.** Using Qwen 3.6 27B through Ollama, Benji asked his OpenClaw assistant to pick a topic; it chose local AI agent frameworks beyond LangChain. The run performed 1,393 searches and kept 20 relevant results in a cited report.
- **Check the process, not just the output.** Benji recommends reviewing the progress log, where the agent verifies crawled content for relevance and works through milestones step by step.
- **Reuse.** Reports export as Markdown (or PDF) and can be indexed into the built-in RAG library and collections for future research.

## Quotes

> "For the progress, this is the important thing you have to look at, not just the output of the content." — Benji

> "My experience with this is not really a complete AI tool that you can use in your enterprise or company" — Benji
