---
title: "AI Models Didn’t Eat Their Harnesses – They Married Them"
date: 2026-12-18
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/ai_models_didn_t_eat_their_harnesses_they_married_them"
youtube: "https://www.youtube.com/watch?v=mjKMestb2Sg"
duration_min: 17
hosts: ["Ksenia Se"]
guests: []
description: "Models are trained inside specific harnesses, so the same weights perform very differently across harnesses. Teams can fix the harness or adapt the weights, depending on how agents fail."
tags: ["agent-harnesses", "lora", "fine-tuning", "evaluation", "coding-agents"]
source_transcript: "turing-post/episodes/2026/12/2026-12-18-ai-models-didn-t-eat-their-harnesses-they-married-them.md"
draft: false
---

## Thesis

Ksenia Se builds on a Sebastian Raschka thread to argue that models do not absorb their harnesses. Post-training bakes a harness's conventions into model behaviour, so model and harness are coupled. The practical question is which side to change: fix the harness for process failures, or adapt the weights for content failures. Durable harnesses combined with small swappable adapters resemble IBM's 1964 separation of architecture from implementation.

## Key points

- **Same weights, reversed rankings.** An NTU Singapore study ran more than 6,000 trials. On Terminal Bench 4, Claude beat GPT 57% to 49% inside OpenHands, but scored 30% to GPT's 60% inside Pi, a 38-point swing.
- **Small interface changes matter.** The "Your Policy Is Secretly a Harness" paper reversed only the order of observation fields on MiniWoB++, and success fell from 85% to 19%. Runta and Baseten found that harness choice alone changed cost per task by roughly 2x to 5x.
- **Harnesses add structure models lack.** Zhang, Chakraborty and Khattab describe the harness as an inductive bias. Their recursive harness let models trained on short tasks generalise to tasks two to 64 times longer. Se notes that Philipp Schmid's talk "I Deleted 90% of My Harness" removed workarounds, not core functions.
- **LoRA as device driver.** Hugging Face left Pi and Hermes untouched and trained a roughly 320 MB LoRA adapter per harness on a frozen Qwen 3.8 27B. In Pi, SWE-bench Pro hard-task scores rose from 39% to nearly 65%. The adapters were nearly orthogonal, with cosine similarity of 0.01 to 0.02, so they merged into one super adapter without extra training.
- **Which lever to pull.** "Harness Evolution Hits a Ceiling" recommends harness fixes for loops and blocked calls, which raised a 4B model's delivery rate from 55% to 90%. Weight adapters suit content failures. Google's self-improvement memory work showed that harnesses evolved for one model can transfer badly to another.
- **Limits.** Se points out that specialist adapters still prefer their home harness, self-improvement gains averaged about 2.4 points, and moving rules into closed weights reduces auditability.

## Quotes

> "Surgeons do not use checklists because they forgot anatomy. They use them because attention is probabilistic, and deterministic checks spot what slips under pressure." — Ksenia Se

> "Engineers are deleting brittle workarounds for older models, not the operating system itself." — Ksenia Se
