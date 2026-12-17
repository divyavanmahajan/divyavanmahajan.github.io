---
title: "🔬 A GPU for Biology — Adrian Veres & Sam Sinai, Dyno Therapeutics"
date: 2026-12-17
show: latent-space
url: "https://latent.space/p/dyno"
duration_min: 116
hosts: ["Alessio Fanelli", "swyx"]
guests: ["Adrian Veres", "Sam Sinai"]
description: "Dyno pairs massively multiplexed in vivo experiments with machine learning to design gene-therapy delivery capsids, replacing year-long, million-dollar discovery experiments with model-proposed candidates."
tags: ["gene-therapy", "protein-design", "ai-for-science", "multiplexing", "agents"]
source_transcript: "latent-space/episodes/2026/12/2026-12-17-a-gpu-for-biology-adrian-veres-sam-sinai-dyno-therapeutics.md"
draft: false
---

## Thesis

Dyno co-founders Adrian Veres and Sam Sinai argue that the delivery layer of genetic medicine can be engineered rather than discovered. Their approach is to test hundreds of thousands of barcoded protein shells (capsids) in parallel, then train models that can skip whole discovery experiments. They also argue that this layer can be modular infrastructure that other drug developers plug into.

## Key points

- **Skipping discovery rounds.** The guests describe a discovery experiment in monkeys that took about a year and up to a million dollars per attempt. They say their Leap system now proposes candidates directly, and that about half beat anything seen before within roughly twenty attempts.
- **Multiplexing as a GPU.** Each capsid packages DNA that identifies it. A single experiment injects around a trillion particles covering hundreds of thousands of designs, and measures where each one lands in every organ. The guests compare this to moving from CPUs (lab robots) to GPUs.
- **From black box to gray box.** Sinai describes a shift from purely black-box models, started around 2015 in George Church's lab, to structure-based mechanistic models. These help limit out-of-distribution "hallucinations", each of which can waste a million-dollar experiment.
- **Modularity as the business model.** Dyno specialises in delivery and partners with groups that bring their own payloads. Veres says this modularity is what tech has and drug development lacks. Within three years of founding in 2018, Dyno had four large pharma partnerships.
- **Psi, Phi and agents.** Psi is an open-weights protein design model built with Nvidia. Phi is an agentic layer that lets wet-lab biologists run design jobs mostly by prompting. Sinai says agents have increased, not reduced, his appetite for hiring experts.
- **Frontier model evals.** Dyno shares evaluation tasks with Anthropic and OpenAI, including an old RNA design interview challenge. Sinai says Opus 5.5 now exceeds every human candidate on it. He adds that capabilities, and likely risks, keep being underestimated.

## Quotes

> "What we find is that when we get the same expert with access to more agents, I wanna hire more of them because they can do a lot more." — Sam Sinai

> "We often hear about biology as data bottlenecked. Absolutely true. One approach to resolve that bottleneck is robots automate, just do many, many things in parallel. That's kinda like CPUs." — guest
