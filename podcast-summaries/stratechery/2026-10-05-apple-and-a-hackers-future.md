---
title: "Apple and a Hacker’s Future"
date: 2026-10-05
show: stratechery
url: "https://stratechery.com/2026/apple-and-a-hackers-future/"
youtube: "https://www.youtube.com/watch?v=_8O_R_GPSnQ"
hosts: ["Ben Thompson"]
guests: []
description: "After his agent-only Mac Mini was hacked, Ben Thompson argues that Apple's permission model fights agentic computing and that agents make everyone a hacker who may outgrow the walled garden."
tags: ["apple", "ai-agents", "security", "macos", "smart-home"]
source_transcript: "stratechery/episodes/2026/10/2026-10-05-apple-and-a-hackers-future.md"
draft: false
---

## Thesis

Thompson uses the hacking of his always-on Mac Mini to argue that macOS, despite being a strong agent host, is increasingly hostile to agentic use. Apple's growing demands for trust and its attachment to the app paradigm clash with a future in which agents turn anyone into a hacker, and for the first time he can imagine not buying Apple by default.

## Key points

- **The agent caught it.** His Mac Mini, running only Claude and Codex, was compromised via a screen-sharing flaw (CVE-2026-65400, per Ars Technica) and a Monero miner was planted. Thompson says his persistent Claude Code agent flagged the intrusion, stopped running commands, and then helped him remove the malware before he wiped the machine.
- **Good host, hostile rules.** Thompson credits the Mac's scriptability, accessibility APIs, Unix base and hardware, but says Transparency, Consent, and Control (TCC) prompts are invisible to agents, so programs fail silently and he must click OK over screen sharing, which he says indirectly led to the hack.
- **Mislabelled updates.** He admits fault for exposing port 5900 instead of relying on Tailscale or SSH tunnelling, but objects that Apple's "install security updates automatically" setting does not cover the point releases that carry most CVE fixes.
- **Full Disk Access worries.** Apple's developer note promising tighter Full Disk Access controls as AI agents grow more capable makes him nervous that the Mac is becoming an Apple-managed device like an iPhone.
- **Unexcited by the smart home.** Responding to Mark Gurman's report of an Apple home hub, Thompson says he would rather control the software layer himself, and praises Meta's open-source Muse Gadgets program for making Muse the interface for everything.
- **A hacker's future.** Revisiting Paul Graham's "Return of the Mac", written 21 years ago, Thompson says he has bought a Linux server and will never rack a Mac again, though he is not predicting Apple's downfall.

## Quotes

> "What I need is a permission layer for agents, not the programs they create; TCC is operating at the wrong level of abstraction." — Ben Thompson

> "once you embrace that, a walled garden feels less like protection and more like a prison." — Ben Thompson
