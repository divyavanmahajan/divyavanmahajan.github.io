# Podcasts section (non-AIDB podcast summaries)

Status: live. 2026 back catalogue summarised (November 2026); older episodes
are being backfilled by `scripts/podcast-backfill-driver.py`. Topics and
monthly/yearly summaries exist for every show (AIDB included).

## Why

The AI Daily Brief (AIDB) already has a section (now `/podcasts/ai-daily-brief/`)
built from the notes in `~/projects/volvo/ai-update/notes/`. Divya also follows
Practical AI, Latent Space, The Cognitive Revolution, Dwarkesh Podcast, the Lex
Fridman Podcast (`lex-fridman`), No Priors (`no-priors`, added 2026-11-21) and Turing Post
(`turing-post`, Ksenia Se's Inference interviews and Attention Span solo episodes, added
2026-11-21) and Epoch After Hours (`epoch-ai`, Epoch AI's podcast: its researchers and guests
on forecasting, scaling, compute, benchmarks and the economics of AGI; 7 episodes from 2025-01,
added 2026-11-22, transcripts from epoch.ai's edited transcripts or Transistor) and The Pragmatic
Engineer (`pragmatic-engineer`, Gergely Orosz's interviews on how software is built at Big Tech and
startups, engineering careers and AI for software engineering; 84 episodes from 2024-09, added
2026-11-25, transcripts = Substack's diarized ASR from the podcast RSS `podcast:transcript`) and Moonshots
with Peter Diamandis (`moonshots-diamandis`, Peter H. Diamandis and his "Moonshot Mates" Salim Ismail, Dave
Blundin and Alexander Wissner-Gross on AI, exponential tech, longevity, robotics, energy and space; ~320
episodes from 2022-10, added 2026-11-27, transcripts = YouTube auto-captions, the only free source; not to
be confused with X's The Moonshot Podcast, `moonshot`) and The Moonshot Podcast (`moonshot`, X, the
moonshot factory: Astro Teller on X's moonshots in self-driving cars, drones, connectivity, AI, robotics,
energy, climate, agriculture and health; 30 episodes 2025-03..2026-06 incl. one YouTube-only Deep Dive,
added 2026-11-27, transcripts = YouTube captions: show-uploaded track for season 2, auto-captions for
season 1 and most Deep Dives) and The McKinsey Podcast (`mckinsey`, McKinsey & Company's flagship podcast:
partners, researchers and outside CEOs with cohosts Lucia Rahilly and Roberta Fusaro on strategy,
leadership, AI, operations, the economy and the workplace; ~280 episodes from 2015-11, added 2026-12-03,
transcripts = the mckinsey.com episode-page transcript, or McKinsey's YouTube captions when the site text
is condensed) and Stratechery (`stratechery`, labelled "Stratechery (Articles)": Ben Thompson's free weekly
Articles on tech strategy, Aggregation Theory, platforms, media, regulation and AI; ~615 written essays from
2013 (plus 3 Tumblr reposts from 2009-2010), added 2026-12-04; these are TEXT articles, not a podcast: the
full article text is the "transcript", from the public WordPress Articles category and the free article
pages; the paywalled Updates, Interviews and Sharp Tech/Dithering/Sharp China podcasts are out of scope) and
Benji's AI Playground (`benji-ai-playground`, labelled "Benji's AI Playground (Innovate Futures)": Benji's
single-speaker, screen-recorded YouTube tests and tutorials of AI video/image models, ComfyUI workflows,
upscalers and local open models and agents; ~264 videos from 2025-01, added 2026-12-04; a video channel,
not a podcast: transcripts = YouTube auto-captions, the video description is kept in the page header; his
Patreon "Innovate Futures @ Benji" posts the same videos and is locked/unused) and In the Loop AI
(`in-the-loop-ai`: Josh Kale and Ejaaz Ahamadeen on the frontier AI race, AI stocks and markets, chips
and data centers, SpaceX/xAI; launched 2025-05 as Bankless's "Limitless Podcast", rebranded "In The Loop"
in October 2026 with mostly Ejaaz solo episodes since; 274 episodes from 2025-05, added 2026-12-07;
transcripts = the free Transistor publisher transcripts (SRT/txt) in its RSS feed, with first-name
speaker labels); their
transcripts live in the blog wiki repo (`~/projects/wiki/blog/<show>/episodes/YYYY/MM/`).
This section publishes short per-episode summaries of those shows with the same
shape as AIDB (listing by year/month, one page per episode, RSS, topics,
monthly and yearly summaries), but as a separate collection, pipeline and URL
space.

## Pipeline

```
wiki/blog/<show>/episodes/YYYY/MM/YYYY-MM-DD-slug.md   (transcripts, read only)
        |  agent follows scripts/PODCAST_SUMMARY_INSTRUCTIONS.md
        v       (scripts/podcast-pending.js lists what is missing)
podcast-summaries/<show>/YYYY-MM-DD-slug.md            (staging, committed)
        |  node scripts/sync-podcasts.js  (validates, transforms frontmatter)
        v
src/content/podcasts/<show>/YYYY/MM/slug.md            (collection `podcasts`)
        |  astro build
        v
/podcasts/<show>/YYYY/MM/slug/
```

- Staging lives in the blog repo (`podcast-summaries/`), not in the wiki,
  because the wiki is fed by transcription jobs and must stay read only for
  this workflow. `PODCAST_SUMMARIES_DIR` overrides the location.
- Summaries, never transcripts: thesis, 4-6 attributed key points, at most two
  verbatim quotes of about 30 words or fewer. `sync-podcasts.js` rejects files
  with more than 2 quotes, more than 600 body words, a `## Transcript` section,
  a missing Thesis/Key points section, or a date/show mismatch with the
  filename and folder.
- The sync drops working fields (`source_transcript`) and renames
  `date` -> `pubDate`, `duration_min` -> `durationMin`.
- The sync does not `git add` (unlike `sync-ainews.js`), because the repo may
  hold staged AIDB files from the ai-update workflow. Commit with explicit
  pathspecs. `--prune` deletes published files whose staging file is gone;
  without it they are reported as ORPHAN.
- Commit gotcha: `.git/hooks/pre-commit` runs `sync-ainews.js`, which does
  `git add src/content/ainews/`. If AIDB files are already staged by the
  ai-update workflow, they get swept into any commit, even one with explicit
  pathspecs. Use `git commit --no-verify -- <paths>` in that situation.

## Topics (all shows, one vocabulary)

The blog wiki has an LLM-wiki layer per show (Karpathy "LLM wiki" pattern):
per-episode extractions `<show>/extractions/<episode>.json` (entities and
concepts, role `central`/`notable`, claims with transcript-verified quotes;
AIDB's are at the repo root). Topic tags are built from them.

- Vocabulary: `src/data/podcast-taxonomy.json` (was `ainews-taxonomy.json`),
  shared by AIDB and all other shows: 20 topics, 13 companies, each mapping to
  canonical extraction names (after `scripts/wiki_aliases.json`), plus
  `keywords` for the summary-text fallback. Grown from the data:
  `node scripts/build-podcast-tags.mjs --report` lists the most central names
  across ALL shows' extractions that no tag covers. Only add tags; renaming a
  slug breaks tag URLs.
- Secondary topics (`secondary_topics` in the taxonomy, added 2026-11-22 for
  the pre-LLM and non-AI back catalogue): `machine-learning`,
  `computer-vision`, `nlp-and-speech`, `mlops-and-data`, `science`,
  `physics-and-space`, `history-and-geopolitics`, `society-and-culture`,
  `economics-and-crypto`, `software-engineering`. Primary (AI) topics are picked exactly as before
  without them; secondary topics only fill the remaining `max_topics` slots
  (extraction score >= 2, then summary-text match >= 4 where the free-form
  tags also count, then a single notable-only match for otherwise untagged
  episodes). So they never change an episode's AI topics. Untagged episodes
  went from 520 to 149 (Lex Fridman 332 -> 106, Practical AI 113 -> 17,
  Dwarkesh 33 -> 2); the rest is mostly sport, comedy and programming.
- `software-engineering` (secondary, added 2026-11-26 for The Pragmatic
  Engineer and the programming episodes of Lex Fridman / Practical AI):
  architecture, distributed systems, engineering management and culture,
  developer productivity, platform engineering/DevOps/CI/CD, observability,
  on-call, testing, code review, programming languages, open-source
  maintenance, hiring and tech careers. Untagged went from 137 to 104
  (Pragmatic Engineer 23 -> 0, Lex Fridman 71 -> 63, Practical AI 17 -> 15);
  0 primary tags changed. Generic names (`Testing`, `Hiring`, `Rust`,
  `Python`, `Java`, ...) are extraction-only (`TEXT_SKIP` in
  `scripts/lib/podcast-wiki.mjs`) so they do not match free text.
- AIDB: `scripts/build-ainews-tags.mjs` (unchanged scoring) writes
  `src/data/ainews-tags.json`; `sync-ainews.js` merges them into the AIDB
  frontmatter `tags`. Vocabulary changes reach AIDB on its next publish
  (`scripts/publish-ainews.sh`).
- Other shows: `node scripts/build-podcast-tags.mjs` writes
  - `src/data/podcast-tags.json` `{"<show>/<staging-basename>": [tags]}`:
    extraction scoring identical to AIDB (central = 3, notable = 1, same
    thresholds); for episodes without an extraction a conservative match of
    taxonomy names + keywords in title/description/thesis/key points (max 3
    topics + 3 companies; precision ~0.75 against the extraction tags);
  - `src/data/podcast-topic-stats.json`: `tagSource` per episode
    (`extraction` | `summary`) and, per tag and show (AIDB included), the 3
    most central related entities/concepts (excluding the tag's own names,
    hosts and, on topic tags, the big-company names).
  Re-running picks up new summaries and new extractions automatically; the
  backfill driver runs it after every batch.
- The controlled tags are merged at build time (`src/podcast-topics.mjs`,
  keyed by show + date + slug), so the episode files keep only their
  free-form `tags`. Decision: free-form tags stay secondary (small `#tag`
  links under the topic badges, `/podcasts/tags/<tag>/`, and a "Free-form
  tags" block on the per-show topic index); topic pages use only the
  controlled vocabulary.
- The GitHub Actions build never reads the wiki: everything is in `src/data/`.

## Monthly and yearly summaries

```
podcast-summaries/<show>/*.md  +  wiki extractions (ranked items, verified claims)
        |  node scripts/podcast-periodic-pack.mjs --show S --period YYYY-MM   (data pack)
        |  agent follows scripts/PODCAST_PERIODIC_INSTRUCTIONS.md
        v
podcast-periodic/<show>/YYYY-MM.md | YYYY.md          (staging, committed)
        |  node scripts/sync-podcasts.js [--periodic-only]   (validates)
        v
src/content/podcast-periodic/<show>/<period>.md       (collection `podcast-periodic`)
        v
/podcasts/<show>/periodic/<period>/
```

- Separate staging folder (not `podcast-summaries/<show>/periodic/`) so the
  backfill driver, which `git add`s `podcast-summaries` and
  `src/content/podcasts`, never sweeps them into its commits; separate
  collection so the episode schema stays strict.
- Written from the episode summaries and the extractions, never from
  transcripts. Backbone of `## Main themes` = the period's items ranked by
  central count, then mentions; `## Rising and fading` (share of analysed
  episodes vs the previous month/year; for a year with too little previous
  data, second half vs first half) and `## Topics` are computed by the pack
  script. At most 3 quotes, each <= 25 words and verbatim from a verified
  extraction quote.
- Validation (`scripts/lib/podcast-periodic.mjs`): sections, <= 800 words,
  quotes, `episodes` = `sources`, dates, and every `/podcasts/...` link must
  resolve to a published episode of that period, a tag, or a staged summary.
- Missing/stale: `node scripts/podcast-periodic-status.mjs [--year YYYY]`
  (month/year with >= 2 published episodes and no summary; stale = episodes
  added since `generated`, an in-progress period that has ended, or a year
  older than one of its months). Older years: generate after their backfill
  is complete.

## Routes

| Route | File |
|---|---|
| `/podcasts/` (show cards, latest monthly summary per show incl. AIDB, 15 most recent) | `src/pages/podcasts/index.astro` |
| `/podcasts/<show>/` (calendar + month list, links to topics and periodic) | `src/pages/podcasts/[show]/index.astro` + `src/components/PodcastEpisodeList.astro` |
| `/podcasts/<show>/YYYY/MM/<slug>/` | `src/pages/podcasts/[...slug].astro` |
| `/podcasts/<show>/tags/`, `/podcasts/<show>/tags/<tag>/` | `src/pages/podcasts/[show]/tags/` |
| `/podcasts/<show>/periodic/`, `/podcasts/<show>/periodic/<YYYY-MM or YYYY>/` | `src/pages/podcasts/[show]/periodic/` |
| `/podcasts/topics/`, `/podcasts/topics/<tag>/` (all shows incl. AIDB, "Across shows" block) | `src/pages/podcasts/topics/` + `src/lib/podcast-topic-episodes.ts` |
| `/podcasts/tags/<tag>/` (free-form tags) | `src/pages/podcasts/tags/[tag].astro` |
| `/podcasts/rss.xml` (all shows), `/podcasts/<show>/rss.xml` | `src/pages/podcasts/rss.xml.js`, `src/pages/podcasts/[show]/rss.xml.js` |
| AIDB: `/podcasts/ai-daily-brief/{,periodic/,tags/}` | `src/pages/podcasts/ai-daily-brief/` |
| `/podcasts/digest/`, `/podcasts/digest/YYYY-MM/` (monthly cross-show digest, IBM Carbon style) | `src/pages/podcasts/digest/` + `src/lib/podcast-digests.ts` + `src/layouts/WideLayout.astro` |
| `/podcasts/daily/`, `/podcasts/daily/YYYY-MM-DD/`, `/podcasts/daily/rss.xml` (daily cross-show summary) | `src/pages/podcasts/daily/` + `src/lib/podcast-daily.ts` |

## Monthly cross-show digest (/podcasts/digest/)

One page per month covering ALL shows, AIDB included. It has a headline, 6-10 cross-show
themes (chips jump to episodes), "What it means for enterprise architecture" and every
episode with its summary, a link to the original episode and a link to this site's own
summary page. The look follows IBM Carbon (Plex fonts, flat tiles, one blue accent).

```
wiki/blog/**/episodes + extractions (summary)        (read only)
   fallbacks: published summary description -> podcast-digests/summaries.json -> show notes
        |  node scripts/podcast-digest.mjs --pack --month P   (agent writes themes from the pack,
        v                                                    scripts/PODCAST_DIGEST_INSTRUCTIONS.md)
podcast-digests/themes/YYYY-MM.json                   (staging, committed)
        |  node scripts/podcast-digest.mjs --month P | --year YYYY
        v
src/data/podcast-digests/YYYY-MM.json                 (committed; CI has no wiki)
```

- Status: `node scripts/podcast-digest.mjs --status --year YYYY` (episodes, gaps, theme
  check, `STALE-DATA` when new episodes landed, `THEMES-STALE` when the themes were
  written for fewer episodes). `--check` exits 1 on any problem.
- Only months with themes get a page. The current month is marked "In progress".
  Regenerate its themes once the month is over.
- Implications are written for a public audience. No employer-internal content.
- Episode collection, summary fallbacks and ref resolution live in
  `scripts/lib/podcast-episodes.mjs`, shared with the daily summary. Shows = AIDB
  (`aidb`, wiki root) + every show in `src/podcast-shows.mjs` that has a wiki folder.
- Each digest page links to that month's daily pages ("Day by day").

## Daily cross-show summary (/podcasts/daily/)

The monthly digest's little sibling, same inputs and look: one page per day that has
episodes, across ALL shows including AIDB. A headline (what mattered that day), 2-5 short
themes (40-70 words, cross-show where the day allows, chips jump to the episodes), one
"Why it matters" line for enterprise architects and technology leaders (public: generic,
nothing internal), then every episode of the day with its 2-3 sentence summary, a link to
the original episode and to this site's own summary page (added automatically at build
time once that summary is published). The index lists days newest first, grouped by month;
day pages link to the previous/next day and to the month's digest. `/podcasts/` shows a
"Latest daily summary" block. Daily pages are also items in `/podcasts/rss.xml` and in
their own feed `/podcasts/daily/rss.xml`.

```
wiki/blog/**/episodes + extractions (summary + central items/claims)   (read only)
        |  node scripts/podcast-daily.mjs --pack --day D   (agent writes the text from the pack,
        v                                                    scripts/PODCAST_DAILY_INSTRUCTIONS.md)
podcast-daily/themes/YYYY-MM-DD.json                  (staging, committed)
        |  node scripts/podcast-daily.mjs --day D | --range A..B | --all
        v
src/data/podcast-daily/YYYY-MM-DD.json                (committed; CI has no wiki)
```

- `--status [--days 30 | --range A..B]`: episodes and shows per day, episodes without a
  summary, theme check, `NO-DATA`/`STALE-DATA`, `THEMES-STALE(n->m)` when episodes landed
  after the text was written.
- `--todo`: days since the last daily page (inclusive) with episodes and no or stale
  text, one per line. The daily cron (0a6775770c21, step E3) writes those, rebuilds the
  last 7 days of data (`--range`), checks, builds and commits only `podcast-daily
  src/data/podcast-daily`.
- `--check [--day D | --range A..B | --days N]` (default: every themes file) exits 1 on
  any theme error (2-5 themes, 1 allowed for a 1-episode day; bodies 30-90 words; refs
  resolve; headline <= 60 words; why-it-matters line; no Volvo; no hype words) or stale data.
- Only days with text get a page. Backfill started at 2026-10-29 (30 days); written by 10
  parallel `hermes chat --oneshot` workers (`daily-workers.sh` in the podcast-blog-publish
  skill), about 5 minutes for 29 days.

Header nav has a "Podcasts" entry. Show metadata (name, description, homepage,
URL slug = wiki folder name) is in `src/podcast-shows.mjs`, shared by the
schemas (`show` enum), the pages and the scripts. A show only gets pages once
it has at least one published summary.

## Separation from AIDB

- Different collections (`podcasts`, `podcast-periodic` vs `ainews`), sources
  and sync scripts; AIDB is not in `podcast-shows.mjs`. Shared: the taxonomy
  file, and the cross-show views (`/podcasts/`, `/podcasts/topics/`), which
  read AIDB's collection without changing it.

## Adding episodes

See the Hermes skill `podcast-blog-publish`, or:

```
node scripts/podcast-pending.js --show latent-space --latest 3
# write summaries per scripts/PODCAST_SUMMARY_INSTRUCTIONS.md
node scripts/sync-podcasts.js --dry-run && node scripts/sync-podcasts.js
node scripts/build-podcast-tags.mjs
node scripts/podcast-periodic-status.mjs --year 2026   # regenerate stale months
npm run build
```

## Open questions

- Should the AIDB tags be regenerated now with the extended vocabulary
  (changes tags on ~100 AIDB episodes), or wait for the next AIDB publish?
- Quotes from VTT-caption transcripts (Latent Space) have no speaker labels;
  attribution is inferred from context and should be reviewed.
- No Priors transcripts are mostly YouTube auto-captions (no punctuation, no
  speaker labels, garbled names); older Lex Fridman episodes (2018-2023) use
  YouTube captions too. Summaries of those episodes infer attribution from
  context. Paid transcription of these episodes would need Divya's approval.
- Shows added after the backfill driver's 2026 phase (Lex Fridman, No Priors)
  got their 2026 summaries written directly (Turing Post: its whole catalogue,
  2025-04 onward, was written directly before registering the show; Epoch After Hours: all 7
  episodes written directly when the show was added; The Pragmatic Engineer: all 84 episodes
  written directly with parallel `episode-workers.py` workers when the show was added); the driver covers their older
  episodes (it only takes episodes before 2026-01-01 in its "older" phase).
- The Pragmatic Engineer transcripts are Substack ASR with diarization; host/guest labels are
  mapped by a heuristic and multi-guest episodes keep `Speaker N`, so summaries attribute
  multi-guest statements from context.
- Moonshots with Peter Diamandis transcripts are YouTube auto-captions (no punctuation, no speaker
  labels; roundtables of 4-5 voices run 2-2.5 h), so summaries attribute only from context. All
  episodes were summarised directly when the show was added, by a per-show queue of parallel
  oneshot workers (`summary-queue.py` pattern), not the backfill driver.
- The Moonshot Podcast (`moonshot`) transcripts are YouTube captions without speaker labels
  (season 2 show-uploaded and punctuated; season 1 and Deep Dives 1-9 auto-captions). All 30
  episodes were summarised directly with parallel `episode-workers.py` workers when the show was
  added (biology/health episodes in their own worker). Most episodes are not about AI, so topic
  tags lean on the secondary topics (science, physical-ai) and many episodes may stay untagged.
- The McKinsey Podcast (`mckinsey`) transcript pages carry a verbatim `## Transcript` (YouTube
  captions for recent episodes, or the mckinsey.com transcript) and, when the site text is condensed,
  a second `## Edited transcript (speaker-labelled)`; summary quotes come only from `## Transcript`.
  Summaries were written per stage (newest first) with the per-show `episode-queue.py`. Most episodes
  are business topics (strategy, leadership, consumer, economics), so many get only secondary topic
  tags or none: business extraction names (Economic outlook, Globalization, Economic mobility, Private
  equity; Women in the workplace, Broken rung, Employee burnout, Mental health at work, DEI) are mapped
  to economics-and-crypto / society-and-culture in `src/data/podcast-taxonomy.json`; about 118 of 265
  episodes still have no topic tag (no new topics were created).
- Stratechery (`stratechery`, "Stratechery (Articles)") is a written newsletter, not a podcast: each free
  weekly Article is an "episode" (host Ben Thompson, no guests) and the `## Transcript` section is the
  full article text (block quotes as `> `, images as `[image: alt]`, italics dropped). The registry entry
  carries `format: 'articles'`, which switches the show page and summary pages to article wording
  ("Read the original article", "Article" breadcrumb, article disclaimer). Summaries say "Thompson
  argues" and quote only his own words, never the `> ` block quotes (those are executives, reports or
  his older articles). Written per stage (newest first) with the per-show `episode-queue.py`.
  All 615 Articles (2009-12..2026-11) have summaries. Most older articles are about media, social
  networks, streaming and business models rather than AI, so these extraction names were mapped to the
  secondary topics (2026-12-04): economics-and-crypto = Advertising/Subscription business model, Bundling
  and unbundling, Business models, Zero marginal costs, Network effects, Pay-TV bundle, Freemium,
  Conservation of Attractive Profits, Aggregation Theory, Aggregators, Disruption theory;
  society-and-culture = Media disruption, Streaming wars, Attention economy, Cord-cutting, Creator
  economy, Tech regulation, Antitrust, Net neutrality. Untagged Stratechery articles fell from 167 to 27;
  primary (AI) tags of every show unchanged; 14 other-show episodes gained a secondary tag.
- Benji's AI Playground (`benji-ai-playground`) is a YouTube tutorial channel (each video is an
  "episode", host Benji, no guests). Transcripts are YouTube auto-captions that garble model names
  ("Laura" = LoRA, "comfy UI" = ComfyUI, "Quen" = Qwen): summaries spell names from the page's
  `## Video description` and copy quotes exactly. Speechless music/short-drama demos are listed in the
  wiki's `benji-ai-playground/no_transcript.json` and get no summary. Summaries written per stage
  (newest first) with the per-show `episode-queue.py` (`--words 9000`, 3 videos per worker). Most videos
  are about generative video/image models, which the vocabulary barely covered, so these extraction
  names were mapped to the existing primary topic `generative-media` (2026-12-04): AI video generation,
  Image generation, Text-to-video, Image-to-video, Video-to-video, Video upscaling, Image editing,
  ComfyUI, ComfyUI workflows, AI music generation, MiniMax H3, Wan 2.2, Hunyuan Video, Character
  consistency, Motion control, Text-to-image (not LoRA, which other shows use for LLM fine-tuning);
  10 other-show episodes (Suno, ComfyUI, Playground AI, Shopify product imagery, ...) gained
  `generative-media`.
