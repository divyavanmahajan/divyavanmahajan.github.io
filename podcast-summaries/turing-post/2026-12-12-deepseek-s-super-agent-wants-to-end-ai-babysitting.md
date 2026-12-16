---
title: "DeepSeek's Super-Agent Wants to End AI Babysitting"
date: 2026-12-12
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/deepseek_s_super-agent_wants_to_end_ai_babysitting"
youtube: "https://www.youtube.com/watch?v=lnp9VVTsUtE"
duration_min: 17
hosts: ["Ksenia Se"]
guests: []
description: "DeepSeek's open-sourced super-agent design separates a routing front-end from dedicated workers so parallel agents need less human supervision. Hard boundaries beat prompt engineering on worst-case latency."
tags: ["agents", "multi-agent-systems", "agent-orchestration", "deepseek", "open-source"]
source_transcript: "turing-post/episodes/2026/12/2026-12-12-deepseek-s-super-agent-wants-to-end-ai-babysitting.md"
draft: false
---

## Thesis

Ksenia Se reviews the DeepSeek Harness team's super-agent design, which targets the overhead of supervising many agents at once. A router assigns work and handles communication, while dedicated workers each hold their own task and context. She concludes that these architectural boundaries deliver more consistent performance than prompting a single agent to delegate, though the design costs more compute.

## Key points

- **Router vs. workers.** The router forwards requests and routing facts but leaves investigation and implementation to workers. Workers subscribe to relevant threads, such as a pull request, and receive later events directly.
- **Event triggers and observe mode.** Messages, review comments and failed checks become events. Ordinary code filters some of them, and a model assesses the rest against written rules. The public prototype starts in observe mode, logging tasks it would have taken without acting.
- **Interruptibility and memory.** Shell commands that run longer than five seconds move to the background, so the worker can receive new instructions. A "chain of recall" feeds the model summaries with pointers to details instead of the full history.
- **Persistence and supervision.** Following Anthropic's managed-agents approach, the runtime is stateless, session history lives in a database, and local daemons connect execution environments. A scheduled watchdog judges whether workers are making real progress.
- **Benchmark.** The benchmark ran five trials of about 300 messages and 20 stubbed tasks per run. The super agent's median completion time was 12.4 minutes, against 20.4 minutes for a single-session agent with neutral prompting and 13.8 minutes when prompted to delegate. At P95 it took 15.7 minutes versus roughly 29. It used 23.2 million cache-read tokens per run versus 6 to 11 million.
- **What is usable now.** The open-source prototype is a minimal validation repo. Each task carries an authorization "mandate," so comments add context without granting control. Workers run shell commands unsandboxed under the host user. The agent notifies humans only about actionable results, blocking decisions or work-stopping errors.

## Quotes

> "Prompt engineering helped the median, but it completely failed to tame the worst case delays." — Ksenia Se

> "If you run this yourself, providing that isolation layer is entirely on you." — Ksenia Se
