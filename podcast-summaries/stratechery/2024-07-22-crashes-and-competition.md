---
title: "Crashes and Competition"
date: 2024-07-22
show: stratechery
url: "https://stratechery.com/2024/crashes-and-competition/"
hosts: ["Ben Thompson"]
guests: []
description: "Thompson argues the CrowdStrike outage stems from European regulators forcing Microsoft to keep Windows' kernel open, and warns against freezing technology decisions in time."
tags: ["crowdstrike", "microsoft", "cybersecurity", "regulation", "european-union", "operating-systems"]
source_transcript: "stratechery/episodes/2024/07/2024-07-22-crashes-and-competition.md"
draft: false
---

## Thesis

Ben Thompson argues that the CrowdStrike outage was possible because Windows still lets third-party security software run in kernel space, a design Microsoft tried to close in the 2000s but abandoned under European antitrust pressure. He uses the episode to argue that regulators should accept trade-offs and let technology improve, rather than locking in old assumptions such as operating-system openness as permanent grounds for competition.

## Key points

- **Kernel versus user space.** Thompson explains that a crash in user space only kills a program, while a crash in the kernel takes down the whole computer, which is why CrowdStrike's faulty update hit 8 million machines, according to Microsoft. Apple and Linux were unaffected because they lock third parties out of the kernel.
- **The PatchGuard fight.** In 2005 and 2006 Microsoft introduced PatchGuard ahead of Windows Vista; McAfee CEO George Amenuk protested in an open letter and Symantec complained to E.U. regulators, after which Microsoft backed down. The Wall Street Journal reports a Microsoft spokesman citing a 2009 understanding with the European Commission.
- **Compounding errors.** Thompson says CrowdStrike created a faulty file, failed to test it and shipped it to all customers at once, but sees kernel access as the more fundamental issue.
- **Concentration critique misplaced.** He disputes FTC Chair Lina Khan's tweet about concentration, noting CrowdStrike is apparently on only 1% of Windows PCs and that 99% of Windows computers were unaffected, yet Microsoft took the public relations hit.
- **Incentives and counterarguments.** Thompson asks whether any company is more motivated than Microsoft to avoid such failures. He presents Cloudflare CEO Matthew Prince's warning against consolidating security in Microsoft, agrees in theory, but disagrees in this case.
- **Frozen in time.** He connects this to his criticism of E.U. product stasis, while acknowledging Apple's App Store raises hard questions.

## Quotes

> "In this case, people all over the world suffered because Microsoft was never allowed to implement a shift in security that it knew was necessary two decades ago." — Ben Thompson

> "More broadly, regulators need to understand that everything is a trade-off." — Ben Thompson
