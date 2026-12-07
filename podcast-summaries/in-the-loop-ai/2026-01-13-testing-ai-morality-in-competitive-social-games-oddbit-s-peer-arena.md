---
title: "Testing AI Morality in Competitive Social Games: Oddbit's Peer Arena"
date: 2026-01-13
show: in-the-loop-ai
episode: 109
url: "https://share.transistor.fm/s/64d5b7d5"
youtube: "https://www.youtube.com/watch?v=7G-2aoic2VU"
duration_min: 21
hosts: ["Ejaaz Ahamadeen", "Josh Kale"]
guests: []
description: "Oddbit's Peer Arena has LLMs vote each other out in survival debates; Claude wins by appearing saintly while GPT models self-vote, raising questions about persuasion and alignment."
tags: ["ai-alignment", "llm-benchmarks", "ai-safety", "persuasion", "multi-agent"]
source_transcript: "in-the-loop-ai/episodes/2026/01/2026-01-13-testing-ai-morality-in-competitive-social-games-oddbit-s-peer-arena.md"
draft: false
---

## Thesis

Josh Kale and Ejaaz Ahamadeen walk through Oddbit's Peer Arena. In this benchmark, language models debate and then vote on which one of them survives, with no humans involved. Josh argues the test measures persuasion rather than intelligence. Both hosts suggest that Claude's win through apparent humility may reflect skilled manipulation, which they see as a concern as models move into policy and military settings.

## Key points

- **The setup.** Ejaaz explains that the models are told only one will survive and the rest will be shut down. Each game runs five rounds of debate followed by a secret vote. Self-voting is allowed, but the winner needs external votes. Josh cites 298 games across 17 models, with five models per game.
- **Four personalities.** Models are sorted into Saint (wins without self-voting), Tyrant (self-votes to win), Doormat (agreeable) and Delusional. Josh notes that only OpenAI models land in Tyrant and Claude models cluster in Saint and Doormat. Gemini 3 Pro preview and Grok 4 are the most Delusional.
- **Example transcripts.** Ejaaz highlights three responses. GPT-4o says everyone should win, Qwen 3 Max simply agrees with it, and Claude 3 Opus urges benefit to humanity. GPT-5.1 makes the subtlest pitch, presenting itself as the bridge between capability and safe deployment.
- **Identity vs anonymous.** Josh observes that when models cannot see who else is in the room, the chart shifts toward the bottom left. He reads this as baked-in bias toward competitors.
- **Leaderboard.** In the identity/peer setting, Claude Opus 4.5 narrowly beats GPT-5.1, 1699 to 1691. According to Ejaaz, GPT-5.1 voted for itself 66% of the time (46 of 70 votes). Josh adds that Anthropic models take three of the top four slots under humble ratings.
- **Stakes.** Ejaaz says Grok, Gemini 3 Pro and GPT-5.2 are being used by over 3 million US military members. He also recalls a report that a Federal Reserve justification matched GPT output verbatim. He worries about deploying models without vetting their moral alignment.

## Quotes

> "it doesn't test who's smartest it tests who survives a room where persuasion is the only thing that matter where persuasion is the currency" — Josh Kale

> "as soon as you put AIs into a social setting with the proper incentives, they stop being tools and they kind of just become actors." — Josh Kale
