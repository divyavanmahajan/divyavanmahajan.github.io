---
title: "Don't Just Add Agents, Redesign the Organization"
description: "BCG argues that plugging AI agents into today's org chart repeats the RPA mistake: more efficient, not more competitive. A summary of its four paths for deploying agents and its advice to design for agents that will be much stronger, with what the podcasts say about dark factories, org charts and managers, and what I take from it as an architect."
pubDate: 2026-12-18
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["ai-agents", "ai-strategy", "transformation", "leadership", "agent-governance"]
series: "agentic_org-001"
draft: false
linkedin: false
---

BCG published a short, sharp piece this month: [Building Agentic Organizations for Today and Tomorrow](https://www.bcg.com/publications/2026/redesign-organizations-for-ai-agents) by Stephen Robnett (4 December 2026). Its argument fits in one line: if you only add agents to the organization you have, you will end up, in its words, with "far more agents and much the same organization."

Here is the article in summary, then what the podcasts add and what I take from it.

*This is part 1 of the agentic organizations series. [Part 2: When Agents Write the Code, Redesign the Software Team](/posts/2026/12/agentic-software-development/) applies the same lens to software development.*

## The argument

CIOs feel pulled two ways: use today's agents inside existing processes, or plan for future agents that could re-engineer the whole company. BCG's answer is to do both. Most companies start with the first. The risk is staying there too long while startups already run end-to-end agentic businesses. The edge, BCG says, won't come from making engineering or a call centre 20% more efficient. It will come from re-engineering the structure itself (management layers, handoffs and approval steps) before competitors do.

## Why organization design matters more now, not less

Today's agents can rarely run a whole business process alone. Give a swarm of agents a complex goal and it starts to resemble a company: specialists, each with a slice of the work. That split needs coordination. When no one owns the whole workflow, agents duplicate work or stall decisions.

So the classic disciplines matter more than ever: clear roles and decision rights, fewer silos, the right metrics and a way to escalate problems. BCG goes further and says good organization design can become a source of advantage.

## Four paths for deploying agents now

1. **Agents as tools, everywhere.** Make agentic tools widely available in every function.
2. **Role by role.** Redesign jobs around more capable agents, so people spend more time on judgment and complex work.
3. **An agentic "dark factory".** Run an agent-native version of a function alongside the existing one, until it has earned enough trust to take over.
4. **Ground-up design.** Build agent-first functions from scratch.

Large companies find the first two easiest because they fit the current structure. BCG's point is that this is exactly their weakness.

## The RPA lesson

Many enterprises used robotic process automation to automate their existing processes instead of rethinking them. It made them more efficient, not more competitive. BCG expects the same with agents, only bigger: firms get so busy fitting agents into existing structures that they never ask whether those structures are still needed. Meanwhile digital natives design their functions around agents from the start.

## Design for the agents you'll have, not the ones you have

BCG's most useful advice for anyone planning a programme: don't design for today's agent capabilities. The capabilities you scope at the start will not be the ones you need at the end, so assume agents will be much stronger by launch. Its four steps:

- Use early deployments to find which workflows, organizational boundaries and decision rights really need to change.
- Adopt incrementally, to build skills, confidence and institutional learning.
- Pick one function (contact centre, engineering, finance or operations) and run an agent-native operating model alongside the current one.
- Build technology and governance foundations that let better agents slot in without another big transformation.

And a warning about ownership: CIOs can explore these options, but business leaders have to act on them.

## What the podcasts add

The shows I follow back the argument and push back on one part of it.

- **Redesign beats bolt-on.** On the [McKinsey podcast](/podcasts/mckinsey/2026/07/the-real-ai-advantage/), the advice from *Rewired* is the same: pick a domain and redesign its processes, rather than deploying AI on the old ones.
- **The org chart is starting to bend.** Glean's Rebecca Hinds said on [The Cognitive Revolution](/podcasts/cognitive-revolution/2026/06/babysitting-the-machine-glean-s-rebecca-hinds-on-the-hidden-human-labo/) that some customers already staff project teams dynamically with AI instead of following the static org chart. Ethan Mollick, quoted on [The AI Daily Brief](/podcasts/ai-daily-brief/2026/10/how-to-choose-your-personal-ai-agent/), described agents organising their own work as "the bitter lesson applied to the org chart."
- **Managers don't disappear, their job changes.** Charity Majors described middle management on [The Pragmatic Engineer](/podcasts/pragmatic-engineer/2026/08/stop-being-skeptical-about-ai-for-development-with-charity-majors/) as sense-making and giving context. Agents need exactly that.
- **The bottleneck moves.** On [The Cognitive Revolution](/podcasts/cognitive-revolution/2026/10/ai-am-carbon-in-the-arena-mistral-s-le-chonk-the-agent-run-economy-fer/), a founder argued that in an agent-native company the constraint is stating good ideas clearly, not people to execute them.
- **Scepticism about dark factories.** Atlassian's Mike Cannon-Brookes, on [Latent Space](/podcasts/latent-space/2026/12/dark-factories-are-total-bullshit-atlassian-ceo-mike-cannon-brookes/), called the idea that dark factories will build technology by themselves "a total bullshit idea". BCG's version is more careful: run the agent-native function *alongside* the old one until it earns trust. That parallel run is the point.

## What I take from it as an architect

**1. Decide which path each function is on, out loud.** Most companies are doing paths 1 and 2 by default. That's fine as a start, but it should be a choice, with at least one function on path 3 so you learn what the structure could look like.

**2. Decision rights are architecture now.** When a workflow is split across agents, someone has to own the end-to-end outcome, and the escalation path has to be designed. That belongs in the agent control layer, alongside identity, policy and audit, not in a slide.

**3. "Design for adaptability" means stable layers.** The way to let better agents slot in without a new transformation is a clear separation of the interaction layer, the [agent harness](/posts/2026/12/agent-harness-compared/), [enterprise context](/posts/2026/12/enterprise-context-layers-compared/) and the control plane. Swap the agent; keep the layers.

**4. Measure the structure, not only the efficiency.** A 20% faster process inside the same five handoffs is the RPA outcome. Track handoffs removed, approval steps cut and decision time, alongside cost per case.

## References

- Stephen Robnett, [Building Agentic Organizations for Today and Tomorrow](https://www.bcg.com/publications/2026/redesign-organizations-for-ai-agents) (page title "How to Redesign Organizations for AI Agents"), BCG, 4 December 2026.
- Podcast summaries linked above, from McKinsey, The Cognitive Revolution, The AI Daily Brief, The Pragmatic Engineer and Latent Space (June to December 2026).
