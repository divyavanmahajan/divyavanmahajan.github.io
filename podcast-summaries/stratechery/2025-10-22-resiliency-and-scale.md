---
title: "Resiliency and Scale"
date: 2025-10-22
show: stratechery
url: "https://stratechery.com/2025/resiliency-and-scale/"
youtube: "https://www.youtube.com/watch?v=j8IhpktHrfc"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson argues that cheaper communication and transport promised resiliency in theory but, through scale and inertia, concentrated dependency, from AWS US-East-1 to China's rare earths."
tags: ["cloud-infrastructure", "supply-chain", "rare-earths", "globalization", "resiliency"]
source_transcript: "stratechery/episodes/2025/10/2025-10-22-resiliency-and-scale.md"
draft: false
---

## Thesis

Ben Thompson links two stories: China's rare earth export controls announced on October 9 and the October 20 DNS outage in AWS's US-East-1 region. He argues that lowering the cost of moving bits or atoms should have increased resiliency, but in practice everyone gravitated to the cheapest, largest location, so scale and inertia created single points of failure. Restoring resiliency, he says, requires accepting cost and destroyed value.

## Key points

- **US-East-1 as a failure point.** Thompson traces how Northern Virginia's cheap power, land and early Internet exchange drew AOL and then AWS's first data center in 2006. US-East-1 became the default region with the most capacity and newest features, so one region going down affected nearly everyone, despite packet switching being designed to survive node loss.
- **Best practices versus followed practices.** He notes redundancy is best practice but often not followed, and that AWS itself has had dependencies on US-East-1.
- **Rare earths and China.** Quoting his 2016 article "The Brexit Possibility", Thompson recalls how jet airliners, transpacific telephone cables and standardised containers enabled offshoring. Scale and inertia then centred nearly the whole rare earth chain in China, while competing projects were undercut by Chinese supply.
- **Apple's dependency.** Citing Tim Cook's doctrine of owning primary technologies, Thompson argues Apple's most important capability, manufacturing at scale, is ultimately controlled by China rather than Apple.
- **Information resiliency.** In what he calls a possibly controversial take, Thompson argues that by 2020 information was centralised on Facebook, Twitter and YouTube, which narrowed acceptable COVID discourse. He sees the alternatives that emerged after Elon Musk bought Twitter (Threads, Mastodon, BlueSky) as restoring resiliency through multiple forums.
- **The cost of fixing it.** He expects businesses can pay to remove US-East-1 dependencies, but is far less optimistic about accepting the larger, longer costs of moving physical supply chains away from China.

## Quotes

> "the Internet in practice is less resilient than it was 20 years ago." — Ben Thompson

> "the true price being paid for global efficiency is national resiliency." — Ben Thompson
