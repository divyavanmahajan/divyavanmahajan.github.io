---
title: "Meltdown, Spectre, and the State of Technology"
date: 2018-01-08
show: stratechery
url: "https://stratechery.com/2018/meltdown-spectre-and-the-state-of-technology/"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson explains the Meltdown and Spectre processor flaws and argues Spectre mirrors the state of tech: systems optimised for performance or engagement, built without imagining bad actors."
tags: ["security", "processors", "cloud-computing", "speculative-execution", "tech-platforms"]
source_transcript: "stratechery/episodes/2018/01/2018-01-08-meltdown-spectre-and-the-state-of-technology.md"
draft: false
---

## Thesis

Ben Thompson walks through the Meltdown and Spectre processor vulnerabilities in plain terms and then uses Spectre as a stand-in for the industry at large. He argues that, like processor designers, Internet companies built ingenious systems optimised for one goal without imagining how bad actors might abuse them, and that the only option now is to muddle through.

## Key points

- **Why it matters for the cloud.** Thompson explains that both flaws let a non-privileged user read data they should not see, such as keys or passwords. That threatens multi-tenant services like AWS, whose virtual machines ultimately depend on trust in the processor.
- **The memory hierarchy.** He describes registers, cache, main memory and storage, citing a Jeff Atwood post (drawing on Jim Gray) to show how slow data fetches are compared with computation. Processors compensate with speculative execution: guessing and computing ahead.
- **Meltdown as a bug.** Using an intern packing clothes for Seattle weather, Thompson explains that Meltdown speculatively reads privileged data before checking permission, leaving traces in cache. He calls it a design flaw, notes it also affects Apple's processors despite Intel's protests, and says it can be patched in software at a performance cost.
- **Spectre as design.** Spectre works by training the branch predictor so another user's data is briefly parked in cache. Thompson argues this is the processor working as intended, which is why it affects all processors and cannot be fixed in software; new chips are needed.
- **The state of technology.** In place of his usual year-end post, Thompson links Spectre to Facebook, Google/YouTube and the wider Internet: nobody intended the harm, the benefits may outweigh the downsides, and past decisions cannot be undone.

## Quotes

> "computers are really stupid; what makes them useful is that they are stupid really quickly." — Ben Thompson

> "Spectre is something else entirely: this is the processor acting as designed." — Ben Thompson
