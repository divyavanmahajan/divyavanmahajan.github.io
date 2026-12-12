---
title: "Building Safer AI Agents: Zero Trust & Risk Management"
date: 2026-12-10
show: practical-ai
episode: 384
url: "https://share.transistor.fm/s/0c5ed172"
youtube: "https://www.youtube.com/watch?v=B8AH3D9eSqE"
duration_min: 46
hosts: ["Chris Benson"]
guests: ["Brendon Ford"]
description: "Enterprise agents need zero-trust permissions scoped to each task, strong observability and risk management that enables rather than blocks, argues SuiteFiles product head Brendon Ford."
tags: ["agents", "zero-trust", "risk-management", "enterprise-ai", "security"]
source_transcript: "practical-ai/episodes/2026/12/2026-12-10-building-safer-ai-agents-zero-trust-risk-management.md"
draft: false
---

## Thesis

Brendon Ford, Head of Product at SuiteFiles, argues that older software lessons still apply to agentic AI. These include least privilege, segregation of duties, observability and supply-chain due diligence. Agents can work around the clock and at scale, so these principles matter more than before. He also argues that risk management should help the business adopt agents rather than act as a brake.

## Key points

- **Use it internally first.** Ford says SuiteFiles adopts agentic tools inside its own business before shipping them, so it faces the same safety and tooling questions its customers will ask. A recurring customer question is whether their data trains models, although most product companies only run inference.
- **Shadow AI is common.** Customers, mostly professional services firms, often say they don't use AI. Surveys of their staff show people using Copilot and unpaid OpenAI accounts, which risks data leakage. Few of these firms have policies or ways to share skills across the business.
- **Supply-chain awareness is rising.** Ford says customers have become more alert to subprocessor risk over the last 18 to 24 months. SuiteFiles is cutting the number of subprocessors it uses, aligning on Microsoft and considering self-hosting open-source models.
- **Scope agents to the task.** In SuiteFiles' document-request scenario, an agent should only see the documents tied to its task. Ford pairs this with a human in the loop and audit trails, so customers can see which documents the agent touched.
- **Don't overload humans.** Chatty agents that constantly ask for approval lead people to "just say yes." Ford also notes that 50-page Claude documents replace what used to be five pages. He says decisions need to be easy to digest.
- **Risk management as enablement.** Ford recommends risk registers, scoring and escalation, plus tabletop exercises and continuous evals. He is not comfortable giving an agent delegated authority to spend a million dollars. Looking ahead, he hopes agents will capture retiring workers' knowledge to support graduates and automate mundane work.

## Quotes

> "I don't think there's anything wrong with having an always on agent, but not an always permissioned agent." — Brendon Ford

> "risk management can't be the department of no. It needs to be the department of empowerment." — Brendon Ford
