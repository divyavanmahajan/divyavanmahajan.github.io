---
title: "CocoIndex: Incremental Pipelines That Notice When Your Prompt Changes"
description: "What CocoIndex is, how its memoization tracks both data and code, where it would and would not help my podcast-to-wiki pipeline, and why fresh, incremental context matters for enterprise context layers too."
pubDate: 2026-12-06
tags: ["cocoindex", "incremental-processing", "llm-wiki", "gbrain", "enterprise-context", "knowledge-management"]
draft: false
---

Today I learned how [CocoIndex](https://github.com/cocoindex-io/cocoindex) decides what to re-run: **it caches each step's result keyed on the step's input _and_ on the step's own code.** So when you change a prompt or a chunking rule, it re-runs only the steps that depend on that change, and nothing else.

That is the one thing my own pipeline does not do well, so I read the docs to see where it would fit.

## What it is

CocoIndex is an open-source (Apache 2.0) framework for building data pipelines that feed AI agents: chunking and embedding documents, LLM extraction, knowledge graphs. You write the pipeline in Python. The engine underneath is written in Rust. Version 1.0 was [released in April 2026](https://github.com/cocoindex-io/cocoindex/releases/tag/v1.0.0), and the current release at the time of writing is v1.3.1 (27 November 2026).

The [core concepts page](https://cocoindex.io/docs/programming_guide/core_concepts/) sums up the model in one line: `Target = F(Source)`. You declare what the target (a Postgres table, a vector store, a graph database, a folder of files) should contain, given the current source. CocoIndex works out the inserts, updates and deletes needed to get there. The docs compare it to React, spreadsheets and materialized views: you describe the result, and the engine keeps it up to date.

## How it works

Three ideas carry most of the weight.

**1. Processing components.** A component owns the work for one source item, usually one file. When a file is added, its component runs and its rows are inserted. When a file is edited, the component re-runs, and its old rows are swapped for the new ones in one transaction where the target supports it. When a file is deleted, its rows are deleted. You never write that cleanup code yourself.

**2. Memoization keyed on code as well as data.** Mark a function with `@coco.fn(memo=True)` and its result is cached. In the docs' words, "A memoized function reuses its previous result when its inputs and code remain unchanged." The [functions guide](https://cocoindex.io/docs/programming_guide/function/) explains the detail:

- The function's **logic** is its source code, and changes propagate up the call chain. If a decorated helper changes, every memoized caller that used it is invalidated.
- `deps=` adds values that aren't visible in the body, such as a prompt string defined at module level, to that fingerprint.
- `version=` swaps automatic tracking for a number you bump by hand, for when you decide what counts as a change.
- A function that raises an exception writes no cache entry, so a failed LLM call is simply retried on the next run.

The core concepts page has a good example. Change the chunking logic, and every file re-runs. But a file whose chunks come out the same still reuses its cached embeddings. Only the chunks that actually changed are embedded again.

**3. A state store plus two run modes.** Target states and memo results are kept in an [LMDB database](https://cocoindex.io/docs/advanced_topics/internal_storage/) on disk (`COCOINDEX_DB`). By default, `cocoindex update` runs in catch-up mode: it "processes what changed since the last run", syncs the targets and exits. With [live mode](https://cocoindex.io/docs/programming_guide/live_mode/) (`--live`), it keeps running and reacts to file-system watcher events or a Kafka topic.

The README's quick start shows the shape:

```python
@coco.fn(memo=True)                          # cached by hash(input) + hash(code)
async def index_file(file, table):
    for chunk in RecursiveSplitter().split(await file.read_text()):
        table.declare_row(text=chunk.text, embedding=embed(chunk.text))

@coco.fn
async def main(src):
    table = await postgres.mount_table_target(PG, table_name="docs")
    table.declare_vector_index(column="embedding")
    await coco.mount_each(index_file, localfs.walk_dir(src).items(), table)
```

There is also a built-in [entity resolution](https://cocoindex.io/docs/ops/entity_resolution/) operation. It finds near-duplicate names by embedding similarity and asks an LLM to confirm each match and pick the canonical name. The repo even includes a [podcast-to-knowledge-graph example](https://github.com/cocoindex-io/cocoindex/tree/main/examples/conversation_to_knowledge): transcribe, extract speakers and statements with an LLM, merge duplicate entities, and write the result to SurrealDB.

## How it maps onto my pipeline

My [podcast-to-wiki pipeline](/til/2026/12/podcast-llm-wiki-pipeline/) already does much of this by hand. The repo holds 4,017 episode transcripts and 3,980 extraction files, which build 9,577 entity pages and 8,340 concept pages. Each step skips work that's already done:

- Downloaders skip episodes that already have a page.
- The extraction driver skips episodes that already have a JSON file.
- `build_wiki_pages.py` rebuilds every page from scratch, but writes a file only when its content changed, and deletes pages that no longer have a source. That keeps Git diffs small.
- [gbrain](https://github.com/garrytan/gbrain) then syncs only what changed, using `git diff`, and `gbrain embed --stale` embeds only the new chunks.

So for files and embeddings, CocoIndex would mostly repeat what Git and gbrain already give me. Here is where it would add something.

**1. Extraction that knows which prompt produced it.** This is the real gap. My driver's rule is "skip if the JSON exists". When I improve a show's `EXTRACTION_INSTRUCTIONS.md`, nothing records which of the 3,980 files came from the old instructions. In CocoIndex, the instructions would be a `deps=` value of the extraction function. The engine would then know exactly which outputs are stale. A sketch (my own code, not tested):

```python
INSTRUCTIONS = Path("latent-space/EXTRACTION_INSTRUCTIONS.md").read_text()

@coco.fn(memo=True, deps=INSTRUCTIONS)       # new instructions -> stale memo
async def extract_episode(transcript: str) -> Extraction:
    return await llm_extract(transcript, INSTRUCTIONS)   # my own helper
```

There's a catch. Any edit to the instructions invalidates every episode of that show. That could mean thousands of LLM calls on the next run. I would pin `version=` and bump it only when I actually want a re-extraction, then backfill in batches I choose. The value is that the system tracks staleness, not that it re-runs everything automatically.

**2. Retiring outputs when a source goes.** Today, if I delete or replace a transcript, its extraction JSON stays until I remove it by hand. CocoIndex removes the target states of a deleted source for me. My builder already does this for wiki pages; CocoIndex would do it for every step.

**3. Entity merging.** I keep a hand-edited `wiki_aliases.json` (`"Open Eye": "OpenAI"`). The entity resolution operation could suggest merges, and its "existing canonical" options could keep the names I've already settled. I would still review the suggestions, as I do now.

**Where it fits less well: the wiki builder.** CocoIndex's components work per source item. An entity page draws on claims from hundreds of episodes, so it needs a second, cross-episode step, which is how the podcast example handles entity merging too. A full rebuild of my pages is cheap compared with LLM calls, so I'd leave the builder as it is.

## How it relates to enterprise context

In [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/) I compared the context layers that Microsoft, AWS, Databricks, Google and Snowflake now sell. They work on *meaning*: which definition wins, who owns it, who may see it. CocoIndex is one layer lower. It is plumbing that keeps derived context (chunks, vectors, extracted facts, graph edges) in step with the sources. Three links stand out:

- **Freshness is part of quality.** In [How Microsoft built Web IQ](/posts/2026/12/microsoft-web-iq-grounding/), a fresh, streaming index and good crawling come before good answers. The same holds inside a company: an agent that reads last month's extraction of a changed policy is wrong, however good the model is.
- **Learned context needs code-aware recompute.** Databricks and Google *learn* most of their context with LLMs. Anyone who builds their own learned layer will change prompts and models often. Without tracking which output came from which code, you either re-run everything at great cost or live with a mix of old and new outputs that you can't see.
- **You own the targets.** My advice in that post was to own the exact core and keep it portable. An open-source pipeline that writes to your own Postgres, Neo4j or Snowflake keeps derived context out of any one vendor's store. What it doesn't give you is the governance those products sell: permissions, conflict resolution, evaluation. I didn't find those in the docs I read, so they stay your job.

## What I'd try next

- **Pilot one show's extraction step** with `deps=` on its instructions and a pinned `version`, writing JSON files into the same folders. Git and gbrain downstream wouldn't notice the difference.
- **Compare the entity resolution suggestions** with my alias file on one show before trusting them.
- **Leave gbrain and the builder alone.** Git diffs already make them incremental. The gap was never "which files changed?" but "which outputs came from old code?"

The lesson I'm keeping, even if I never adopt the tool: **a cache key for anything an LLM produced should include the prompt and model, not only the input.**
