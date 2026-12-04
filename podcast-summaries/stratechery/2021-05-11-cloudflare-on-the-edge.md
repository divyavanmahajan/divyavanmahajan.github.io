---
title: "Cloudflare on the Edge"
date: 2021-05-11
show: stratechery
url: "https://stratechery.com/2021/cloudflare-on-the-edge/"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson argues Cloudflare's edge-first architecture, especially Workers and Durable Objects, positions it for a world where data sovereignty and politics matter more than cloud economics."
tags: ["cloudflare", "edge-computing", "cloud", "data-sovereignty", "disruption"]
source_transcript: "stratechery/episodes/2021/05/2021-05-11-cloudflare-on-the-edge.md"
draft: false
---

## Thesis

Ben Thompson argues that Cloudflare's real opportunity is not low latency but sovereignty. Centralised public clouds win on economics, but if countries increasingly demand that data stay within their borders, Cloudflare's network, built from the edge in, can handle local rules far more easily than Amazon, Microsoft or Google.

## Key points

- **Disruptive origins.** Thompson recounts Matthew Prince's 2010 TechCrunch Disrupt launch and maps it to Clayton Christensen's definition of disruption: a CDN that was free, simple, started with 5 servers and served fringe customers. Pairing it with DDoS protection gave Cloudflare data that improved the service with use.
- **Aspirational competitors.** Cloudflare's 2019 S-1 listed AWS, Google Cloud, Azure and Alibaba Cloud as competitors. Thompson notes the gap: $138 million in quarterly revenue versus AWS making $150 million a day.
- **Workers and Durable Objects.** Workers began as stateless JavaScript at the edge across 117 locations, adding a key-value store in 2018 and Workers Unbound and Durable Objects in 2020. Durable Objects move state close to users without developers choosing regions.
- **Latency is niche.** Thompson says most applications do not need edge performance; AWS has twenty-five regions and is good enough. He notes Prince's own admission that he over-talked IoT and driverless cars.
- **Sovereignty is the opportunity.** Prince's blog post points to data localisation rules in the EU, India, Brazil and China. Thompson argues Jurisdictional Restrictions for Durable Objects make compliance a per-object setting, whereas the big clouds require separate apps per region.
- **Internet 3.0.** In interviews, Brad Smith and Thomas Kurian described country-specific rules as very hard, while Prince called them easy for Cloudflare. Thompson sees that as the outsized upside beyond security and networking.

## Quotes

> "Durable Objects are not, in-and-of-themselves, going to kill the public clouds" — Ben Thompson

> "the destination with outsized upside, though, is Internet 3.0, and the resultant need for a service that routes around obstacles, not from nuclear war, but sovereign governments." — Ben Thompson
