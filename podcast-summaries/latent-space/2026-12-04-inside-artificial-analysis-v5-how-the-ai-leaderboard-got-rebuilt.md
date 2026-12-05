---
title: "Inside Artificial Analysis v5: How the AI Leaderboard Got Rebuilt"
date: 2026-12-04
show: latent-space
url: "https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_artificial_analysis_v5_how_the_ai_leaderboard_got_rebuilt"
duration_min: 124
hosts: ["Alessio Fanelli", "swyx"]
guests: ["Micah Hill-Smith", "George Cameron"]
description: "Artificial Analysis founders argue that Intelligence Index V5 shifts to mostly private, agentic test sets to resist overfitting, and that cost, speed and per-task trade-offs now matter as much as raw intelligence."
tags: ["benchmarks", "evals", "benchmark-contamination", "ai-cost-optimization", "agentic-knowledge-work", "robotics"]
source_transcript: "latent-space/episodes/2026/12/2026-12-04-inside-artificial-analysis-v5-how-the-ai-leaderboard-got-rebuilt.md"
draft: false
---

## Thesis

Artificial Analysis co-founders Micah Hill-Smith and George Cameron explain Intelligence Index V5: about 60% private test sets, weighted equally across knowledge work, coding, knowledge and cognition, and, for the first time, science. They argue that labs overfit public benchmarks, that the index is the best single number for builders rather than a measure of AGI progress, and that cost and time per task now drive model choice as much as intelligence does.

## Key points

- **Optimisation went mainstream.** Cameron says site traffic has grown 20%+ month on month and that Microsoft and Google cited Artificial Analysis metrics on earnings calls. Effort levels now give long cost curves: Opus at different efforts differs by more than 10x, Opus versus GPT Luna by over 100x.
- **Private sets against overfitting.** The founders separate training on the test set, RL tasks that mimic a benchmark too closely (the main worry), legitimate capability RL, and accidental leaks such as agents reading Git history, which they detect in trajectories and fail. Labs tested on private sets sign integrity terms; public splits and examples keep the method open to inspection.
- **AA Briefcase and harnesses.** Briefcase tasks are multi-week knowledge-work projects with hundreds or thousands of input files (an Opus 5.5 private-equity deck run took a couple of hours). Using their open-source Stirrup reference harness, they find harnesses move cost and speed more than task success.
- **Independence is the business.** Most revenue comes from paid pre-release private testing for over 100 customers. They refuse to sell RL training data to labs because of the conflict of interest. Next come Optima (custom evals from a company's own traces) and an open-source gateway with cost management and routing.
- **Other indexes.** Personality Bench probes 40+ traits, including a slop category. The Progress Index fits item response theory over every task they have run, for over-time charts. The Decision Index finds frontier models still beat decision models such as Jev, which are far cheaper and faster.
- **Robotics lab.** The founders show language models in a coding-agent harness controlling a robot arm to write "Hello, World!", and plan simulated and physical benchmarks for agentic robotics.

## Quotes

> "I think the website traffic has been growing 20% plus month on month for many months now, which has been crazy." — George Cameron

> "We wanna keep being the independent benchmark company that everybody can trust." — Micah Hill-Smith or George Cameron (unlabelled transcript)
