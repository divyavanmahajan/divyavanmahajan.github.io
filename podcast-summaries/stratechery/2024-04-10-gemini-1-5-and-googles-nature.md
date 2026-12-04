---
title: "Gemini 1.5 and Google’s Nature"
date: 2024-04-10
show: stratechery
url: "https://stratechery.com/2024/gemini-1-5-and-googles-nature/"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson argues Google Cloud Next showed Google leaning into its true nature: scale and infrastructure, which make Gemini 1.5's long context window and the demos built on it possible."
tags: ["google", "gemini", "long-context", "cloud-computing", "enterprise-ai"]
source_transcript: "stratechery/episodes/2024/04/2024-04-10-gemini-1-5-and-googles-nature.md"
draft: false
---

## Thesis

Ben Thompson calls the Google Cloud Next keynote the most impressive presentation Google has made in the AI era, because the company knew its advantage. He argues Google's infrastructure enables Gemini 1.5's long context window, which unlocks use cases rivals cannot easily match, and that relying on scale is Google's unchangeable nature.

## Key points

- **Infrastructure first.** Thompson notes Sundar Pichai and Google Cloud CEO Thomas Kurian both led with AI infrastructure, with Pichai citing TPUs now in their 5th generation.
- **Grounding.** Kurian announced grounding Gemini with Google Search and enterprise data through Vertex AI. Thompson finds the BigQuery and Looker demo more telling: the LLM acts as an accessible natural-language interface to data, trustworthy because it is grounded, though he notes others such as Microsoft can build similar things.
- **Long context from scale.** Pichai said Gemini 1.5 Pro can handle 1 million tokens. Thompson speculates Google overcame transformers' quadratic memory growth with an approach like Ring Attention, which scales by adding devices, something Google's massive, parallelised TPU fleet suits.
- **Demos built on context.** In a Workspace demo, a worker compared documents over 70 pages against a compliance rulebook with no RAG setup; a creative agent analysed over 3,000 brand assets; and a Code Assist demo claimed awareness of a codebase with over 100,000 lines, versus 12,000 to 15,000 for other models. Thompson finds some demos implausible or weak but says the capabilities matter.
- **Business model, culture, nature.** Citing his "Microsoft's Monopoly Hangover" piece on IBM under Lou Gerstner and Microsoft under Satya Nadella, Thompson argues business models and culture can change but nature cannot. Google must move beyond advertising and learn to support customers, while staying true to its reliance on scale.

## Quotes

> "if there is a solution that calls for scale, Google is the best placed to provide it" — Ben Thompson

> "What hasn’t changed — because it is the company’s nature, and thus cannot — is the reliance on scale and an overwhelming infrastructure advantage." — Ben Thompson
