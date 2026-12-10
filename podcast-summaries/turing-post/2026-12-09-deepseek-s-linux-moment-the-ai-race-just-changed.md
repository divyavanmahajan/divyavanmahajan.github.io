---
title: "DeepSeek’s Linux Moment: The AI Race Just Changed"
date: 2026-12-09
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/deepseek_s_linux_moment_the_ai_race_just_changed"
youtube: "https://www.youtube.com/watch?v=SU9UW1p-uKI"
duration_min: 17
hosts: ["Ksenia Se"]
guests: []
description: "DeepSeek is opening its inference, storage and agent-training infrastructure, which Ksenia Se argues sets up conditions for an open, Linux-like foundation for AI as a utility."
tags: ["deepseek", "open-source-ai", "ai-infrastructure", "inference", "huawei"]
source_transcript: "turing-post/episodes/2026/12/2026-12-09-deepseek-s-linux-moment-the-ai-race-just-changed.md"
draft: false
---

## Thesis

Ksenia Se argues that DeepSeek is releasing more than model weights. It is also opening the infrastructure used to serve and train its models. Drawing on Andrew Ng's "AI is the new electricity" comparison and the history of Linux, she suggests that shared infrastructure could make AI more widely available as a utility, while companies compete on the products built on top.

## Key points

- **Utility-style pricing.** DeepSeek charges half the peak API rate during off-peak hours, which Se compares to electricity tariffs designed to balance demand.
- **DeepInfer release.** Three days after updating its open-weight V4.1 Flash on October 17th, DeepSeek released DeepInfer, the inference core behind its service, along with a deployment guide. The smallest efficient deployment uses 64 GPUs for processing input and 64 for generating output. The model activates about 8 billion parameters for input and 16 billion for output.
- **KV cache economics.** DeepSeek says V4.1 Flash's cache needs one quarter of the high-speed memory and one eighth of the SSD storage of the previous generation. One cluster serves 155 trillion tokens a day. Off-peak, fresh input costs 15 cents per million tokens and cached input costs 0.3 cents. Se notes this 50-fold gap matters for agents that revisit the same context many times.
- **Agent training at scale.** DeepSeek's DSec system creates isolated environments where agents run code during training, handling about 3 million environments a day. The 3FS file system supports both DSec and the live cache.
- **Linux parallel.** Se compares the situation to IBM's $1 billion Linux commitment in 2000. DeepInfer builds on vLLM, and vLLM in turn reported more than five times the output in an agent benchmark after adopting DeepSeek code. Unlike Linux, DeepSeek uses permissive licences that do not require companies to share their changes.
- **Strategy and geopolitics.** Founder Liang Wenfeng has argued that closed advantages are temporary. DeepInfer supports Huawei Ascend chips, and DeepSeek has adapted its cache layout for them. On DeepInfer's release day, the US Federal Register ordered civilian agencies to remove DeepSeek products.

## Quotes

> "are we finally getting to the point where AI starts behaving like a utility?" — Ksenia Se

> "So is this a Linux moment? I think we're seeing some of the conditions for one. The pieces are available, and other people are already building on them." — Ksenia Se
