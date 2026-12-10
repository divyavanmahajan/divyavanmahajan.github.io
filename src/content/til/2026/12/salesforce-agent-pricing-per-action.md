---
title: "Salesforce Agent Pricing: You Pay per Action, Not per Outcome"
description: "How Salesforce now bills AI agents (Flex Credits per action, a $2 conversation, seats with a pooled allowance, and a new $0.01/$0.10 meter for outside agents), why none of it is true outcome pricing, and how to turn it into a cost per outcome yourself."
pubDate: 2026-12-09
tags: ["salesforce", "agentforce", "pricing", "ai-agents", "mcp", "platform-strategy"]
draft: false
---

Today I learned that "pay for what the agent does" and "pay for what the agent achieves" are very different meters. Salesforce bills its agents for **actions**, not **outcomes**. If you want a cost per resolved case, you have to build it yourself.

The trigger was Michael Neubarth's November round-up on [Unvarnished Reviews](https://unvarnishedreviews.com/whats-hot-enterprise-ai-agents-november-2026), which puts Salesforce, Microsoft and ServiceNow pricing side by side. I checked the Salesforce figures against [Salesforce's own announcement](https://www.salesforce.com/news/stories/agents-pricing-packaging-update/) of 2 December 2026.

## The three ways Salesforce charges

1. **Per action (Flex Credits).** $500 buys 100,000 credits. One Agentforce action uses 20 credits, so $0.10. A voice action is $0.15. This has been the model since [May 2025](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/).
2. **Per conversation.** $2 for a conversation, whatever happens in it. This is the closest Salesforce gets to an outcome price, but you pay for a conversation that fails too.
3. **Per seat.** Per-user licences. Since December, every seat also brings a pooled monthly allowance of actions for personal agents.

## The new meter for agents from outside

On 2 December Salesforce added a meter for agents that reach Salesforce through MCP or its APIs, including agents from other vendors:

- **Personal agents** act for one signed-in user and can do only what that user can do. No extra charge. Each licence adds actions to a pool: 200 a month on Starter and Pro Suite, 500 on Enterprise and Unlimited, 5,000 on Core and Advanced, 12,500 on Max and Agentforce 1.
- **Enterprise agents** run a process without a human seat and are metered from the first action:
  - **Standard action:** one create, read, update or delete on one object. 2 credits, $0.01.
  - **Advanced action:** work across objects, business process APIs, or anything that fires a Flow or Apex trigger. 20 credits, $0.10.
- Discovering and describing the org is free. Failed calls are not charged.
- Every agent must register and identify itself. Metering starts only after at least 30 days' written notice. Existing personal agents must be registered by 8 March 2027.

The catch is the trigger rule. Salesforce says a simple record update that fires a Flow or Apex trigger "counts as Advanced, because that's the work the platform actually does." So the same update costs $0.01 in one org and $0.10 in another, depending on automation you built and already pay for. Unvarnished Reviews notes that the $0.10 advanced price is the same as the 2025 action price, and that Salesforce gives no cost basis for the 10x gap.

## Why this is not outcome pricing

Outcome pricing means you pay when the result happens: a resolved ticket, a booked meeting. Intercom's Fin charges per resolution. On [The Cognitive Revolution](/podcasts/cognitive-revolution/2025/10/the-customer-service-revolution-building-fin-with-eoghan-mccabe-fergal/), Eoghan McCabe said the $0.99 price lost money at launch, because a resolution cost about $1.21 to deliver.

Salesforce's meters move the risk to the buyer. A badly designed agent that takes twelve actions to fail costs more than a good one that succeeds in four. Vendors have reasons to avoid outcomes. On [Latent Space](/podcasts/latent-space/2026/06/satya-nadella-no-priors-x-latent-space-crossover-special-at-microsoft/), Satya Nadella said "most people love outcomes until they have an outcome," because then it is like giving away a royalty. Linear's COO told [Latent Space](/podcasts/latent-space/2026/11/why-linear-says-issue-tracking-is-dead-cristina-cordova-coo/) that outcome pricing is hard for most of its functions, so it charges for AI usage based on its own costs. Buyers are not keen either: in a CIO survey covered on [The AI Daily Brief](/podcasts/ai-daily-brief/2025/06/16-ways-enterprise-ai-is-changing/), only 15% preferred outcome pricing, and 47% named the lack of clear, measurable outcomes as the main problem with it.

## How to get a cost per outcome anyway

1. **Pick one workflow**, such as a refund request.
2. **Count its actions** and mark each as standard or advanced. Check which updates fire Flows or triggers.
3. **Multiply by volume** and add platform fees and model costs from your own harness.
4. **Divide by resolved cases**, not attempts. That gives you cost per outcome. Compare it with today's cost per case.
5. **Until Salesforce answers in writing**, budget any update with required automation at the advanced rate. Ask whether a call that fires several Flows counts once or several times.

Microsoft and ServiceNow use different meters again (seats plus consumption, and platform tiers with "assists"). I compared the three platforms layer by layer in [The System-of-Action Wars](/posts/2026/12/saas-vendor-agent-layers-compared/).

## References

- Michael Neubarth, "[What's Hot in Enterprise AI Agents](https://unvarnishedreviews.com/whats-hot-enterprise-ai-agents-november-2026)", Unvarnished Reviews, November 2026.
- Salesforce, "[How Agents Will Work with Salesforce, and What It Will Cost](https://www.salesforce.com/news/stories/agents-pricing-packaging-update/)", 2 December 2026.
- Salesforce, "[Agentforce flexible pricing](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/)", 15 May 2025.
