---
title: "Cloudflare’s Disruption"
date: 2021-09-30
show: stratechery
url: "https://stratechery.com/2021/cloudflares-disruption/"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson argues Cloudflare's R2, an S3-compatible store with no egress fees, attacks AWS's margins and lock-in and could anchor a modular cloud that AWS cannot easily copy."
tags: ["cloud-computing", "disruption", "cloudflare", "aws", "object-storage"]
source_transcript: "stratechery/episodes/2021/09/2021-09-30-cloudflares-disruption.md"
draft: false
---

## Thesis

Ben Thompson reads Cloudflare's R2 object storage launch through Clay Christensen's disruption theory. He sees Cloudflare as a new-market disruptor that is now moving up-market. Its global network makes bandwidth a fixed cost that is already paid for, so it can drop the egress fees that support both AWS's margins and its customer lock-in. Thompson argues that free access to data could become the base of a modular cloud, and that AWS's integrated model would struggle to answer it.

## Key points

- **New-market roots.** Thompson recalls Matthew Prince citing Christensen at TechCrunch Disrupt 2010. He argues that incumbents never responded because Cloudflare served the long tail of websites, and that Workers and now R2 are taking it up-market.
- **Why AWS won.** Renting compute removes the need to build for peak demand, overbuild for growth, and carry large fixed costs. Thompson credits this with enabling the angel ecosystem. He reports that AWS made $4.2 billion in profit on $14.9 billion in revenue last quarter.
- **Egress as lock-in.** S3 now charges $0.09 per gigabyte moved out and nothing to move data in. Thompson cites Cloudflare's "Hotel California" blog post, co-written by Prince, which estimated a 7959% margin on US/Canada egress.
- **Zero marginal cost bandwidth.** Thompson argues that Cloudflare's existing DDoS and CDN network gives it bandwidth at no marginal cost. That lets it charge only for storage and operations.
- **Modular disruption.** Citing Christensen on modularity, he suggests R2 could support best-of-breed compute from other vendors. AWS, he argues, cannot modularize without hurting itself.
- **Small but additive.** Cloudflare had $152 million in revenue last quarter. Prince says it is aiming to become the fourth major public cloud. Thompson expects any growth to come mostly from new companies, firms not yet on the cloud, and a fragmenting Internet rather than from AWS customers.

## Quotes

> "S3’s margin is R2’s opportunity." — Ben Thompson

> "bandwidth is a fixed cost, not a marginal one." — Ben Thompson
