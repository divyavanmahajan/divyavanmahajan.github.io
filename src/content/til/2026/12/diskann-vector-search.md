---
title: "DiskANN: Vector Search That Lives on SSD and Stays Fresh"
description: "What Microsoft's DiskANN is, why an SSD-resident graph index changes the cost of vector search, how it handles updates and filters, why my own setup doesn't need it yet, and why it matters for enterprise context layers."
pubDate: 2026-12-06
tags: ["diskann", "vector-search", "pgvector", "postgres", "gbrain", "enterprise-context"]
draft: false
---

Today I learned that the hard part of vector search at scale is not finding neighbours fast. It is **keeping the index cheap and current while documents change and users can only see some of them.** [DiskANN](https://github.com/microsoft/DiskANN), from Microsoft Research, was built for exactly that. It now sits under Cosmos DB, Azure Postgres, SQL Server and Bing's Web IQ.

I'd seen the name in my [Web IQ post](/posts/2026/12/microsoft-web-iq-grounding/), so I read the repo and the papers to see whether it matters for my own setup.

## What it is

Vector search finds the stored embeddings closest to a query embedding. Checking every vector is exact but slow, so real systems use approximate nearest-neighbour (ANN) indexes. The most common one, HNSW, is a graph: each vector links to a few near neighbours, and a search walks the links towards the query. It is fast, but the graph and the vectors normally have to sit in RAM.

DiskANN is also a graph index. Its graph algorithm, Vamana, came from the [NeurIPS 2019 paper](https://papers.nips.cc/paper/2019/hash/09853c7fb1d3f8ee67a61b6bf4a7f8e6-Abstract.html). The difference is where the data lives. The full vectors and the graph go on SSD. RAM holds only compressed vectors, enough to steer the search. The paper's headline was a system that can index and search "a billion point database on a single workstation with just 64GB RAM and an inexpensive solid-state drive (SSD)". On the SIFT1B benchmark it reported over 5,000 queries a second, under 3 ms mean latency and 95%+ 1-recall@1 on 16 cores. It also claimed 5-10x more points per machine than HNSW in the high-recall regime.

The [Microsoft Research project page](https://www.microsoft.com/en-us/research/project/project-akupara-approximate-nearest-neighbor-search-for-large-scale-semantic-search/) puts the reason simply: SSD storage is much cheaper than DRAM. If you can serve most of the index from SSD, the cost per vector drops.

## Fresh and filtered, not just big

A static billion-vector index is not enough for real products. Two follow-up lines of research fixed the gaps.

**Freshness.** Graph indexes are fragile when you delete a node, because nothing points back to the nodes that link to it. [FreshDiskANN](https://arxiv.org/abs/2105.09613) (2021) added update rules so inserts and deletes show up in real time. It batched deletions and cleaned them up from time to time. [IP-DiskANN](https://arxiv.org/abs/2502.13826) (February 2025) goes further: it handles each insert and delete in place, with no batch consolidation. The authors report stable recall over long update streams, and better query throughput and update speed than both the batch approach and HNSW. Those are the authors' own benchmarks.

**Filters.** Most real queries want the nearest neighbours *but only* within one tenant, language or date range. If you search first and filter afterwards, a strict filter can leave you with too few results. [Filtered-DiskANN](https://harsha-simhadri.org/pubs/Filtered-DiskANN23.pdf) builds labels into the graph so the search respects the filter while it walks.

## DiskANN3: the current library

The repo was rewritten. The [README](https://github.com/microsoft/DiskANN) now describes **DiskANN3**, a Rust library (MIT licence) meant to be embedded in databases. The old C++ code is kept on a `cpp_main` branch and is no longer developed.

The key design choice is a `DataProvider` trait. You implement it for your own store, saying how vectors and adjacency lists are stored and read. DiskANN3 supplies the update and query logic on top. The repo ships example providers:

- **In-memory**, for maximum speed. The README says this beats HNSWlib on throughput, based on Microsoft's own [benchmark page](https://github.com/microsoft/DiskANN/wiki/Perf:-In%E2%80%90memory-providers).
- **Disk**, for larger-than-memory indexes, meant to match the original NeurIPS results.
- **Garnet** (Microsoft's key-value store) and **Bf-tree** providers, as examples of mapping the index onto an existing database.

The Cosmos DB provider is not in the repo. It is described in a [VLDB 2025 paper](https://www.vldb.org/pvldb/vol18/p5166-upreti.pdf).

Features listed in the README include real-time updates based on FreshDiskANN and IP-DiskANN, several quantizers (PQ, scalar, spherical and others), a choice of memory tiers, range and diversity-aware search, and hooks for attribute filters. Releases are frequent. [v0.63.0](https://github.com/microsoft/DiskANN/releases/tag/v0.63.0) came out on 1 December 2026 and added experimental filtered search to the in-memory index. v0.62.0 (12 November) added multi-vector search.

## Where it shows up in products

You rarely use the library directly. You get it through a database:

- **Azure Cosmos DB.** The [vector search docs](https://learn.microsoft.com/en-us/azure/cosmos-db/vector-search) offer `flat`, `quantizedFlat` and `diskANN` index types. They recommend `quantizedFlat` up to about 50,000 vectors per query scope and DiskANN above that.
- **Azure Database for PostgreSQL.** The [`pg_diskann` extension](https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgdiskann) adds a `diskann` index type next to pgvector.
- **Azure HorizonDB.** The [docs](https://learn.microsoft.com/en-us/azure/horizondb/ai/vector-index-diskann) (updated 17 November 2026) call DiskANN the recommended default vector index. It is the only HorizonDB index with advanced filtering, which "pushes those metadata predicates into the DiskANN index itself".
- **SQL Server 2025 and Azure SQL.** [`CREATE VECTOR INDEX`](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-vector-index-transact-sql) supports one type, DiskANN. In SQL Server 2025 it is still a preview feature.
- **Bing / Web IQ.** In the Command Line article on [Web IQ's retrieval engineering](https://commandline.microsoft.com/grounding-system-agentic-web-engineering-retrieval/) (June 2026), Microsoft describes DiskANN3 as the index that keeps the web index live: "retrieval is only as current as the index". It says new content becomes searchable within a few milliseconds without full rebuilds.
- **pgvectorscale (outside Microsoft).** Timescale's [pgvectorscale](https://github.com/timescale/pgvectorscale) (PostgreSQL License) adds a StreamingDiskANN index to any self-hosted Postgres. It is inspired by DiskANN, with label filtering based on Filtered-DiskANN. Its README claims 28x lower p95 latency than Pinecone's storage-optimised index on 50 million embeddings. That is Timescale's own benchmark.

## Is it relevant to my setup?

Honestly, not yet.

My [podcast wiki pipeline](/til/2026/12/podcast-llm-wiki-pipeline/) feeds [gbrain](/til/2026/12/gbrain-enterprise-context/), which runs on local Postgres with pgvector. I checked the live numbers. The brain holds 23,785 pages across three sources, split into 170,196 chunks, almost all of them embedded with 1,536 dimensions. The chunk index is a pgvector HNSW index, and it takes 1,335 MB on disk. gbrain's [engines doc](https://github.com/garrytan/gbrain/blob/master/docs/ENGINES.md) also uses pgvector HNSW for its Postgres engine.

1.3 GB fits easily in the RAM of a laptop. Updates arrive once a day, in small batches. I have no tenants and no per-user permissions to filter on. Search is fast enough already. The quality problems I see come from chunking and extraction, not from the index.

The arithmetic changes at a different scale. At 1,536 float32 dimensions, each vector is about 6 KB before any graph links. A hundred million chunks would be about 600 GB of raw vectors. Keeping that in RAM is where HNSW gets expensive and DiskANN starts to pay off.

So DiskANN would matter to me if any of these became true:

- tens or hundreds of millions of vectors;
- a high, constant rate of inserts and deletes;
- filtered search where the filter is strict, such as per-user permissions;
- a budget that favours SSD over RAM.

If one of them happens, the cheapest experiment is pgvectorscale. It keeps the same Postgres, the same pgvector column and the same SQL, and swaps the index with `CREATE INDEX ... USING diskann`. I'd test recall against my current HNSW results on a fixed question set before switching.

## Why it matters for enterprise context

In [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/) I compared the enterprise context layers the big vendors now sell. DiskANN sits far below those products, but it solves three problems they all share:

1. **Permission-aware retrieval.** An agent may only see what its user can see. That is a filtered search with very strict filters. Post-filtering can return too few results, or tempt teams to over-fetch. Filters inside the index are the right place for it.
2. **Documents that change every day.** Policies, tickets and contracts change. As the Web IQ article argues, a stale index means missed evidence. Freshness is part of quality, the same point I made in my [CocoIndex TIL](/til/2026/12/cocoindex-incremental-context/) about the pipeline that feeds the index.
3. **Cost at millions of passages.** Chunk every document in a large company and you quickly have hundreds of millions of vectors. Cost per vector then becomes an architecture decision.

## What I'd tell a team

You will rarely pick DiskANN by name. You pick a database that embeds it, such as Cosmos DB, Azure Postgres, HorizonDB, SQL Server or Postgres with pgvectorscale, or a rival that uses a different index. So ask the vendor about the behaviour, not the algorithm:

- **Filtered recall.** What is recall@10 when the filter keeps only 1% of the documents?
- **Update latency.** How long after a write is a document searchable, and does recall drift after months of deletes?
- **Cost per million vectors** at my dimensions, including RAM, SSD and rebuild time.
- **Rebuilds.** Do index setting changes require a drop and rebuild? Cosmos DB's docs say they do.

For my own setup, the lesson is simpler: **at a few hundred thousand chunks, an HNSW index in RAM is fine.** DiskANN is the index to look for when the corpus, the update rate or the permission model grows past that.
