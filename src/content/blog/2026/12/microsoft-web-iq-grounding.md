---
title: "How Microsoft Built Web IQ, and What It Teaches About Grounding Agents"
description: "Microsoft's Web IQ is the web-search layer behind Copilot and other assistants, now sold as an MCP-native API. Its engineering write-up shows that, for agents, retrieval quality, latency and tokens form one design problem. Here is how it is built and eight lessons for anyone grounding agents, including on their own enterprise data."
pubDate: 2026-12-06
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["grounding", "retrieval", "rag", "enterprise-context", "ai-agents", "microsoft", "context-engineering"]
draft: false
linkedin: false
---

In [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/) I compared how the big platforms give agents an understanding of *your* business. Microsoft IQ has a fourth layer that I only mentioned in passing: **Web IQ**, context from the public web. Microsoft has published a detailed engineering account of how it is built: "[Grounding at scale: Engineering the retrieval system for the agentic web](https://commandline.microsoft.com/grounding-system-agentic-web-engineering-retrieval/)" by Knut Risvik, a Distinguished Engineer (2 June 2026, Build). It is one of the clearest descriptions I have read of what changes when the reader of search results is a model rather than a person.

## What Web IQ is

- **The product:** a set of web-grounding APIs (web, news, images, video, places, page extraction, and an `/auto` endpoint that chooses sources and returns cited evidence in one call), reachable through REST or MCP and usable with any model ([Microsoft Learn](https://learn.microsoft.com/en-us/web-iq/overview), [product page](https://www.microsoft.com/en-us/webiq)).
- **Its pedigree:** according to Microsoft, the same infrastructure already grounds Copilot, ChatGPT and enterprise customers such as Nasdaq. Web IQ packages it as a "neutral, MCP-native, model-agnostic platform" ([Command Line](https://commandline.microsoft.com/grounding-system-agentic-web-engineering-retrieval/)).
- **Its predecessor:** it effectively replaces the classic Bing Search APIs, which were [retired on 11 August 2025](https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement). Raw search results became grounding for agents.
- **The price:** $7 per 1,000 calls for web search, $1 per 1,000 for page extraction, and $8–9 per 1,000 for `/auto` ([pricing](https://learn.microsoft.com/en-us/web-iq/resources/pricing), updated 16 November 2026).
- **Speed:** the launch post claimed a P95 latency under 165 ms, about 2.5 times faster than the next alternative. The current documentation says 154 ms and "about 2 times faster than the next-fastest service tested" ([Microsoft Learn](https://learn.microsoft.com/en-us/web-iq/overview)). Both are Microsoft's own measurements.

## The core idea: grounding is one coupled problem

The article starts from an observation I agree with. In classic search, a person compensates for weak results: they scan, click, refine the query. Quality, speed and cost can be traded off separately. Inside an agent's inference loop, nobody repairs anything. Retrieval directly shapes what the model generates, every token costs time and money, and missing or stale evidence becomes a reasoning error rather than a slightly worse page of results. So Microsoft treats **latency, quality and token efficiency** as one optimisation problem, and grounding as "a system architecture problem", not a component.

## How it is built: five layers

**1. Semantic first, not hybrid.** For years, large search stacks used keyword (lexical) matching to find candidates and neural models to re-rank them. Web IQ turns this around: content is indexed as embeddings, often per passage rather than per document, and dense vector search is the default way in. Keyword matching remains as "a constraint, calibration signal, and fallback for exactness-sensitive cases" ([article](https://commandline.microsoft.com/grounding-system-agentic-web-engineering-retrieval/)). The mix of methods is moved to later stages, not removed.

**2. Harrier: the embedding model defines what can be found.** If the vector space doesn't capture a distinction, such as the same entity across languages, a paraphrase or a fine topical difference, no later stage can fully recover it. Harrier is Microsoft's own multilingual embedding family, built on decoder-only LLM backbones. It is trained with contrastive learning on billions of weakly labelled pairs plus curated and synthetic data, then distilled into smaller variants that share the same vector space. The family is [open source under MIT](https://huggingface.co/microsoft/harrier-oss-v1-0.6b) in 27B, 0.6B and 270M sizes, and its largest model led the multilingual MTEB v2 leaderboard at release ([The Decoder](https://the-decoder.com/microsofts-bing-team-open-sources-harrier-embedding-model/), April 2026).

**3. DiskANN: an index that stays fresh.** Approximate nearest-neighbour (ANN) search is what makes searching billions of vectors feasible. At web scale, the article argues, the hard part is not query speed but **updates**: graph indexes are fragile when you insert and delete, and stale indexes show up as "missed evidence, longer prompts, and more retries downstream". [DiskANN3](https://github.com/microsoft/DiskANN), also open source, separates the update and query logic from storage. It can run fully in memory, from disk, or anything between, and Microsoft says new content becomes searchable within a few milliseconds without full rebuilds.

**4. Evidence objects instead of documents.** Web IQ doesn't hand the model whole pages. It builds **passage-level evidence objects** that carry their provenance, structural metadata and enough surrounding context to make sense when detached from the page. The optimisation target changes from document relevance to "information density per token". This cuts prompt size, puts the relevant facts in front of the model and keeps answers citable.

**5. Orchestration as execution planning.** Agent queries are long, compositional and depend on the conversation so far. The orchestration layer reads the request, chooses retrieval strategies, runs them across distributed infrastructure and assembles evidence within latency and context-window limits. The article describes this layer as "execution planning for grounding rather than … a thin wrapper around search".

Two cross-cutting concerns support all five layers:

- **Speed is a property of the whole pipeline.** The design target is about 100 ms search latency, and the focus is the slowest requests (the tail), not the median: budgets down to microseconds across network hops, storage and model execution, fast kernels, minimal data movement, and fallback paths that keep answers correct when a subsystem is slow.
- **The crawl comes before the answer.** Before any retrieval happens, the web must be discovered, revisited at the right rate, parsed and de-duplicated, and defended against spam and ranking manipulation, all while respecting publishers' rules and keeping attribution. Microsoft's argument is that Bing's years of accumulated crawl infrastructure and change models are what make Web IQ's coverage possible.

The article's own summary of the result: none of these parts is new; what is new is treating them "as one coupled system". At that point, "grounding is no longer an extension of search".

## Lessons for anyone grounding agents

Most of us will never crawl the web. But nearly every organisation building agents faces the same problem on a smaller scale: grounding agents in documents, tickets, wikis and data. The lessons carry over:

1. **Design for the model as the reader.** Measure retrieval by what reaches the context window (relevant facts per token, with citations), not by whether the "right document" ranks in the top ten.
2. **Choose the embedding model as an architecture decision.** It sets the limit on what can ever be found. Test it on your own languages, jargon and product names, not only on public leaderboards. Open models such as Harrier make this testable on your own data.
3. **Keep keyword search, but as a specialist.** Part numbers, error codes, contract clauses and names need exact matching. Use keywords as a filter and fallback alongside a semantic default, rather than running two equal pipelines.
4. **Make freshness a requirement with a number.** Define how quickly a changed policy or price must become searchable, and pick an index that can update in place. A stale index costs tokens and retries, not just accuracy.
5. **Return evidence, not files.** Chunk content into passages that make sense on their own and carry source, date, owner and access rights. That metadata is what lets an agent cite, and lets a control plane check permissions.
6. **Treat orchestration as a planner.** Breaking a question into sub-queries, choosing sources and assembling evidence under a token budget is a component in its own right. It deserves its own tests and telemetry.
7. **Budget for the slowest requests.** In multi-step agents, latencies add up and slow steps trigger retries. Track P95/P99 per stage, and design degraded modes that still return correct, if thinner, evidence.
8. **Work on ingestion first.** Microsoft's "crawl quality is upstream of answer quality" applies directly inside companies. Connector coverage, revisit schedules, parsing, de-duplication and access rules determine what any agent can know. That is also where governance belongs, which ties back to the curated, owned context layer I argued for in [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/).

## The platform angle

Web IQ is also a strategic move. Search used to be sold to people, with ads in between. Here it is sold per call to agents, from any vendor, over MCP. Microsoft offers it to rivals' assistants as "neutral" infrastructure while also bundling it into Microsoft IQ for its own agents. That fits the pattern from [Three Agentic Strategies](/posts/2026/12/microsoft-google-aws-agentic-strategies/): the control points move to context and governance, and whoever supplies the context to every model has a strong position whichever model wins.

Two caveats. First, the performance and quality claims are Microsoft's own comparisons; independent tests are still missing. Second, Microsoft says Web IQ respects "publishers' preferences", but the public article does not explain how publishers control use or get credit and traffic in an agent-first world. That is the open question for the web itself, and the same one I raised about [shopping agents and the middleman economy](/posts/2026/12/ai-shopping-agents-platform-plays/).

## References

- Knut Risvik, "[Grounding at scale: Engineering the retrieval system for the agentic web](https://commandline.microsoft.com/grounding-system-agentic-web-engineering-retrieval/)", Microsoft Command Line, 2 June 2026.
- Microsoft Learn, "[Microsoft Web IQ overview](https://learn.microsoft.com/en-us/web-iq/overview)" and "[Web IQ pricing](https://learn.microsoft.com/en-us/web-iq/resources/pricing)" (updated 16 November 2026).
- Microsoft Lifecycle, "[Bing Search APIs retiring on August 11, 2025](https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement)".
- Hugging Face, "[microsoft/harrier-oss-v1-0.6b](https://huggingface.co/microsoft/harrier-oss-v1-0.6b)"; The Decoder, "[Microsoft's Bing team open-sources Harrier embedding model](https://the-decoder.com/microsofts-bing-team-open-sources-harrier-embedding-model/)", 7 April 2026.
- GitHub, "[microsoft/DiskANN](https://github.com/microsoft/DiskANN)" (DiskANN3).
