---
title: "Open Knowledge Format (OKF): Google's Spec for LLM Wikis, Tested on My Own"
description: "What Google's Open Knowledge Format v0.3 defines (one required field, Markdown links, trust and freshness fields, two agent skills), who backs it, how Knowledge Catalog imports it, and what happened when I ran the official validator on my own Markdown wikis."
pubDate: 2026-12-10
tags: ["okf", "llm-wiki", "enterprise-context", "knowledge-management", "google-cloud", "open-standards"]
draft: false
---

Today I learned that my wikis are almost Open Knowledge Format already, with one gap. OKF tools can't see any of my links.

Google Cloud published the [Open Knowledge Format](https://github.com/open-knowledge-format/open-knowledge-format) (OKF) in June 2026. They describe it as a spec that "formalizes the LLM-wiki pattern into a portable, interoperable format" ([Google Cloud, 12 Jun 2026](https://cloud.google.com/blog/products/data-analytics/how-the-open-knowledge-format-can-improve-data-sharing)). I run two LLM wikis of that kind: a personal Obsidian wiki and the [podcast wiki](/til/2026/12/podcast-llm-wiki-pipeline/) built from about 4,000 episodes. So I read the spec and ran its validator on both.

## What OKF is

A bundle is a folder of Markdown files with YAML frontmatter. Each file holds one *concept*: a table, a metric, a runbook, a person, an idea. The rules are short ([SPEC.md v0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md)):

- **One required field: `type`.** It is a free string such as `Metric` or `Playbook`, and there is no registry of types. `title`, `description`, `resource` (the URI of the thing described) and `tags` are optional.
- **Links are ordinary Markdown links**, relative to the file or starting with `/` at the bundle root. They have no type: the text around a link says what the relationship is. Broken links are allowed.
- **`index.md` and `log.md` are reserved.** The index lists a folder's concepts so an agent can browse without reading everything. The log has `## YYYY-MM-DD` headings. The root `index.md` can carry `okf_version`, `title`, `description` and `license`.
- **Any extra key is allowed.** Tools must keep keys they don't understand, and v0.3 asks you to name your own keys `x-<producer>-<name>`.

Three versions came out in six months. [v0.2](https://cloud.google.com/blog/products/data-analytics/okf-v0-2-adds-trust-signals) (24 Jul) added trust fields. [v0.3](https://cloud.google.com/blog/products/data-analytics/introducing-okf-v0-3) (blog dated 19 Nov) added strict parsing rules, bundle metadata, `superseded_by`, a versioning policy and two agent skills.

## The trust fields

This part is the most interesting for anyone whose wiki is written by agents:

- `sources`: what a concept was built from, with optional facts about each source (`author`, `usage_count`, `last_modified`). A footnote whose label is a source `id` ties a single claim to its source. Google's line: "OKF records the signals, not a credibility score."
- `generated: { by, at }` records who wrote the content and when it last changed. `verified: [{ by, at }]` records who checked it. A consumer derives a trust tier from these: unverified, machine-confirmed, or human-reviewed. Only a `human:<id>` actor gives the top tier. Since v0.3 a check counts only if it is newer than the last change, so an agent edit drops a page back down.
- `status` (draft, stable or deprecated), `superseded_by` and `stale_after` (a fixed date after which the page needs checking again).
- `Attested Computation`: a concept that holds the approved SQL for a metric. The agent may only fill in the parameters, and a deterministic check confirms that the approved query is what ran.

The spec defers typed relationships and per-claim validity windows. Until then it tells you to use extension keys.

## Skills, tools and who is behind it

The repo ships two [Agent Skills](https://agentskills.io). `okf-generate` writes and migrates bundles and includes a validator (`validate.py`). `okf-consume` answers questions from a bundle and reports each concept's trust tier and freshness. Both install as plugins in Claude Code, Codex or Antigravity. Note that v0.3 does not define a way to package knowledge *as* skills. It adds skills that work *on* bundles, and it lets a `SKILL.md` sit inside a bundle without counting as a concept.

The code is Apache-2.0. In November Google moved the repo to its own GitHub org, but Google still runs it. Contributions go through the Google CLA, the skills list `publisher: google`, and there is no foundation behind it. Adoption outside Google so far comes from the community, not from big vendors. [FINOS Morphir](https://github.com/finos/morphir/tree/main/kb) keeps its knowledge base in OKF. [OWOX Model Canvas](https://github.com/OWOX/models) uses OKF as its file format. [awesome-okf](https://github.com/linyiru/awesome-okf) lists linters, MCP servers and CLIs. I found no OKF import or export from Microsoft, AWS, Databricks, Snowflake, Collibra or Atlan. Be careful with lookalike sites: okf.md claims an MIT licence and shows `index.md` keys that the spec doesn't have.

## Getting a bundle into Knowledge Catalog

Google's [Knowledge Catalog](https://cloud.google.com/blog/products/data-analytics/scale-okf-bundles-across-an-organization-with-knowledge-catalog) imports a bundle with `kcmd push`. Each concept becomes a catalog entry that users find through search, protected by IAM, with the trust fields in a custom aspect. `kcmd pull` writes the bundle back out as OKF. Google's own [connector guide](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/connectors/gcp-knowledge-catalog.md) lists the limits. Links are stored as text and not resolved. Only `.md` files are copied. Access control works per entry group, not per entry. And: "Scale is untested beyond the 14-file demo."

## Is it relevant to my setup?

Partly, and the test made this clear. I ran the v0.3 validator on copies of my wikis (`uv run --with pyyaml python validate.py <dir>`). I did not change the wikis.

**As-is, the wikis are nearly conformant.** Every page already has `type` in its frontmatter (`concept`, `entity`, `person`, `source`), because I copied the same LLM-wiki pattern that OKF formalizes.

| Test | Files | Errors | Warnings | Graph edges |
|---|---|---|---|---|
| Podcast wiki, one show layer, as-is | 1,657 | 12 (all `log.md` heading format) | 15 | not measured |
| Personal wiki, as-is | 311 | 1 (`log.md` has frontmatter) | 68 | not measured |
| 20-page sample, as-is | 20 | 0 | 1 | **0** |
| Same 20 pages, converted | 24 | 0 | 89 (links to pages outside the sample) | **151** |
| Whole show layer, converted | 1,384 | 0 | 0 | 15,280 links |

**The gap is links.** The 20-page sample has 1,768 Obsidian `[[wikilinks]]` and no Markdown links. OKF only reads Markdown links, so the official viewer drew a graph with zero edges. A 181-line export script fixed that and mapped the rest:

- wikilinks become relative links, and episode links become the episode URL;
- each episode a page cites becomes a `sources` entry, and each timeline claim gets a footnote keyed to it (6,394 for the whole layer);
- `generated` holds the builder's git commit. `verified` names a `process:` actor, because my builder checks every quote word for word against the transcript. That makes every page *machine-confirmed*, never *human-reviewed*, which is honest: the paraphrased claims around the quotes are not checked;
- my other frontmatter moves to `x-pw-*` keys.

The whole layer (1,380 pages) converted in 32 seconds with zero errors.

**Where the models don't fit:** my [claim index](/til/2026/12/llm-wiki-generation-enterprise-context/) gives each *claim* a `valid_until` and a `superseded_by`. OKF only has these per *page*. If I set a page's `stale_after` to its earliest claim expiry, 269 of 1,380 pages come out stale, because one old price claim expired. OKF's `superseded_by` also means that the whole page was replaced, not that one claim has a newer value. Per-claim validity is exactly what v0.3 defers.

**What it would give me:** a documented, versioned schema I don't have to maintain myself. A free validator, viewer and consume skill. A way into Knowledge Catalog and the community tools. A standard place for the trust data I already have. **What it wouldn't:** better search ([gbrain](/til/2026/12/gbrain-enterprise-context/) already indexes the same Markdown), per-claim freshness, typed links, or neutral governance.

This links back to [The Context Wars](/posts/2026/12/enterprise-context-layers-compared/). Of the big context layers, only Google ships an open file format for curated knowledge. It is also the most concrete format so far for the shared knowledge bases that the [Interoperable Context](/posts/2026/12/interoperable-context/) letter promised but did not specify.

## What I'd do

- **Keep the native format.** Obsidian wikilinks and the claim index work well for me, and gbrain doesn't care about OKF.
- **Add an OKF export step** to the page builder: write a generated bundle to its own folder, run `validate.py` in CI, and start with one show layer.
- **Fix the two cheap mismatches at the source**: the `log.md` heading format, and frontmatter on `log.md`.
- **Keep claim validity in `x-` keys** until OKF adds validity windows, and follow the spec repo for that change.
- **For company knowledge:** write curated definitions (glossary, KPIs, runbooks) in git as Markdown that is OKF-compatible, and treat any vendor's context engine as a place to publish to, not the master copy.

## References

- Google Cloud, [How the Open Knowledge Format can improve data sharing](https://cloud.google.com/blog/products/data-analytics/how-the-open-knowledge-format-can-improve-data-sharing), 12 Jun 2026
- Google Cloud, [OKF v0.2 adds trust signals](https://cloud.google.com/blog/products/data-analytics/okf-v0-2-adds-trust-signals), 24 Jul 2026
- Google Cloud, [Scale OKF bundles across an organization with Knowledge Catalog](https://cloud.google.com/blog/products/data-analytics/scale-okf-bundles-across-an-organization-with-knowledge-catalog), 26 Aug 2026
- Google Cloud, [What's new in OKF v0.3](https://cloud.google.com/blog/products/data-analytics/introducing-okf-v0-3), 19 Nov 2026
- [OKF SPEC.md v0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md) and [Knowledge Catalog connector guide](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/connectors/gcp-knowledge-catalog.md), open-knowledge-format on GitHub
- [awesome-okf](https://github.com/linyiru/awesome-okf), community list of OKF tools
