---
title: "Inside Clawdbot: The Hottest Agent on the Block"
date: 2026-01-27
show: in-the-loop-ai
episode: 115
url: "https://share.transistor.fm/s/b349d34f"
youtube: "https://www.youtube.com/watch?v=e8Zt6Lxz9o8"
duration_min: 30
hosts: ["Ejaaz Ahamadeen", "Josh Kale"]
guests: []
description: "Clawdbot, an open-source personal agent, hints at a proactive AI operating system, but the hosts say its full computer access makes it too risky for most people today."
tags: ["ai-agents", "open-source", "agent-security", "prompt-injection", "personal-assistants"]
source_transcript: "in-the-loop-ai/episodes/2026/01/2026-01-27-inside-clawdbot-the-hottest-agent-on-the-block.md"
draft: false
---

## Thesis

Josh Kale and Ejaaz Ahamadeen present Clawdbot, Peter Steinberger's free, open-source personal agent, as an early preview of an AI-first operating system. It stands out because it is proactive and can be reached by text message. Both hosts tried it and then stopped using it. They argue that its unrestricted computer access and exposed ports make it a tool for hackers for now. Josh expects the wider impact to come when a company like Anthropic packages the idea safely.

## Key points

- **Four differentiators.** Ejaaz lists them: it lives in messaging apps such as WhatsApp and Telegram, it keeps long-term memory, it messages users proactively, and it has full computer access. Josh adds that "heartbeats" let it check in every 30 minutes, and that it is powered by models like Claude Opus 4.5.
- **Viral use cases.** Josh describes a user whose bot could not book a Los Altos restaurant through OpenTable. The bot set up an ElevenLabs voice and phoned the restaurant instead. Other examples include Nat Eliason's customer-success workflow and a bot trading a $2,000 Hyperliquid wallet to "earn" an RTX 4090, though Ejaaz admits that last one may be a troll.
- **Simple architecture.** Josh explains that the bot's behaviour sits mainly in plain-English files, soul.md and skills.md. A marketplace offers shared skills, the bot can write new skills for itself, and git rollback is available if it goes off track.
- **Skepticism on value.** Ejaaz calls it an automated workflow over APIs that a single engineer could build. Neither host found use cases that changed much for them personally. Josh expects products like Claude Cowork to absorb whatever ideas prove useful.
- **Security risks.** Ejaaz installed it on his personal machine and uninstalled it within three hours. He warns that prompt injection through something as ordinary as an email could hijack the bot. Josh says a port scan showed 1,105 machines fully open, and he only tested the bot on a free AWS instance connected to low-value accounts.
- **Personality and trust.** Ejaaz compares soul.md to Anthropic's new constitution for Claude. He worries about people handing over the reins to agents that have no defined policies.

## Quotes

> "Siri and Alexa are kind of like having an employee that only works when you walk into the office and ask them something." — Josh Kale

> "it's kind of crazy that we've gone from deterministic software to this kind of like document where we're like, hey, you're as smart as us" — Ejaaz Ahamadeen
