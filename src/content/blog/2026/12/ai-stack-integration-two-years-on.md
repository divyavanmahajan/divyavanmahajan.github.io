---
title: "The Other Axis: Who Integrates the AI Stack, Two Years On"
description: "My last post asked who will own the customer in agentic commerce. Ben Thompson's 2024 essay on AI integration and modularization asks the question one layer down: who owns the stack. Here is what it argued, how it has played out by late 2026, and how the two views fit together."
pubDate: 2026-12-04
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["platform-strategy", "integration", "modularization", "ai-strategy", "aggregation-theory"]
series: "platform_plays-002"
draft: true
linkedin: false
---

My [last post](/posts/2026/12/ai-shopping-agents-platform-plays/) looked at platform plays **across** the market: agents, marketplaces, protocols and card networks, each trying to own the customer's intent. Ben Thompson's essay [*AI Integration and Modularization*](https://stratechery.com/2024/ai-integration-and-modularization/) (June 2024, also a [video essay](https://www.youtube.com/watch?v=A4e693Vbwdo)) asks the same question in the other direction: **down** the technology stack. Should one company build the chips, the cloud, the model and the app, or will each layer become a swappable component?

It extends the platform post rather than repeating it. Read together, the two give a fuller map.

## The argument

Thompson starts with the classic theory:

- **Coase:** a firm brings an activity inside when that costs less than buying it in the market.
- **Christensen:** when products are not yet good enough, integrated companies win, because standard interfaces take away the design freedom needed to push performance. Once products overshoot what customers need, modular players win on cost and speed.
- **Thompson's own amendment (2013):** in consumer markets, integration can win for good. Users value the experience, which economists' cost models ignore. Apple is the proof.

He then maps the AI players in mid-2024:

- **Google is the integrated one.** It has its own TPUs, its own cloud, Gemini models, Vertex AI and its own apps. Satya Nadella calls it "the Apple or maybe the new Google model".
- **AWS is the modular one.** It treats models as commodities on Bedrock and bets that "data gravity" (customers use AI where their data already is) matters most.
- **Microsoft sits in the middle,** at first by integrating tightly with OpenAI. After OpenAI's near-collapse in November 2023 it hedged towards abstracting models away.
- **Meta integrates the model with its own apps,** and open-sources Llama to gain the benefits of wide use.
- **Databricks** makes data and model the points of integration.
- **Nvidia** benefits from the fragmentation. Its CUDA moat is weaker now that most development happens on top of LLMs, but it out-iterates the hyperscalers' in-house chips.

His conclusion is a bet against integration: models will differ, but not enough to escape being commodities. The value will go to platforms "that treat models like processors", so horizontal reach beats vertical integration. "It is up to Google to prove me wrong."

## How it has played out (late 2026)

Two and a half years on, the evidence points both ways. Here is what my podcast feeds have picked up:

- **Google has pressed the integration case.** On Latent Space (1 December 2026), DeepMind's head of post-training says that in the Gemini 4 era "we're training Frontier models, we're launching Frontier models". His colleague points to vertical integration with TPUs as a planning advantage, and about 100,000 Google engineers code in the company's own Antigravity tool.
- **Amazon has moved up the stack.** In the AI Daily Brief episode [*Bezos Is Back With America's Best Open AI Model*](/podcasts/ai-daily-brief/2026/12/bezos-is-back-with-americas-best-open-ai-model/), Amazon releases Ergo, a 1.1-trillion-parameter open-weights model that runs on Bedrock or on your own hardware. Amazon's modular bet now includes making a top model of its own, which suggests that leaving the model layer entirely to others felt too risky.
- **Microsoft completed the hedge.** By mid-2026 Nadella was describing Microsoft as a model-agnostic platform with more than 11,000 models, including its own MAI family ([AI Daily Brief, July 2026](/podcasts/ai-daily-brief/2026/07/6-questions-every-enterprise-has-to-answer-about-ai/)). On [The Pragmatic Engineer](/podcasts/pragmatic-engineer/2026/11/software-engineering-after-code-becomes-cheap-with-satya-nadella/) he gave the clearest version of Thompson's thesis: a firm should be able to swap any model and still improve on its own private evaluation. That is "models as processors", stated by the CEO.
- **Meta took integration all the way to the user.** Muse is a model, an agent, apps and now a device, and Meta uses it as a shopping agent. That is where my platform post started.

## How the two views fit together

Put the two posts side by side and you get two axes of the same game:

- **Across the market (the platform post):** who owns the customer's intent. That is agents versus marketplaces versus protocols versus payment networks.
- **Down the stack (this essay):** who owns the components. That is chips, cloud, model, platform and app.

The firms with the strongest hand play on both axes. Google is integrated down the stack *and* reaches customers through Search, Android and Gemini. Meta integrates model and app *and* owns the attention. Amazon owns the shopping front door and is now hedging down the stack with Ergo. OpenAI leads at the model layer but [retreated from checkout](https://www.cnbc.com/2026/03/24/openai-revamps-shopping-experience-in-chatgpt-after-instant-checkout.html), which shows how hard it is to own the customer without fulfilment and trust.

Thompson's framework also helps predict which way a layer will go. Where the product is not yet good enough, integration wins: frontier models, agents that actually complete purchases, and long-context or low-cost inference. Once a layer is good enough, it turns modular and commoditises: today's mid-tier models, and probably chat interfaces. Agentic shopping is still in the not-good-enough phase. That would explain why the integrated players (Amazon with Rufus, Walmart with Sparky, Meta with Muse) are holding up better than the open, modular checkout attempts.

## What I take from it

- **For buyers of AI, Thompson's 2024 bet is the safe default.** Keep the model swappable, keep your own evaluations, and put your effort into data and context, which are the parts you own. Nadella's "swap the model and still hill-climb" test is a good architecture principle.
- **Integration still pays at the frontier.** Choose integrated platforms where you need the best possible result today, but keep an exit route for when that layer commoditises.
- **Look at both axes when you assess a vendor:** how much of the stack it controls, and whether it owns the customer relationship. A vendor strong on only one axis is easier to substitute.

## References

- Ben Thompson, "[AI Integration and Modularization](https://stratechery.com/2024/ai-integration-and-modularization/)", Stratechery, June 2024 ([video essay](https://www.youtube.com/watch?v=A4e693Vbwdo)).
- Ben Thompson, "What Clayton Christensen Got Wrong", Stratechery, 2013.
- Clayton Christensen and Michael Raynor, *The Innovator's Solution*, 2003; Ronald Coase, "The Nature of the Firm", 1937.
- Latent Space, "How Gemini 4 Put Google DeepMind Back at the Frontier", 1 December 2026.
- The AI Daily Brief, "[Bezos Is Back With America's Best Open AI Model](/podcasts/ai-daily-brief/2026/12/bezos-is-back-with-americas-best-open-ai-model/)", 2 December 2026.
- The Pragmatic Engineer, "[Software engineering after code becomes cheap with Satya Nadella](/podcasts/pragmatic-engineer/2026/11/software-engineering-after-code-becomes-cheap-with-satya-nadella/)", November 2026.
- Part 1: "[Every Disintermediation Is a Reintermediation](/posts/2026/12/ai-shopping-agents-platform-plays/)".
