---
title: "From Podcast Audio to an LLM Wiki, a Searchable Brain and Blog Summaries"
description: "How about 4,000 podcast episodes from 15 shows become full transcripts, a Karpathy-style LLM wiki of entities and concepts, a hybrid-search knowledge base (gbrain), and short verified summaries on this blog, mostly run by AI agents on a daily schedule."
pubDate: 2026-12-06
tags: ["llm-wiki", "gbrain", "podcasts", "ai-agents", "knowledge-management", "astro"]
draft: false
---

Today I learned that a reliable pipeline from podcasts to knowledge rests on one rule: **every layer is built from the full transcript, and every quote is checked against it by code.** The steps are below.

The result so far covers 15 shows and about 4,000 episodes, from Latent Space, Dwarkesh and Lex Fridman to Stratechery's free articles. On top of the transcripts sit about 9,500 entity pages and 8,300 concept pages, a searchable "brain", and the summaries under [/podcasts/](/podcasts/).

## The layers

```
audio / captions / article text
        │  1. download + transcribe
        ▼
episodes/YYYY/MM/<date>-<slug>.md        full verbatim transcript (git)
        │  2. extraction agents (read the WHOLE transcript)
        ▼
extractions/<episode>.json               entities, concepts, claims + verbatim quotes
        │  3. build_wiki_pages.py (code checks every quote)
        ▼
entities/*.md, concepts/*.md, index.md   the LLM wiki, one layer per show
        │  4. gbrain sync
        ▼
Postgres + pgvector                      hybrid keyword + vector search, MCP for agents
        │  5. summary agents + sync script
        ▼
astro-blog /podcasts/                    short summaries, topics, monthly/daily pages
```

Everything lives in one plain Git repo of Markdown and JSON, with a folder per show. The repo is the source of truth. The search database and the blog are both rebuilt from it.

## 1. Transcripts: free sources first

Each show has a small downloader that reads the show's RSS feed or YouTube channel and writes one Markdown page per episode. The frontmatter holds title, date, hosts, guests and links, followed by a `## Show notes` section and a `## Transcript` section. Transcripts come from the cheapest source that is good enough:

1. **The publisher's own transcript**, when the show posts one.
2. **YouTube captions:** the track the show uploaded first, then auto-captions.
3. **The text itself**, for written sources such as Stratechery articles. Only the free articles; paywalled content is out of scope.
4. **Paid speech-to-text** (Mistral's Voxtral), only where nothing free exists, such as the ad-free feed of a show I subscribe to.

Two habits that keep this manageable:

- **Audio is deleted as soon as an episode is transcribed**, success or failure, in a `finally` block. Only the text is kept.
- **Gaps are recorded.** Episodes without any transcript go into `no_transcript.json` instead of being skipped silently.

## 2. Extraction: an LLM reads every episode

This step turns transcripts into a "Karpathy-style" LLM wiki. Agents don't write wiki pages. Each one reads **whole** transcripts and writes one JSON file per episode:

```json
{
  "episode": "latent-space/episodes/2026/12/2026-12-04-inside-ode-...",
  "summary": "…",
  "entities": [{ "name": "Ode", "kind": "company", "role": "central",
                 "aliases_seen": ["Fractional", "owed"],
                 "related": ["Anthropic", "Blackstone"],
                 "claims": [{ "claim": "…", "quote": "exact words from the transcript" }] }],
  "concepts": [{ "name": "AI services businesses", "role": "central", "claims": [ … ] }]
}
```

The instructions for each show (`EXTRACTION_INSTRUCTIONS.md`) do most of the quality work:

- **Record what the show says, not what the model believes.** Many events happened after the model's training cutoff, so it must never "correct" a claim.
- **Fix speech-to-text names, but keep the evidence.** "Cloud Code" becomes Claude Code, and the garbled spelling goes into `aliases_seen`.
- **Attribute carefully.** Some transcripts have no speaker labels, so a claim is credited to a named guest only when the text makes that clear.
- **Don't summarise summaries.** Extraction never works from show notes or generated summaries.

The work runs in parallel. A driver script splits episodes into groups of about 380,000 characters and starts one unattended agent per group. Re-running it resumes where it stopped. About 1,000 episodes take around 2.5 hours. A 3-hour Lex Fridman episode gets a worker to itself.

## 3. The wiki pages are built by code, not by the LLM

`build_wiki_pages.py` merges all extraction files for a show into `entities/<slug>.md` and `concepts/<slug>.md` pages. Each page has a description, the episodes it appears in, related pages, and its claims with quotes. It also:

- **Checks every quote** against the episode transcript. A quote that isn't found word for word is dropped, and the report counts the drops.
- **Merges duplicate names** using an alias file (`"Open Eye": "OpenAI"`).
- **Rebuilds everything from scratch on every run** and deletes pages that no longer have any source.

Each show gets its own layer, so pages are never mixed between shows. Cross-show questions are answered in step 4.

## 4. gbrain: search over everything

[gbrain](https://github.com/garrytan/gbrain) indexes the repo into Postgres with pgvector. One command pulls in what changed since the last commit:

```bash
gbrain sync --source blog        # new and changed pages only, via git diff
gbrain embed --stale             # vectors for new chunks
```

Searches combine keyword and vector matching across transcripts, entities and concepts for all shows. Agents use it through MCP. A question like "who said what about agent harnesses this autumn?" goes straight to transcript passages, with the episode as the citation.

## 5. Blog summaries: short, checked by code, and never the transcript

The blog only publishes **summaries**. An agent reads the whole transcript and writes a staging file with a fixed shape:

- **Thesis:** one paragraph.
- **Key points:** 4–6 bullets, each attributed to whoever said it.
- **Quotes:** at most 2, of about 30 words or fewer, copied word for word.

Then code checks it before anything is published:

- **Quotes:** a checker confirms each quote appears in the `## Transcript` section, after normalising curly quotes.
- **Numbers:** a second checker lists every number in the summary that isn't literally in the transcript. Most turn out to be spelled differently ("twelve thousand" for 12,000); the real mismatches get fixed.
- **Sync rules:** `sync-podcasts.js` refuses files with more than 2 quotes, more than 600 words, or a transcript heading. Only then does it copy the file into Astro's content collection.

Topic tags come from the **extractions**, not the summaries. A single list of 30 topics and 13 companies maps entity and concept names to tags (`"Claude Code" → ai-coding`), so one tag works across every show.

Above the individual episodes there are three more kinds of page:

- **Monthly and yearly summaries per show**, written from a data pack of ranked extraction items and quotes that have already been checked.
- **A monthly cross-show digest** and a **daily page** with the day's themes and every episode linked.
- **Validation for all of them:** quotes must be verbatim and links must resolve to real pages, or the page isn't published.

## 6. Every day at 09:00

A scheduled agent runs the same steps in order:

1. Download new episodes.
2. Extract them and rebuild the wiki pages.
3. Commit and sync gbrain.
4. Write the summaries and the daily page.
5. Build, push and check the live pages.

Because every step skips work that's already done, a missed day is caught up the next morning.

## What I'd tell myself at the start

- **Keep the full transcript as the base layer.** Summaries of summaries drift. With the transcript underneath, every claim can be traced and every quote checked.
- **Let LLMs extract and write, and let code verify and assemble.** Agents produce JSON and drafts; scripts check quotes, build pages and enforce copyright limits.
- **Make every step resumable and idempotent.** Long runs get interrupted by sleep, rate limits and content filters. Resuming should cost nothing.
- **Use plain files in Git.** Rebuilding the search index, the wiki pages or the blog from them is a single command.
