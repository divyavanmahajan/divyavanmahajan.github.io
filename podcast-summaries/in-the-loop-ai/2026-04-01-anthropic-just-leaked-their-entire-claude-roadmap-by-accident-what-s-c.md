---
title: "Anthropic Just Leaked Their Entire Claude Roadmap by Accident (What's Coming Next)"
date: 2026-04-01
show: in-the-loop-ai
episode: 149
url: "https://share.transistor.fm/s/7296daa0"
youtube: "https://www.youtube.com/watch?v=zrTUzRNbY-c"
duration_min: 22
hosts: ["Josh Kale", "Ejaaz Ahamadeen"]
guests: []
description: "A packaging mistake exposed Claude Code's source and unreleased features; the hosts argue it embarrasses Anthropic but costs little, because the model weights, not the harness, hold the value."
tags: ["anthropic", "claude-code", "security", "source-code-leak", "ai-agents"]
source_transcript: "in-the-loop-ai/episodes/2026/04/2026-04-01-anthropic-just-leaked-their-entire-claude-roadmap-by-accident-what-s-c.md"
draft: false
---

## Thesis

Josh Kale and Ejaaz Ahamadeen discuss how Anthropic accidentally published the full Claude Code source, exposing a roadmap of features that are already built. They see it as a reputational blow and a gift to the open-source community. Both argue the commercial damage is limited because the leak covers the command-line harness, not the Claude model weights.

## Key points

- **How it happened.** Josh explains that a source map file shipped in Claude Code's npm package pointed to the complete source, which could be downloaded from Anthropic's own cloud storage. Ejaaz notes it is Anthropic's second leak in five days. Both point to the irony of an internal "Undercover Mode" built to keep codenames out of public commits.
- **Unreleased features.** Ejaaz says the code revealed 44 unannounced items. These include Kairos, an always-on autonomous Claude with nightly "dreaming" to consolidate memory, and Buddy, a Tamagotchi-style companion with 18 species and rarity tiers. Josh says the code suggests Buddy would be teased on April 1 and released in May. Other features are a coordinator mode for managing agent swarms, Ultra Plan with a 30-minute cloud planning sandbox, and a custom agent creator codenamed Wizard.
- **Harness, not brain.** The hosts stress that the leak is the "car body," not the engine. Ejaaz says people are already plugging DeepSeek and Qwen into the code.
- **Model names confirmed.** The Undercover Mode prompt references Capybara, Opus 4.7 and Sonnet 4.8, and Ejaaz also mentions Mythos. Josh speculates that internal use of Capybara explains Anthropic's fast shipping pace.
- **Security cadence.** Josh lists a week of incidents: an Axios npm supply-chain hack, a command injection in OpenAI Codex and a terabyte data leak from Mercor. He wonders whether more capable models are driving them.
- **Brand impact.** Josh expects little customer loss but calls it "not a good look." Ejaaz cites Anthropic's rumoured $450 billion valuation and its recent Pentagon blacklisting as reputational context.

## Quotes

> "The magic is in the Claude model itself, those weights. You can copy the CLI architecture, you can study the engineering, but you can't actually replicate what Claude can do." — Josh Kale

> "all of these products and features are already built. They're built, they're just unreleased yet." — Ejaaz Ahamadeen
