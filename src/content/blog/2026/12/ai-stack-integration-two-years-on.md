---
title: "The Other Axis: Who Integrates the AI Stack, Two Years On"
description: "Ben Thompson's 2024 essay bet that AI models would become commodities and horizontal platforms would beat vertical integration. Two and a half years on, the framework holds but the answer has split in two: integration wins at the frontier, modularity a few months behind it."
pubDate: 2026-12-04
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["platform-strategy", "integration", "modularization", "ai-strategy", "aggregation-theory"]
series: "platform_plays-002"
draft: false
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

## Is it still right? (late 2026)

Two and a half years on, I checked the essay against what my podcast feeds have covered since autumn 2026, including Thompson's own recent writing. The figures below are as stated on the shows; I haven't verified them independently. The short version: **the framework holds, but the conclusion needs an update.** Christensen's rule still predicts well. Integration wins where things aren't yet good enough, and modularity wins once they are. In 2026, though, both are true at the same time, separated by a few months.

**Where he was right: below the frontier, models are commodities**
- **Open models trail by months, not years.** Hugging Face puts the open-model frontier at roughly two to five months behind the best closed models (AI Daily Brief, 2 December). Misha Laskin says on No Priors that token share on routing gateways such as OpenRouter flipped from 70/30 closed/open to 70/30 open/closed in about six months. On No Priors, CrowdStrike CEO George Kurtz quotes a bank customer saying that open-weight models are "so good even if they're 3 months behind, it's plenty for what we need".
- **"Models as processors" is now how platforms are built.** Satya Nadella told Stratechery that Microsoft's Copilot runs several models: its own MAI by default, plus GPT, Anthropic and open-weight models. Users can pick the model in Copilot Cowork. On [The Pragmatic Engineer](/podcasts/pragmatic-engineer/2026/11/software-engineering-after-code-becomes-cheap-with-satya-nadella/) Nadella went further. He warned that coupling the harness, memory and model locks you in to one provider, and said a firm should be able to swap any model and still improve on its own private evaluation. Uber, also on The Pragmatic Engineer, builds model- and harness-agnostic components for the same reason.
- **Raw capability is a weaker moat.** Thompson himself wrote in September 2026 (*Frontier Overhangs*) that current models are good enough that the cutting edge is worth less, and that pure capability no longer gives a moat.
- **The CUDA moat eroded, as he predicted.** Developers moved up the stack, and AI now writes GPU kernels. Thompson returned to this in November 2026 (*Obituaries*).

**Where he was wrong or incomplete: integration kept paying at the top**
- **Google proved him at least partly wrong,** which was his own test. The Gemini 4 generation put Google back at the frontier. A DeepMind guest on Latent Space says "we are vertically integrated, and that's a massive strength", because it lets Google plan ahead. OpenRouter data for one day in December showed Google models passing Anthropic in user spend for the first time this year (AI Daily Brief, 3 December).
- **Hyperscaler chips turned out to matter.** In 2024 he doubted they would threaten Nvidia. By late 2026, Anthropic trains and serves on Amazon's Trainium and Google's TPUs, so, as Thompson put it in *Obituaries*, the leading model had no Nvidia dependency. Amazon's Ergo shows that Trainium can train a trillion-parameter model. One commentator on Moonshots read Ergo as Amazon commoditising its complement in order to sell Trainium.
- **A new point of integration appeared: model plus harness.** The 2024 essay looks at chips, cloud, model and app. The breakout product since then, Claude Code, is a model trained alongside its own agent harness. Thompson has written that much of Opus 4.5's appeal came from the harness, and DeepMind now matches post-training to its production harness. The counter-trend is real too: Microsoft and others are separating harness from model, and one Latent Space guest expects harness scaffolding to shrink as models improve.
- **Scarcity works against commoditisation.** In *AI on the Ballot* (November 2026), Thompson suggests AI may stay scarce for much longer than expected, because political permission to build data centres has become the constraint. Scarce compute favours whoever owns chips, power and capacity, and those are the integrated players.
- **Labs may move up into outcomes.** Faced with commoditisation pressure, NLW suggests frontier labs may keep their best models in-house and sell results instead, such as drug discoveries (AI Daily Brief, 3 December). That is integration at the other end of the stack.

**The updated picture**

There are two tiers. **At the frontier, integration wins:** chips, model and harness are designed together, and the leaders (Google, Anthropic with its cloud partners, OpenAI) control more of the stack each year. **A few months behind the frontier, everything is modular,** and the value goes to platforms with horizontal reach, as Thompson predicted. The gap between the tiers is roughly three to six months, and the real strategic question is whether that gap is worth paying for.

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
- Ben Thompson, *Frontier Overhangs* (21 September 2026), *AI on the Ballot* (4 November 2026) and *Obituaries* (16 November 2026), Stratechery.
- No Priors, Misha Laskin on open models (9 October 2026), and George Kurtz of CrowdStrike (22 October 2026).
- The AI Daily Brief, 2 and 3 December 2026 (Hugging Face on the open-model gap; OpenRouter spend data; labs selling outputs).
- Part 1: "[Every Disintermediation Is a Reintermediation](/posts/2026/12/ai-shopping-agents-platform-plays/)".
