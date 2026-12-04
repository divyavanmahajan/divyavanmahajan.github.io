---
title: "Nvidia Waves and Moats"
date: 2024-03-19
show: stratechery
url: "https://stratechery.com/2024/nvidia-waves-and-moats/"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson argues Nvidia's GTC Blackwell launch shows a company that has found its use case in generative AI but must rebuild a software moat that the same wave is eroding."
tags: ["nvidia", "semiconductors", "ai-infrastructure", "moats", "inference"]
source_transcript: "stratechery/episodes/2024/03/2024-03-19-nvidia-waves-and-moats.md"
draft: false
---

## Thesis

Ben Thompson argues that Nvidia's GTC keynote, held in an arena of about 11,000 seats, was notable mostly as spectacle, and that its focus on the Blackwell chip reflects a company that now knows its dominant use case. The same generative AI wave, however, raises the incentive and ability for customers to escape CUDA, so Nvidia is trying to build new lock-in through software such as NIM.

## Key points

- **A Windows 95 moment.** Thompson compares the event to the 1995 Windows 95 launch, and contrasts its tight focus with GTC 2022, where Jensen Huang spent more time on use cases and CUDA libraries for a market that had not yet found product-market fit.
- **Blackwell is bigger.** He notes Blackwell is two dies fused into one chip, and that the GB200 NVL72 rack links 72 GPUs; Nvidia claims a 30x inference gain over the same number of H100s and a 25x reduction in cost and energy.
- **Parallelism, not speed.** In Nvidia's training comparison both runs take 90 days; Thompson explains that Blackwell, like Hopper, is on TSMC's 4nm process, so gains come from needing fewer GPUs and less power.
- **Pricing restraint.** Citing a report that has since disappeared, he says Blackwell costs twice as much to make as Hopper while Nvidia raises prices less than expected, possibly due to AMD and customers building their own chips.
- **NIM as a new moat.** Nvidia Inference Microservices are pre-built containers that Huang pitches as building blocks for teams of AI agents; Thompson points out they only run on Nvidia GPUs, alongside DGX Cloud as another lock-in attempt.

## Quotes

> "both the pressure to and the possibility of escaping CUDA is higher than it has ever been" — Ben Thompson

> "NIM’s are another attempt to build lock-in." — Ben Thompson
