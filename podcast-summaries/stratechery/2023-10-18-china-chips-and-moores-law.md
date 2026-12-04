---
title: "China Chips and Moore’s Law"
date: 2023-10-18
show: stratechery
url: "https://stratechery.com/2023/china-chips-and-moores-law/"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson argues that TSMC's 3 nm pricing shows Moore's Law and falling cost per transistor are back on track, which makes EUV the export control that truly limits China."
tags: ["semiconductors", "export-controls", "moores-law", "nvidia", "china", "tsmc"]
source_transcript: "stratechery/episodes/2023/10/2023-10-18-china-chips-and-moores-law.md"
draft: false
---

## Thesis

Ben Thompson separates Moore's Law, the technical doubling of transistor density, from what he calls "Moore's Precept", the industry assumption that computing gets both faster and cheaper. Using TSMC's price per transistor, he argues the precept stalled at 5 nm but has resumed at 3 nm, and that this is why EUV lithography, not the 7 nm line, is the export control that matters for China's long-term AI capabilities.

## Key points

- **The tightened controls.** Thompson explains that the new rules target Nvidia's H800 and A800, which were designed to skirt last year's limits by cutting interconnects to 400 Gb/s versus 600 Gb/s on the A100. Interconnects matter because AI workloads run across many GPUs that must be kept fed with data.
- **Huang's "Moore's Law is dead".** Thompson reads Jensen Huang's claim as being about the precept. TSMC's price per billion transistors rose about 20% at 5 nm, the first node to require ASML's EUV machines, which cost around $150 million each.
- **GPUs and embarrassing parallelism.** He explains that AI training and inference are embarrassingly parallel, which suits GPUs and CUDA, but he remains skeptical that traditional data center applications will move wholesale from CPUs to GPUs.
- **The precept returns.** Thompson's table shows N3E at $1.31 per billion transistors, below 7 nm's $1.45. He compares this with 20 nm, where double-patterning raised costs before 16 nm restored the trend.
- **Rethinking the chip ban.** He argues Huawei's 7 nm phone chip is not evidence the ban failed, since DUV can make 7 nm chips, though he says SMIC is almost certainly not doing so economically. The meaningful line is 5 nm and EUV, and he says the payoff depends on Moore's Law continuing so the gap widens toward 2030.

## Quotes

> "you must have EUV machines to realize Moore’s Precept, because it is the key piece of technology driving Moore’s Law." — Ben Thompson

> "the results that matter are not a smartphone in 2023, but the capabilities of 2030 and beyond." — Ben Thompson
