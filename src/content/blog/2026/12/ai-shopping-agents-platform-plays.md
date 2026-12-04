---
title: "Every Disintermediation Is a Reintermediation: Who Wants to Own the AI Shopping Agent"
description: "AI agents promise to cut out the middlemen of online shopping. In practice every layer, from chat assistants and marketplaces to protocols and card networks, is making a platform play to become the new one. Here is why it happens and who is playing."
pubDate: 2026-12-04
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["agentic-commerce", "platform-strategy", "ai-agents", "aggregation-theory", "ai-strategy"]
draft: false
series: "platform_plays-001"
linkedin: false
---

Emily Stewart's Business Insider piece, [*The final boss of the middleman economy*](https://www.businessinsider.com/ai-shopping-amazon-middleman-economy-2026-11) (30 November 2026, subscriber-only), asks a good question. AI shopping agents are supposed to cut out the Amazons, Expedias and DoorDashes that sit between us and the people we buy from. Will they, or will they just become the next middleman? Her answer: "disintermediation has a way of becoming reintermediation."

I wanted to understand the strategy behind that, so I looked at why companies make platform plays and who is making one in agentic commerce right now.

## What the article says

- **Agents are used to find things more than to buy them.** OpenAI reports more than 1.7 billion retail prompts a week. Meta says about a quarter of its 10 million Muse users shop with it, with an average purchase of $200. But OpenAI's in-chat Instant Checkout fizzled, and Walmart saw much lower conversion inside ChatGPT than on its own site.
- **Platforms resist because the front door pays.** The front door carries the ads, the visibility fees and the customer data. An agent that skips sponsored listings removes all three. That's why Amazon blocks Meta's Muse agent and has been fighting Perplexity in court.
- **The new middleman has the same temptations as the old one:** ads, commissions and transaction fees. As antitrust economist Hal Singer puts it, "If they can make money off the answer, my God, why wouldn't you take it?"
- **Agents have biases of their own.** Research cited in the article finds they favour certain positions on the page (which ones depends on the model) and pile demand onto well-known brands. When they can see a user's personal context, they steer by inferred wealth.

## Why platform plays happen

The strategy literature explains this behaviour well:

