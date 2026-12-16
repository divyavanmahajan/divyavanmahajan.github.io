---
title: "How Harbor Became the Standard for AI Agent Evals — Alex Shaw, Manifest"
date: 2026-12-15
show: latent-space
url: "https://latent.space/p/harbor"
duration_min: 57
hosts: ["Alessio Fanelli", "swyx"]
guests: ["Alex Shaw"]
description: "Alex Shaw argues that encoding business judgment into evaluations is the new competitive edge, and launches Manifest and Harbor Hub to industrialise eval-driven development."
tags: ["evals", "agents", "reinforcement-learning", "benchmarks", "startups"]
source_transcript: "latent-space/episodes/2026/12/2026-12-15-how-harbor-became-the-standard-for-ai-agent-evals-alex-shaw-manifest.md"
draft: false
---

## Thesis

Alex Shaw, co-creator of Terminal Bench and the open-source Harbor framework, argues that implementation is no longer the bottleneck in software. The advantage now goes to whoever can turn their judgement of "good" into verifiable evaluations and hill-climb against them. He launches Manifest, a company built around Harbor, to supply the infrastructure for this eval-driven development.

## Key points

- **From benchmark to framework.** Shaw says the team realised almost any computer task could be represented as a Terminal Bench task, but no 80-task dataset could cover that range. Harbor was built to give everyone the same tooling to benchmark their own use cases.
- **Stable spec, growing features.** Citing Guillermo Rauch, Shaw says Harbor avoids breaking changes. It has added cloud sandboxes, which take users from eight to 10 local rollouts to hundreds. It has also added milestone-based verification for long rollouts and simulated users for multi-turn sessions.
- **Quality control.** Shaw credits Nicholas Carlini with pushing the team on quality. Review now includes domain experts and open PR discussions. It also uses red-team agents told to cheat. These agents sometimes solve the task and then falsely claim they found a loophole.
- **Public benchmarks under pressure.** Shaw expects companies to move evaluation in-house. Public benchmarks such as Terminal Bench 4.1 and TB Science are getting harder to build.
- **Harbor Hub.** Manifest's first product covers Publish, Run, Inspect, Compare and Rank. It is API-first, and agents generate most of its usage. Shaw says millions of tasks have been published there. To cut costs, he describes early stopping, running representative task subsets, and JEPA-style Pareto selection of candidates.
- **Scale.** Based on anonymous telemetry, Shaw says Harbor processes up to 500 trillion tokens and $400 million of token spend per week. He describes that token volume as about twice OpenRouter's. He cites Brandon Foody's rule of thumb: build evals above $10 million in inference spend, and post-train above $100 million.

## Quotes

> "quality is kind of like the North Star. Like that is the thing that we should be striving for in these benchmarks over quantity, over all sorts of other things." — Alex Shaw

> "coding agents seem to make 10X engineers into 100X engineers. But not necessarily, you know, 1X engineers into 10X engineers." — Alex Shaw
