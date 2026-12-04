---
title: "ComfyUI With MCP - Build Your Own Agentic Multi-modal System Locally"
date: 2026-03-29
show: benji-ai-playground
url: "https://www.youtube.com/watch?v=Yk7y56Kk-LI"
youtube: "https://www.youtube.com/watch?v=Yk7y56Kk-LI"
duration_min: 13
hosts: ["Benji"]
guests: []
description: "Benji shows how the open-source ComfyUI MCP Server turns a local ComfyUI install into a tool that LM Studio and other MCP clients can call to generate images from plain-language requests."
tags: ["comfyui", "mcp", "tool-calling", "lm-studio", "image-generation", "local-ai"]
source_transcript: "benji-ai-playground/episodes/2026/03/2026-03-29-comfyui-with-mcp-build-your-own-agentic-multi-modal-system-locally.md"
draft: false
---

## Thesis

Benji argues that ComfyUI should no longer be treated as a standalone node-graph app but as one tool inside a larger agentic system. Using the Model Context Protocol (MCP) and the open-source ComfyUI MCP Server repository, he exposes local ComfyUI workflows as callable tools, so a language model in a client such as LM Studio can decide which workflow to run from a short, plain-language request.

## Key points

- **MCP as a standard connector.** Benji describes MCP as a standardised protocol for application-to-application and agent-to-agent communication, which lets clients like LM Studio, Cursor, OpenCode or Claude Code talk to a ComfyUI server running locally.
- **Simple setup.** He clones the ComfyUI MCP Server repo, installs requirements.txt and runs `python server.py` while the ComfyUI backend stays running. The server checks the ComfyUI install, scans its workflow folder for JSON workflows and exposes an endpoint for clients.
- **LM Studio integration.** Benji pastes the client configuration block from the repo documentation into LM Studio's mcp.json, then toggles the server on in the chat panel. He notes the loaded model must support tool calling; he uses an uncensored Qwen 3.5 model from Hugging Face.
- **Batch generation from one prompt.** He asks the model for 10 image prompts at a set size without mentioning tools. The model lists the available workflows, picks the Z Image Turbo text-to-image workflow and queues 10 generations, then uses a view-image tool to show the results and their URLs.
- **Dynamic workflow parameters.** Exported API-format workflows hard-code prompts, width and height. Benji edits the JSON so those values become typed input placeholders, following the examples in the repo's workflow subfolder, so agents can set them at runtime.
- **Wider uses.** He suggests the same setup could serve a phone or custom app, generating images from local hardware without building a complex mobile front end.

## Quotes

> "Think of MCP like the HTTP protocol, but tailored for AI communications, specifically for agent-to-agent or application-to-application communication." — Benji

> "Instead, we can integrate ComfyUI as one tool within a larger system." — Benji
