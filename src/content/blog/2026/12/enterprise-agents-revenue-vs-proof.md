---
title: "Agent Revenue Is Real. Proof of Value Is Thin: Salesforce, Microsoft and ServiceNow in November 2026"
description: "A summary of Unvarnished Reviews' November round-up of enterprise AI agents: the vendors' growth numbers, the much weaker buyer surveys, three different pricing meters, Salesforce's new per-action charge for outside agents, and the checklist I'd use before signing."
pubDate: 2026-12-09
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["ai-agents", "platform-strategy", "salesforce", "agentforce", "servicenow", "microsoft-copilot", "pricing"]
series: "platform_plays-011"
draft: false
linkedin: false
---

Michael Neubarth's [November round-up on Unvarnished Reviews](https://unvarnishedreviews.com/whats-hot-enterprise-ai-agents-november-2026) is the best short read I've found on where enterprise AI agents stand commercially. It sets the three big system-of-action vendors side by side, Salesforce, Microsoft and ServiceNow, and asks a simple question: the vendors are selling a lot of agents, but are buyers getting value?

His answer: revenue is real, proof is thin, and each vendor now bills in a different way. Here is the article in summary, then what I take from it for this series.

## 1. The growth numbers all come from the sellers

Every headline figure is vendor-reported, and none is audited at product level:

- **Salesforce:** Agentforce annual recurring revenue passed $1.5 billion in the quarter to July 2026, up more than 240% on a year earlier. But from that quarter on, the figure also includes Slackbot and Headless 360, so it no longer lines up with the earlier series ($500 million-plus in October 2025, $1.2 billion in April 2026).
- **Microsoft:** 365 Copilot passed 30 million paid seats at the end of June, double January's 15 million. That is still a small share of 450 million commercial subscribers, and in October Microsoft talked about usage instead of seats.
- **ServiceNow:** subscription revenue of almost $4 billion in the third quarter, up 21%. It says AI contract value passed $1 billion and agentic deployments grew ninefold in nine months. A deployment count is not revenue, and contract value is not recognised revenue.

## 2. Buyer data trails far behind

Two 2026 surveys look from the buyer's side:

- **ETR, May 2026:** only 6.3% of enterprises evaluating Agentforce reported significant value and a likelihood to expand or buy, down from 11.8% in November 2025.
- **Futurum, first half of 2026 (820 decision makers):** 13.3% have reached the most advanced AI maturity stage. 55% name reliability and hallucinations as the top barrier, 53% privacy and security.

Neubarth reads this carefully. Spending is rising from a small base, and a falling share of happy evaluators fits a product moving from early adopters to average buyers. It doesn't prove the product failed. His test for any vendor that quotes deployments: what share of those agents finish the work end to end?

## 3. Three vendors, three meters

The meter decides how your bill behaves when usage grows:

- **Salesforce** charges per action through Flex Credits ($0.10 an action), $2 per conversation, or per user.
- **Microsoft** charges per seat plus agent consumption. Usage-based billing becomes the default for new Copilot Business purchases through partners in January to March 2027, with a default limit of 4,000 credits per user per month. A seat count no longer predicts the bill.
- **ServiceNow** prices by platform tier and quote, so you can't compare its cost per agent action with the others.

## 4. Salesforce now charges outside agents per action

The most concrete news is Salesforce's [2 December update](https://www.salesforce.com/news/stories/agents-pricing-packaging-update/). Every agent that reaches Salesforce through MCP or its APIs, including agents from other vendors, must register and identify itself.

- **Personal agents**, which act for one signed-in user, are included with a pooled monthly allowance per licence: from 200 actions on the smallest editions to 12,500 on the largest.
- **Enterprise agents**, which run a process without a human seat, pay from the first action: $0.01 for a standard action (one create, read, update or delete on one object) and $0.10 for an advanced one.
- Any update that fires a Flow or Apex trigger counts as advanced. The same task can cost ten times more depending on the automation your own team built, and you already pay for that automation.
- Metering starts only after at least 30 days' notice, and Salesforce says pricing may change.

Neubarth's sharpest point is about the 10x gap. Salesforce gives no cost basis for it, and the $0.10 advanced rate is exactly its 2025 price per action. The round numbers, in his words, "read as chosen prices and not measured costs." He also notes that weekly calls to Salesforce's MCP servers grew more than sixfold in a quarter: metering that traffic turns access outside agents already use into revenue.

I go through the meters in more detail, including how to turn them into a cost per resolved case, in my TIL [Salesforce agent pricing: you pay per action, not per outcome](/til/2026/12/salesforce-agent-pricing-per-action/).

## 5. The fight over the control layer

ServiceNow wants to be the control tower for agents other companies build: it expanded AI Control Tower, opened an MCP server for outside agents, and added a security suite built on Armis and Veza. Meanwhile Salesforce sells IT service agents and ServiceNow sells CRM agents. A company that runs both platforms can be offered two agents for the same ticket.

## 6. The buyer checklist

Neubarth ends with advice I'd sign up to:

1. **Ask for measured outcomes:** resolution rate, handoff rate and cost per resolved case from a reference customer your size.
2. **Inventory your agents** and ask which of their calls count as standard and which as advanced.
3. **Check the definition** behind any growth figure before comparing periods.
4. **Set spending caps and alerts** before consumption billing switches on.
5. **Price one workflow everywhere,** such as a refund request, all-in at your volume.
6. **Fix the data first.** An agent on messy records produces messy work at machine speed.
7. **Decide which platform hosts the agent** before two vendors quote you for the same job.
8. **Keep exit terms:** change-of-control and data export clauses.

## What it adds to platform plays

In [part 9](/posts/2026/12/saas-vendor-agent-layers-compared/) I compared these vendors layer by layer: interaction, context, harness and control. This article adds the commercial layer, and it points the same way. The systems of action are turning access into a meter. Your own agents can reach the data, but each call now has a price, and the price depends on rules the vendor sets.

Three things follow for architects:

- **The meter is part of the architecture.** Where an agent lives, and how many calls it makes into a SaaS platform, now changes the bill as much as the model does. Design for fewer, larger calls, and know which of your triggers fire.
- **Ask for outcomes, even when you can't buy them.** Outcome pricing is rare. Intercom's per-resolution price for Fin is the exception, and Satya Nadella said on [Latent Space](/podcasts/latent-space/2026/06/satya-nadella-no-priors-x-latent-space-crossover-special-at-microsoft/) that customers love outcome pricing only until they have an outcome. So measure the outcome yourself and divide the bill by it.
- **Portability is the hedge.** If the context and skills behind your agents can move, as the [Interoperable Context](/posts/2026/12/interoperable-context/) letter promises, a price change is a negotiation, not a trap.

## References

- Michael Neubarth, "[What's Hot in Enterprise AI Agents: Agentforce Passes $1.5B in Annual Recurring Revenue and Microsoft Counts 30 Million Copilot Seats, but Few Buyers Report Significant Value](https://unvarnishedreviews.com/whats-hot-enterprise-ai-agents-november-2026)", Unvarnished Reviews, November 2026. Sources available from the publisher on request.
- Salesforce, "[How Agents Will Work with Salesforce, and What It Will Cost](https://www.salesforce.com/news/stories/agents-pricing-packaging-update/)", 2 December 2026.
- Salesforce, "[Agentforce flexible pricing](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/)", 15 May 2025.
