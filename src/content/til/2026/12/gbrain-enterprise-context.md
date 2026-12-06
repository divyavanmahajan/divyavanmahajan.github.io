---
title: "How gbrain Works, and What It Shows About Enterprise Context Layers"
description: "gbrain, Garry Tan's open-source agent brain, keeps knowledge as Markdown in Git and builds a Postgres index on top for hybrid search, a typed graph and MCP access. How it works, how I use it, and how its design compares with the commercial enterprise context layers."
pubDate: 2026-12-06
tags: ["gbrain", "enterprise-context", "context-engineering", "ai-agents", "knowledge-management", "mcp"]
draft: false
---

Today I learned that the most useful idea in [gbrain](https://github.com/garrytan/gbrain) is not the search. It is the rule that **the Markdown in Git is the record, and the database is an index you can throw away and rebuild.** The big vendors' enterprise context layers are still working out where that line should sit.

gbrain is Garry Tan's open-source "brain" for AI agents. The [README](https://github.com/garrytan/gbrain/blob/master/README.md) describes it as shared, cited memory for agents, kept in plain Markdown. It is MIT-licensed and free to self-host, and there is also a hosted version at gbrain.io. The repo was created in April 2026 and ships releases almost daily ([GitHub releases](https://github.com/garrytan/gbrain/releases); v0.60.812.0 came out today). I run it as the search layer over my [podcast LLM wiki](/til/2026/12/podcast-llm-wiki-pipeline/). This TIL covers how it works and then how its design compares with the products in [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/).

## The data model

Everything starts with Markdown files. The [README](https://github.com/garrytan/gbrain/blob/master/README.md) shows a person page whose `[[wikilinks]]` and frontmatter turn into typed graph edges:

```markdown
---
type: person
company: "[[companies/acme]]"
---
Alice leads engineering at [[companies/acme]].
```

On top of the files sit a few concepts:

- **Brains and sources.** A brain is one database. A source is a named repo of content inside it, so one brain can hold several Git repos. Slugs are unique per source, and a source can be set to `federated=false` so it never shows up in cross-source search ([brains and sources](https://github.com/garrytan/gbrain/blob/master/docs/architecture/brains-and-sources.md)).
- **Pages, chunks and embeddings.** Pages are split into chunks. With an embedding key, chunks get vectors in pgvector. Without one, gbrain still does keyword search and graph lookups ([README](https://github.com/garrytan/gbrain/blob/master/README.md)).
- **Hybrid search.** `gbrain query` runs vector and keyword search and merges them with reciprocal-rank fusion. An optional reranker sits on top ([retrieval](https://github.com/garrytan/gbrain/blob/master/docs/architecture/RETRIEVAL.md)).
- **Links, backlinks and graph traversal.** Typed edges let a question such as who works at a given company become a graph walk instead of a text match ([origin story](https://github.com/garrytan/gbrain/blob/master/docs/ethos/ORIGIN.md)).
- **Compiled truth plus timeline.** Each page has two zones: a current summary that gets rewritten, and an append-only timeline of dated, sourced entries below it. Search ranks the summary higher ([compiled truth](https://github.com/garrytan/gbrain/blob/master/docs/guides/compiled-truth.md)).
- **Facts and takes.** Facts are things the owner said in conversation, captured in real time. Takes record *who* believes *what*, with a kind (take, fact, bet, hunch) and a confidence weight. According to the docs, a nightly step promotes facts into takes ([takes vs facts](https://github.com/garrytan/gbrain/blob/master/docs/takes-vs-facts.md)). Resolved bets feed a calibration scorecard with Brier scores ([CLI reference](https://github.com/garrytan/gbrain/blob/master/docs/CLI_REFERENCE.md)).
- **Salience and chronicle.** The CLI reference also lists a salience ranking of pages by emotional and activity signals, and Life Chronicle commands such as `day`, `last-seen` and `on-this-day` ([CLI reference](https://github.com/garrytan/gbrain/blob/master/docs/CLI_REFERENCE.md)).
- **Schema packs.** A schema pack says which page types exist, where they live and which link verbs connect them. Seven packs ship with gbrain; the default has 15 types ([schema packs](https://github.com/garrytan/gbrain/blob/master/docs/architecture/schema-packs.md)).

## Git is the record, the database is an index

The [system-of-record doc](https://github.com/garrytan/gbrain/blob/master/docs/architecture/system-of-record.md) states the contract plainly: "Canonical Markdown and frontmatter are the system of record for file-backed knowledge." If the database breaks, you re-import from the repo with `gbrain sync` and rebuild derived data with `gbrain extract all`. The same doc is honest about the limits: database-only knowledge, credentials, page revision history and write receipts still need a normal database backup.

Sync is incremental. The CLI help describes it as a Git-to-brain incremental sync, with `--full` for the rare full re-sync. A per-source option, `canonical: git`, makes Git strict: every write is committed to Git before its database row, and Git wins any conflict ([git-canonical sources](https://github.com/garrytan/gbrain/blob/master/docs/guides/git-canonical.md)). A resident process can also sync as soon as a commit lands, but that is off by default ([on-commit sync](https://github.com/garrytan/gbrain/blob/master/docs/guides/on-commit-sync.md)).

Writes from agents are careful too. A page write is a durable request tied to the caller. Replacing a page requires the revision the caller last saw, and the caller gets a receipt it can look up later ([system of record](https://github.com/garrytan/gbrain/blob/master/docs/architecture/system-of-record.md)). Provenance is a convention for agents to follow: every claim gets a `[Source: who, channel, date]` citation, and conflicting sources are both kept, never silently merged ([source attribution](https://github.com/garrytan/gbrain/blob/master/docs/guides/source-attribution.md)).

## Engines, access and agents

- **Storage.** PGLite (Postgres compiled to WASM) is the zero-config default. Postgres with pgvector is recommended for 10,000+ pages or more than 200,000 chunks, and for several users writing at once ([engines](https://github.com/garrytan/gbrain/blob/master/docs/ENGINES.md)).
- **MCP.** Agents connect over local stdio or HTTP. The generated [tool catalog](https://github.com/garrytan/gbrain/blob/master/docs/TOOL_CATALOG.md) lists 199 tools in 32 areas: pages, search, links, timeline, entities, facts, takes, chronicle, ontology, schema, sources, jobs and more. A "starter" surface exposes about 35 of them.
- **Permissions.** Remote callers are bound to members. Pages can be `visibility: private` or carry a `readable_by` list, and folder rules do the same for whole paths. Hidden pages return `not_found` on every read path ([access designations](https://github.com/garrytan/gbrain/blob/master/docs/guides/access-designations.md)). Source grants are a separate boundary ([brains and sources](https://github.com/garrytan/gbrain/blob/master/docs/architecture/brains-and-sources.md)).
- **The dream cycle.** `gbrain dream` runs one maintenance cycle with eight phases: lint, backlinks, sync, synthesize, extract, patterns, embed and orphans (from `gbrain dream --help` on v0.60.739.0, the version I have installed).

## How I use it

My setup is small next to Garry Tan's. One brain runs on local Postgres with pgvector. It has three sources, each its own Git repo: the podcast wiki (about 4,000 transcripts plus entity and concept pages), a personal wiki and a finance wiki. After a commit, the daily job runs:

```bash
gbrain sync --source blog     # changed files only, via git
gbrain embed --stale          # vectors for new or changed chunks
```

Entity and claim extraction does not happen in gbrain. It is a separate step in my pipeline, where agents write JSON and a script checks every quote against the transcript ([how that works](/til/2026/12/podcast-llm-wiki-pipeline/)). gbrain then indexes the finished pages, and my agents query it over MCP.

## How this compares with enterprise context layers

In a talk published by AI Engineer in July 2026, [Every company should have a Brain](https://www.youtube.com/watch?v=eBUyTS7SzV4), Garry Tan made the same argument the vendors make: "Retrieval is easy. Being worth retrieving from is the product." He also named the failure mode: "a brain nobody curates becomes a garbage dump with great search." Here is how gbrain's design lines up with [Microsoft IQ, AWS Context, Databricks and Google](/posts/2026/12/enterprise-context-layers-compared/).

**Where gbrain already matches:**

- **An owned, portable core.** In that post I argued that companies should own their exact definitions in a form they can export. Plain Markdown in Git is the most portable format there is. You can read it, diff it and rebuild every index from it.
- **Change control.** AWS Context reviews context changes as change sets before approval. With Git, every change is a commit you can review in a pull request, and `canonical: git` makes Git the gate.
- **MCP delivery.** Like all four vendors, gbrain serves context to any agent over MCP, not only its own.
- **Provenance and freshness.** Inline source citations, the append-only timeline and revision checks match what I liked in Web IQ's [passage-level evidence objects](/posts/2026/12/microsoft-web-iq-grounding/): each piece of evidence carries its source and date, so an agent can cite it and you can tell how old it is.
- **Audiences.** `readable_by`, private pages and source grants are a simple version of Google's context sets and IAM-scoped results.

**What is missing for enterprise use:**

- **Identity from SSO.** Access is tied to gbrain members with their own tokens or OAuth clients, managed from an owner dashboard ([MCP admin](https://github.com/garrytan/gbrain/blob/master/docs/mcp/ADMIN.md)). I found no SSO, SAML or OIDC integration in the docs. In an enterprise, the user's identity has to flow from the corporate login, through the agent, into retrieval.
- **Connectors to business systems.** The built-in connectors pull personal sources such as ChatGPT and Claude chat history (`gbrain connectors --help`). The company workflow imports committed Markdown from a Git checkout ([company brain ingestion](https://github.com/garrytan/gbrain/blob/master/docs/guides/company-brain-ingestion.md)). There is nothing like the vendors' connectors to SharePoint, Salesforce or SAP.
- **Scale.** Postgres handles a large personal or team brain. Millions of documents with per-document permissions are a different problem.
- **Governance and evaluation for content.** Review happens in Git, which suits engineers but not data stewards. Evaluation exists, but it is aimed at gbrain's own retrieval: opt-in query capture feeds the separate [gbrain-evals](https://github.com/garrytan/gbrain-evals) repo ([eval capture](https://github.com/garrytan/gbrain/blob/master/docs/eval-capture.md)). AWS's assertion-style tests for *your* context have no direct equivalent.
- **Where text goes.** Access settings control who reads a page, not what is processed. Restricted pages are still sent to the configured embedding provider ([access designations](https://github.com/garrytan/gbrain/blob/master/docs/guides/access-designations.md)). An enterprise would need that provider inside its own boundary.

The README is also clear about when *not* to use it: if your notes fit in one prompt window, pasting them in beats retrieval ([README](https://github.com/garrytan/gbrain/blob/master/README.md)). The benchmarks there are the project's own, run on its eval suite.

## What I'd do if I were building an enterprise context layer

- **Start with an owned Markdown-and-Git core.** Put the exact definitions, glossary, decisions and ownership in plain files that people review like code. Treat every database, vector index and vendor graph as derived and rebuildable.
- **Serve it over MCP from day one,** so any agent can use it and switching vendors doesn't mean rebuilding the knowledge.
- **Keep the summary-plus-timeline split.** A rewritten summary for the current state, an append-only log with sources and dates for the evidence. It makes freshness and audits much easier.
- **Separate extraction from indexing.** Let LLMs extract, let code check the results, and only then index. That is what keeps quotes and claims traceable.
- **Then buy or build what gbrain lacks:** SSO identity passed through to retrieval, connectors to the systems of record, a review workflow for non-engineers, and an evaluation set built from real questions. Use the vendor layers for the long tail they learn from your data, and keep the exact core in your own repo.
