---
title: "What If We’ve Been Reading AI Wrong for Years?"
date: 2026-12-08
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/what_if_we_ve_been_reading_ai_wrong_for_years"
youtube: "https://www.youtube.com/watch?v=VYzjtj-1CNk"
duration_min: 13
hosts: ["Ksenia Se"]
description: "Nick Cammarata argues neural networks are more interpretable than once thought; Leo Gao asks how we verify an explanation. Both point toward intervention experiments run with agents."
tags: ["mechanistic-interpretability", "superposition", "sparse-autoencoders", "ai-safety", "ai-agents"]
source_transcript: "turing-post/episodes/2026/12/2026-12-08-what-if-we-ve-been-reading-ai-wrong-for-years.md"
draft: false
---

## Thesis

Ksenia Se walks through a debate between two former OpenAI interpretability researchers. Nick Cammarata's essay "Neural Networks are Already Clean" argues that several famously confusing neurons have explanations we can follow. Leo Gao's reply, "Neural Networks are Not Already Clean", agrees that researchers gave up too quickly. He asks what evidence shows an explanation is actually correct. Se argues the answer lies in causal interventions, which agents could help scale.

## Key points

- **Cats and cars, revisited.** A well-known neuron in an older image model fired on cat faces and car fronts and was treated as an example of polysemanticity. Cammarata now proposes that it detects pointed, V-like shapes, which would also cover dogs and foxes. Rounded forms push its response the other way.
- **Superposition and sparse autoencoders.** Se explains that networks can represent more features than they have dimensions, so a single neuron may mix several patterns. Sparse autoencoders try to separate these features. Cammarata prefers studying the original neurons directly.
- **Recursive generalization.** Cammarata describes a neuron that extends from "IY" to "DIY" to "do it yourself". He suggests that inspecting training checkpoints could reconstruct how a strange-looking neuron developed.
- **Gao's test.** Gao says looking only at a neuron's top-activating examples hides the cases where an explanation fails. He proposes using the explanation to predict activations, substituting those predictions into the network, and measuring the change in output with KL divergence. Cammarata objects that such simulation metrics can demand precision that adds little to understanding a mechanism.
- **Dallas to Sacramento.** In Anthropic's circuit research, Claude answers Austin for the capital of the state containing Dallas. When researchers swapped the internal Texas-related features for California ones, Claude answered Sacramento.
- **Builders and agents.** Se links the debate to agent harnesses. She describes agents that propose explanations, search for counterexamples and record results. She also lists the tooling still needed, including intervention tools, checkpoint comparisons and reproducible experiment records.

## Quotes

> "The neuron was actually under no obligation to respect our filing system. The neuron preferred geometry." — Ksenia Se

> "An agent could explain a neuron, generate examples that fit its explanation, and sound completely convincing while being wrong" — Ksenia Se
