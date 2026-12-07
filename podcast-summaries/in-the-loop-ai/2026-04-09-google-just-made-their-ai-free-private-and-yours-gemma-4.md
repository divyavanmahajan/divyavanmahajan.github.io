---
title: "Google Just Made Their AI Free, Private, and Yours (Gemma 4)"
date: 2026-04-09
show: in-the-loop-ai
episode: 154
url: "https://share.transistor.fm/s/bfe07927"
youtube: "https://www.youtube.com/watch?v=vUfRufToiHg"
duration_min: 25
hosts: ["Ejaaz Ahamadeen", "Josh Kale"]
guests: []
description: "Google's open-weight Gemma 4 models run offline on phones and cheap hardware with high intelligence density, though the hosts doubt benchmark claims of near-frontier performance."
tags: ["open-source-models", "local-ai", "google", "gemma", "benchmarks"]
source_transcript: "in-the-loop-ai/episodes/2026/04/2026-04-09-google-just-made-their-ai-free-private-and-yours-gemma-4.md"
draft: false
---

## Thesis

Josh Kale and Ejaaz Ahamadeen argue that Gemma 4 makes capable AI free, private and local. It runs on phones, laptops or an $80 Raspberry Pi and roughly matches what counted as frontier intelligence eight months ago. Both hosts also warn that its benchmark scores overstate how close it comes to models like Claude Opus 4.6 in everyday use.

## Key points

- **Four sizes, multimodal.** Ejaaz notes the family spans 2B to 31B parameters. Josh says the 26B and 31B models get a 256k context window and the smaller ones 128k. Even the phone-sized models handle text, images and audio. The models support 140+ languages and ship under Apache 2.0, which Josh calls a shift from earlier restrictions.
- **Practical demos.** Ejaaz shows object recognition in a crowded room. Josh describes doorbell-camera alerts that would otherwise cost frontier-model tokens. He also points to cheaper OpenClaw setups that avoid backordered Mac minis.
- **Offline use and jailbreaks.** A stock model refused to explain how to make fire in a simulated survival test. Josh says a community jailbreak needing 18 GB of memory removes such filters.
- **Phone speed test.** In Josh's reading of the test, OnePlus took about two and a half minutes and the iPhone three. Google's Pixel took 16 minutes, which he attributes to Google lacking Apple-style chip integration.
- **Benchmarks vs reality.** Ejaaz cites 68% on software engineering against Opus 4.6 in the high 80s, with near-frontier results on AIME 2026, GPQA Diamond and MMLU Pro. Josh says real conversations feel far drier than Opus. Ejaaz puts the cost at about $0.03 per million tokens versus roughly $10 blended for Opus 4.6.
- **Why give it away.** Ejaaz offers an Android-style mindshare play but objects that the compute could have improved Gemini. Josh adds a cloud flywheel, where users outgrow local models and move to Google Cloud, plus research into intelligence density. Ejaaz expects Apple's distribution of 3 billion devices to drive local AI.

## Quotes

> "all the benchmarks are gamed. And I think the only real way you could test this is by running against your own use cases" — Josh Kale

> "If I'm being honest, I thought open source would have died a year ago, but it's still being able to keep up." — Ejaaz Ahamadeen