1. **Network effects.** A platform gets more valuable as each side grows: more buyers attract more sellers, and the reverse. Once a market tips, the winner keeps most of the margin. This is the core of Parker, Van Alstyne and Choudary's *Platform Revolution*. Van Alstyne is also quoted in the article.
2. **Owning demand beats owning supply.** Ben Thompson's [Aggregation Theory](https://stratechery.com/concept/aggregation-theory/) says that online, value goes to whoever owns the user relationship, and suppliers become interchangeable. In [Apps, Agents, and Aggregation](https://stratechery.com/2026/apps-agents-and-aggregation/) (September 2026), he argues that agents are now how we use computers. Whoever captures the user's intent gains power over every service that fulfils it.
3. **Envelopment.** A platform with many users can absorb a neighbouring platform's function and take its users with it ([Eisenmann, Parker and Van Alstyne](https://www.hbs.edu/faculty/Pages/item.aspx?num=38631)). A chat assistant that does what a search engine or marketplace used to do is the textbook case.
4. **Standards are platform plays too.** Publishing an "open" protocol lets you write the rules of a new layer while others do the building. That is why there are already several commerce protocols for agents.
5. **Incumbents defend.** The options are to block, sue, negotiate a "fair exchange of value" (Andy Jassy's phrase), or let outside agents in and route them to your own agent.

## Who is playing, layer by layer

**Agents: they want to own your intent**
- **OpenAI (ChatGPT)** launched Instant Checkout in September 2025. In March 2026 it [pulled back to product discovery](https://www.cnbc.com/2026/03/24/openai-revamps-shopping-experience-in-chatgpt-after-instant-checkout.html) and left checkout to merchants. Booking.com's CEO said on [No Priors](/podcasts/no-priors/2026/07/travel-through-the-lens-of-ai-with-with-booking-com-ceo-glenn-fogel/) that travel stocks recovered once OpenAI said it wouldn't be a merchant of record.
- **Google (Gemini and AI Mode)** co-developed the [Universal Commerce Protocol](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/) with Shopify. It also wrote the [Agent Payments Protocol (AP2)](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol).
- **Meta (Muse)** launched in September 2026, and Amazon blocked it within two weeks (covered on the AI Daily Brief, [Agent Wars!](/podcasts/ai-daily-brief/2026/09/agent-wars/)). The two companies are now [reportedly negotiating](https://www.theverge.com/tech/1042071/meta-amazon-muse-ai-shopping-discussions), and advertising is the sticking point.
- **Microsoft** offers [Copilot Checkout and brand agents](https://about.ads.microsoft.com/en/blog/post/january-2026/conversations-that-convert-copilot-checkout-and-brand-agents). **Perplexity** has its Comet browser and in-chat buying through PayPal.

**Marketplaces and retailers: they want to keep the front door**
- **Amazon** pushes its own agents, Rufus with "Buy for Me" and Alexa for Shopping, and blocks other people's. Its case against Perplexity is still running. The Ninth Circuit lifted the block on Comet in August, holding that it was the user, not Perplexity, who was accessing Amazon.
- **Walmart** took a different route: it [put its own agent, Sparky, inside ChatGPT and Gemini](https://www.retaildive.com/news/walmart-sparky-chatgpt-instant-checkout/815647/). The customer can start anywhere, but Walmart stays in charge of the experience.

**Rails: they want to be the plumbing everyone uses**
- **Stripe's** [Agentic Commerce Protocol](https://docs.stripe.com/agentic-commerce/protocols/acp), backed by OpenAI and Meta.
- **Shopify's** Agentic Storefronts, which put merchants into every major assistant.
- **Klarna's** [Agentic Product Protocol](https://www.klarna.com/international/press/introducing-klarnas-agentic-product-protocol/), a live product catalogue.

**Payments and trust: they want their credential on every agent purchase**
- [Visa Intelligent Commerce](https://www.visa.com/en-us/solutions/intelligent-commerce), Mastercard Agent Pay with "Know Your Agent", and PayPal.
- Coinbase is betting on stablecoins for tiny agent payments.
- Cloudflare's CTO points out on [No Priors](/podcasts/no-priors/2026/10/democratizing-security-for-the-agentic-web-with-cloudflare-cto-dane-kn/) that blocking agents is also a way to keep negotiating leverage.

## What I take from it

Each layer is trying to become the bottleneck: agents want the intent, marketplaces the front door, protocol owners the rails, and card networks the credential. So far the companies that hold fulfilment, trust and payment have held up better than the agent companies expected. OpenAI's retreat from checkout to discovery is the clearest sign of that.

For anyone running a business, three lessons follow:

- **Decide where you want to be the front door,** and where you're happy to be a well-described supplier to other people's agents. Walmart's move is a useful middle path.
- **Product data is now a sales channel.** Agents choose on machine-readable, verifiable claims rather than on ads and page placement.
- **Know who is knocking.** Agent identity ("know your agent") is becoming a control question for any customer-facing portal.

The middleman isn't going away; the open question is whose interests the new one will serve.

## References

- Emily Stewart, "[The final boss of the middleman economy](https://www.businessinsider.com/ai-shopping-amazon-middleman-economy-2026-11)", Business Insider, 30 November 2026.
- Ben Thompson, "[Aggregation Theory](https://stratechery.com/concept/aggregation-theory/)" (2015) and "[Apps, Agents, and Aggregation](https://stratechery.com/2026/apps-agents-and-aggregation/)" (September 2026), Stratechery.
- Thomas Eisenmann, Geoffrey Parker and Marshall Van Alstyne, "[Platform Envelopment](https://www.hbs.edu/faculty/Pages/item.aspx?num=38631)", *Strategic Management Journal*, 2011.
- Geoffrey Parker, Marshall Van Alstyne and Sangeet Paul Choudary, *Platform Revolution*, W. W. Norton, 2016.
- CNBC, "[OpenAI revamps shopping experience in ChatGPT after Instant Checkout](https://www.cnbc.com/2026/03/24/openai-revamps-shopping-experience-in-chatgpt-after-instant-checkout.html)", 24 March 2026.
- Retail Dive, "[Walmart brings Sparky to ChatGPT as OpenAI rethinks Instant Checkout](https://www.retaildive.com/news/walmart-sparky-chatgpt-instant-checkout/815647/)", March 2026.
- The Verge, "[Amazon is reportedly in talks to end Muse AI shopping block](https://www.theverge.com/tech/1042071/meta-amazon-muse-ai-shopping-discussions)", November 2026.
- Google, "[Universal Commerce Protocol](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/)", January 2026; "[Agent Payments Protocol](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol)", September 2025.
- Stripe, "[Agentic Commerce Protocol](https://docs.stripe.com/agentic-commerce/protocols/acp)"; Klarna, "[Agentic Product Protocol](https://www.klarna.com/international/press/introducing-klarnas-agentic-product-protocol/)", December 2025; Visa, "[Intelligent Commerce](https://www.visa.com/en-us/solutions/intelligent-commerce)".
