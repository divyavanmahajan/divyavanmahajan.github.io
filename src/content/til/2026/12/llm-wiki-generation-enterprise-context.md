---
title: "What the Research Says About LLM-Built Wikis, and What It Means for Enterprise Context"
description: "Karpathy's LLM wiki, STORM, GraphRAG, RAPTOR, HippoRAG and the 2026 work on agent memory, read side by side: what makes an LLM-maintained knowledge base reliable, how it fails, how to test it, and what that means for companies building context from documents, meetings and tickets."
pubDate: 2026-12-06
updatedDate: 2026-12-16
tags: ["llm-wiki", "knowledge-management", "enterprise-context", "rag", "context-engineering", "ai-agents"]
draft: false
---

Today I learned that the research on LLM-built wikis agrees on one thing: **the wiki is only as good as its link back to the sources.** Synthesis is cheap. Keeping it grounded, deduplicated and current is the hard part.

I went through the papers because I run [an LLM wiki over about 4,000 podcast episodes](/til/2026/12/podcast-llm-wiki-pipeline/), and because every big platform now sells a "learned" enterprise context layer (see [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/)). I wanted to know which parts of my pipeline match the research and which gaps the vendors will run into too.

## The idea: compile knowledge once, keep it current

On 2 April 2026 Andrej Karpathy posted a [thread on "LLM Knowledge Bases"](https://threadreaderapp.com/thread/2039805659525644595.html). Source documents go into a `raw/` folder, and an LLM compiles them into a folder of Markdown pages with summaries, concept articles and backlinks. Two days later he wrote it up as an "idea file", [llm-wiki.md](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) (4 April 2026). His point is that with plain retrieval (RAG), "the LLM is rediscovering knowledge from scratch on every question". A wiki instead builds up over time.

The gist has three layers: immutable **raw sources**, the **wiki** the LLM writes, and a **schema** file that tells the LLM how to maintain it. It defines three operations: *ingest* (one source may touch 10-15 pages), *query* (good answers get filed back as pages) and *lint* (look for contradictions, stale claims, orphan pages and missing links). It also lists business use: a team wiki fed by Slack threads, meeting transcripts, project documents and customer calls, possibly with humans reviewing updates.

Karpathy says an index file was enough at his scale, about 100 articles and 400,000 words. Most of the research below is about what happens beyond that.

## What the research found

**Wikipedia-style articles from scratch.** Stanford's [STORM](https://arxiv.org/abs/2402.14207) (February 2024) writes long, cited articles by researching first: it asks questions from several perspectives, builds an outline, then writes. Wikipedia editors judged more of its articles organised (+25 points) and broad (+10 points) than a baseline. They also named two new failure modes: "source bias transfer and over-association of unrelated facts". [Co-STORM](https://arxiv.org/abs/2408.15232) (August 2024) lets a person steer a discussion among agents and keeps a live mind map of what has been found. [OmniThink](https://arxiv.org/abs/2501.09751) (January 2025) targets shallow, repetitive output with repeated expand-and-reflect loops. [WikiAutoGen](https://arxiv.org/abs/2503.19065) (March 2025) adds images and a self-reflection step that checks retrieved content from several perspectives before writing.

**Structure for questions about the whole corpus.** Microsoft's [GraphRAG](https://arxiv.org/abs/2404.16130) (April 2024) shows that plain RAG fails on global questions about a whole corpus, such as asking for its main themes. It extracts an entity graph, groups related entities into communities and writes a summary for each community in advance. [RAPTOR](https://arxiv.org/abs/2401.18059) (January 2024) clusters and summarises chunks recursively into a tree, so retrieval can work at different levels of detail. [LightRAG](https://arxiv.org/abs/2410.05779) (October 2024) combines a graph with vectors and adds an incremental update step, so new documents don't force a full rebuild. [HippoRAG](https://arxiv.org/abs/2405.14831) and [HippoRAG 2](https://arxiv.org/abs/2502.14802) use a knowledge graph and Personalized PageRank for multi-hop recall. The HippoRAG 2 authors note that earlier graph methods did *worse* than plain RAG on simple factual questions, so structure is not free.

**Deep research agents.** The [deep research survey](https://arxiv.org/abs/2506.18096) (June 2025) treats these agents as planners that search, browse and write structured reports. Karpathy's follow-up post describes the same thing as a temporary wiki: build, lint and loop for each question, then write the report. A persistent wiki is that work saved and reused.

**2026: wikis as agent memory.** A March 2026 [survey of agent memory](https://arxiv.org/abs/2603.07670) frames memory as a write-manage-read loop and lists the engineering issues: filtering what gets written, contradiction handling, latency and privacy. [Beyond Memory](https://arxiv.org/abs/2607.24759) (May 2026) cites Karpathy's pattern directly and keeps its wiki append-only, so dead ends and walked-back claims survive. In one case study, an audit cut a claimed 20 out of 20 result to 14 and 12 evidence-based answers. For change over time, [Zep](https://arxiv.org/abs/2501.13956) (January 2025) stores facts in a temporal knowledge graph that keeps historical relationships, which suits conversations and business data that change.

## What works, what fails, how to test it

Across the papers, five things help:

- **Grounding at the claim level.** Each statement keeps a pointer to the passage that supports it.
- **Entity and concept pages.** One page per thing, not one page per source. This is what lets knowledge build up.
- **Hierarchical summaries** (GraphRAG communities, RAPTOR trees) for questions about the whole corpus.
- **Incremental updates** (LightRAG, Karpathy's ingest), so the wiki stays cheap to keep current.
- **A schema and a lint pass**, so the maintainer follows rules instead of improvising.

The same five failures keep coming up:

- **Hallucinated synthesis.** The pages read well, but they connect facts the sources never connected. This is STORM's over-association.
- **Citation errors.** The [ALCE benchmark](https://arxiv.org/abs/2305.14627) (2023) found that "even the best models lack complete citation support 50% of the time".
- **Duplicate entities.** The same person or product ends up on two pages under two spellings.
- **Stale pages.** An old claim stays on the page after a newer source has replaced it.
- **Drift.** Summaries of summaries move away from what the sources actually say.

Evaluation is still mostly built for one-off articles. STORM uses FreshWiki and editor ratings. Co-STORM uses WildSeek, WikiAutoGen uses WikiSeek, and ALCE measures citation recall and precision. The memory survey notes a move toward multi-session agent tests. None of these measure a wiki that lives for years. For that you need your own questions with known answers, re-run after every rebuild.

## Where my pipeline stands

My [podcast wiki](/til/2026/12/podcast-llm-wiki-pipeline/) follows Karpathy's three layers, with one difference: **the LLM never writes wiki pages.** Agents read whole transcripts and write one JSON extraction per episode. A Python script (`build_wiki_pages.py`) builds the pages from those files.

What it already has from the research:

- **Per-episode extraction with a schema.** Each show has an `EXTRACTION_INSTRUCTIONS.md` that says "Record what the show SAYS" and forbids correcting claims from the model's own knowledge.
- **Quotes verified by code.** Every claim carries a verbatim quote, and the builder drops any quote it can't find in the transcript. On the Latent Space layer the last report showed 8,618 of 8,619 claims verified across 250 episodes. That is a stricter version of claim-level grounding than any of the papers enforce.
- **Alias merging.** Speech-to-text garbles go into `aliases_seen`. An alias file and an automatic merge of plural and hyphen variants (14 merges on that layer) handle duplicates.
- **A full, deterministic rebuild.** The expensive LLM step runs only on new episodes. The cheap page build runs from scratch every time and deletes pages that have lost their sources. That is "compile" taken literally, and it avoids drift, because no page is ever a summary of an earlier version of itself.
- **Time-based summaries.** Monthly and yearly pages per show, written from verified claims.

What it lacked when I first wrote this, and what I have added since (update, 16 December 2026):

- **Topic hierarchy: added.** The builder now groups pages into topic communities over the co-occurrence graph (Louvain clustering), 189 across all shows, each with a short LLM summary written only from the claims on its pages. That is close to GraphRAG's cheaper "fast" mode, not the full entity-extraction version.
- **Contradiction handling: added as a review file.** A lint script asks an LLM to compare claims about the same page and fact type across episodes. It found 353 possible contradictions (75 on facts, 21 on forecasts, 257 on opinions) and writes them to a review file. It never edits pages.
- **Temporal validity: added.** Claims about prices, specs, benchmarks, business numbers and releases get a `valid_until` date, and a claim replaced by a newer value gets `superseded_by`. Of about 155,000 verified claims, 10,113 count as volatile, 7,211 are shown as possibly out of date and 451 as superseded.
- **An evaluation set: added.** 40 questions with known answer episodes, re-run after rebuilds. The first run found the right episode or page first for 17, in the top 5 for 28 and in the top 10 for 32.
- **Synthesis: still thin.** A page's description is still copied from one extraction, not written from all of them.
- **Truth: unchanged.** A verified quote proves the show said it, not that it is true. Every page says so.

## What it means for enterprise context

In [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/) I split context layers into **modeled** knowledge (a few exact, owned definitions) and **learned** knowledge (the long tail, extracted by models). An LLM-maintained wiki is the learned side. The vendors have built commercial versions of it:

- **Databricks Genie Ontology** captures "Ontology Snippets" (calculations, business rules, relationships) from dashboards, SQL queries and notebooks, and updates them as the sources change ([Databricks](https://www.databricks.com/blog/announcing-ga-genie-ontology)).
- **Google Knowledge Catalog** proposes definitions with source citations and a confidence score. On each run it detects changes at the source, retires obsolete definitions and flags conflicts. Changes below your threshold go to a data steward ([Google Cloud](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents)).

Google's loop covers three gaps in my own pipeline: freshness, conflicts and human review. The research suggests five lessons for any company building context from documents, meetings and tickets:

1. **Keep the raw sources and point every claim back to them.** A meeting summary without a link to the transcript can't be checked later.
2. **Let models extract, and let code check and assemble.** Quote matching, permission checks and deduplication are deterministic. Don't hand them to the model.
3. **Plan entity resolution early.** Customer names, product codes and team names in tickets have the same problem as garbled podcast names, only with more at stake.
4. **Give claims a validity period and a conflict flag.** Tickets and decisions get replaced. A wiki that only adds pages will keep confidently repeating last year's answer.
5. **Build an evaluation set before you trust it.** Use real questions with known answers, and run them on every rebuild, as I argued for [grounding agents on the web](/posts/2026/12/microsoft-web-iq-grounding/).

## What I'd add next

All four items I listed here are now built (see above). What's left: real synthesis per page from all its claims, with the quote check still applied, and a larger question set that also tests the community summaries.
