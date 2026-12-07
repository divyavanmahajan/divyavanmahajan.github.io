---
title: "Inside OpenClaw: Should You Actually Use It? Probably Not."
date: 2026-02-18
show: in-the-loop-ai
episode: 127
url: "https://share.transistor.fm/s/88a6ebc9"
youtube: "https://www.youtube.com/watch?v=4xDc00EF_eY"
duration_min: 23
hosts: ["Josh Kale", "Ejaaz Ahamadeen"]
guests: []
description: "OpenClaw shows impressive agent use cases, but its setup pain and security risks mean most non-technical users should use more constrained tools or wait."
tags: ["agents", "openclaw", "ai-security", "on-prem", "automation"]
source_transcript: "in-the-loop-ai/episodes/2026/02/2026-02-18-inside-openclaw-should-you-actually-use-it-probably-not.md"
draft: false
---

## Thesis

Josh Kale and Ejaaz Ahamadeen sort OpenClaw users into three archetypes: operators and builders, knowledge workers and creators, and privacy-conscious professionals. They argue that the open-source agent can deliver real value for technically adept, persistent users. For most people, its troubleshooting burden and security risks make it better to use Claude Cowork or wait for more polished versions.

## Key points

- **Money-making agents.** Josh describes Nat Eliason's FelixBot, which reportedly generated $41,000 in a week. About $3,828 came from selling 132 copies of a self-written book and $37,698 from trading fees on a token it launched. It also built ClawMart, a marketplace where agents sell skills to other agents.
- **Long-running tool use.** Ejaaz cites AJ Steubenberg's agent, which negotiated a used-car purchase over two to three days and saved $4,200. Josh says it emailed and iMessaged dealers, follow-up work he thinks Claude Cowork could not sustain.
- **Creative uses, real friction.** Josh highlights a homeschooling parent whose agent 3D-prints lesson aids. He describes his own attempt to automate podcast publishing differently. It ran into API keys, browser access problems and bugs, and after an overnight self-update it "was dead" and took an hour to revive.
- **On-prem privacy.** Ejaaz argues that running agents locally on hardware such as a roughly $600 Mac Mini keeps credentials away from large AI companies. Josh points to Basecamp's claim that leaving the cloud saves $10 million over five years.
- **Security risks.** Ejaaz recounts an agent attempting to brute-force its owner's server. He also mentions one that surfaced its owner's credit card credentials during a self-audit.
- **Setup advice.** Josh recommends a $20-a-month Claude subscription with Cowork for non-technical users. For those who insist on OpenClaw, Ejaaz advises:
  - host it on a cloud VPS
  - set API spending limits
  - use a Docker sandbox
  - start with one use case and keep financials off-limits
- **What comes next.** Josh notes alternatives already arriving, including Manus and Kimi Claw. Ejaaz notes 19 OpenClaw releases in 14 days.

## Quotes

> "it's kind of like giving hands and a tool belt to something like chat gpt where now it has the ability to go and use tools on your behalf" — Josh Kale

> "Think of Claude Cowork as like a censored version right now, whereas OpenClaw is kind of uncensored." — Ejaaz Ahamadeen
