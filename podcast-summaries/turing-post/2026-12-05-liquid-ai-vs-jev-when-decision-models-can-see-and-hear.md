---
title: "Liquid AI vs Jev: When Decision Models Can See and Hear"
date: 2026-12-05
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/liquid_ai_vs_jev_when_decision_models_can_see_and_hear"
youtube: "https://www.youtube.com/watch?v=EjX3OQQNPoo"
duration_min: 13
hosts: ["Ksenia Se"]
guests: []
description: "Liquid AI's open-weight Open d1 models extend constrained decision-making to images and audio on edge hardware, which Ksenia Se argues matters for robotics, assistive devices and autonomous labs."
tags: ["decision-models", "liquid-ai", "edge-ai", "physical-ai", "open-weights", "multimodal"]
source_transcript: "turing-post/episodes/2026/12/2026-12-05-liquid-ai-vs-jev-when-decision-models-can-see-and-hear.md"
draft: false
---

## Thesis

Ksenia Se argues that Liquid AI's Open d1 family is the most interesting entry in the new wave of decision models because it adds vision and audio, runs locally on edge hardware and ships with open weights. Small models that return probabilities instead of generated text could handle the many quick checks a physical machine needs, and opening them up shifts competition to what people build on top.

## Key points

- **What decision models do.** Ksenia explains that models like Jev take a situation described in natural language and return constrained judgments (a yes/no probability, a choice between supplied options, or a score), which is fast and cheap compared with asking a large model to generate a response.
- **Beyond text.** Jev currently takes only text; Open d1 adds images, and its smallest model, d1-omni-600M, also accepts audio as an experiment. Ksenia tries Hugging Face Spaces demos such as Hand Flappy, a Flappy Bird game controlled by an open or closed palm.
- **From liquid networks to LFM2.** Liquid's roots are liquid neural networks, whose internal state evolves with the input, once demonstrated helping drones navigate. The LFM2 family instead combines short convolutions with attention, chosen partly for embedded CPUs; Open d1 builds on LFM2.5.
- **Size isn't speed.** Ksenia stresses that operations, memory use and software all affect latency. Liquid reports d1-3B processes a 384-pixel image in 35 ms on NVIDIA Jetson AGX Thor and 202 ms on Jetson Orin Nano, about five evaluations per second.
- **Physical uses.** She describes robots splitting work between a model that checks the scene, task software and dedicated controllers, plus Derya Unutmaz's autonomous-lab idea: a camera checking whether a tube is in its holder or a label is visible.
- **Open competition.** Ksenia notes OpenRouter's decision-model rankings, Amazon, Cloudflare and OpenAI's decisions API, and agrees with Liquid co-founder and CEO Ramin Hasani that the moat is integration, not technology.

## Quotes

> "Two models with similar numbers of parameters can have very different speeds." — Ksenia Se

> "All these little questions that do not require to generate anything. They just require probabilities." — Ksenia Se
