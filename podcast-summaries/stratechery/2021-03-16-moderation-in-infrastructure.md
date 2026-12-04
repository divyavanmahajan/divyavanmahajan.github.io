---
title: "Moderation in Infrastructure"
date: 2021-03-16
show: stratechery
url: "https://stratechery.com/2021/moderation-in-infrastructure/"
hosts: ["Ben Thompson"]
guests: []
description: "Drawing on interviews with Stripe, Microsoft, Google Cloud and Cloudflare leaders, Thompson argues infrastructure companies should default to neutrality, defer to layers above them, and rely on predictable process."
tags: ["content-moderation", "cloud-infrastructure", "internet-governance", "platforms", "due-process"]
source_transcript: "stratechery/episodes/2021/03/2021-03-16-moderation-in-infrastructure.md"
draft: false
---

## Thesis

Ben Thompson extends his earlier framework that moderation should depend on position in the stack. User-facing platforms such as Facebook and Twitter may moderate freely, but the infrastructure layer beneath them carries different obligations. Based on interviews with four executives, he argues infrastructure providers should lean hands-off, delegate responsibility to the services they host, and act through predictable, proactive process rather than in the heat of a crisis.

## Key points

- **The line in the stack.** Microsoft's Brad Smith describes a top layer where services control content, are public-facing and prone to virality; Cloudflare's Matthew Prince says the bar to act should be extremely high that low in the stack; Stripe's Patrick Collison stresses neutrality at the infrastructure level.
- **Your layer, your responsibility.** Collison says Stripe suspended the Trump campaign's direct accounts but expects platforms built on Stripe to set their own policies. Google Cloud's Thomas Kurian notes it is often not technically feasible to cut off a single tenant of a SaaS customer.
- **Proactive process.** Smith says concerns should be raised before a customer is reliant on Microsoft; Kurian says Google updates its Acceptable Use Policy on a set cadence rather than reacting to individual crises.
- **Parler.** Collison and Prince question acting under sudden pressure; AWS says in a court filing it warned Parler repeatedly. Thompson argues that if AWS found Parler unacceptable it should have moved sooner, as Microsoft appears to have done with Gab.
- **Global rules.** Smith and Kurian favour one global model for efficiency, while Prince expects country-specific rules under the rule of law. Thompson warns consistency could produce a lowest-common-denominator outcome and suggests public clouds prepare for geographically distinct policies.

## Quotes

> "The seeming arbitrariness of the decision was directly related to the lack of proactive management on AWS’s part." — Ben Thompson

> "That will mean some difficult decisions, which is why it’s better to make a commitment to neutrality and due process now." — Ben Thompson
