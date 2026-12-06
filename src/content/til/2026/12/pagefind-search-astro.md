---
title: "Adding Static Full-Text Search to an Astro Blog with Pagefind"
description: "How I replaced a title-only search box with Pagefind: a post-build index of about 4,900 pages, tag filters, browsing by tag alone, and shareable search URLs. All on GitHub Pages, with no server."
pubDate: 2026-12-06
tags: ["astro", "pagefind", "search", "static-sites", "javascript"]
draft: false
---

Today I learned how to add proper search to a static Astro site with [Pagefind](https://pagefind.app/), without running a server or paying for a search service.

## The problem

The old sidebar search was a JSON list of post titles and descriptions, filtered in the browser. It covered only the 31 blog posts. The site also has about 4,000 podcast summaries, daily pages and digests. Putting all that text into one JSON file would add several megabytes to every page.

## Why Pagefind

Pagefind runs **after** the build. It reads the finished HTML and writes a search index split into small chunks. The browser then downloads only the chunks a search needs, typically a few hundred kilobytes even with thousands of pages. It also supports filters, sorting and metadata, and GitHub Pages serves it like any other static file.

On my site, it indexed about 4,900 pages in 6 seconds locally and 11 seconds on GitHub Actions. The index takes 32 MB on disk.

## 1. Run Pagefind as part of the Astro build

Install it with `npm install -D pagefind`. Instead of changing the build script or the CI workflow, I added a small Astro integration that runs Pagefind's Node API when the build finishes. That way `astro build` always produces the index, wherever it runs.

```js
// astro.config.mjs
import { fileURLToPath } from 'node:url';

const pagefind = () => ({
  name: 'pagefind',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      if (process.env.PAGEFIND === '0') return;          // skip for quick local builds
      const { createIndex, close } = await import('pagefind');
      const site = fileURLToPath(dir);
      const { index } = await createIndex({});
      const { page_count } = await index.addDirectory({ path: site });
      await index.writeFiles({ outputPath: site + 'pagefind' });
      await close();
      logger.info(`indexed ${page_count} pages`);
    },
  },
});

export default defineConfig({ integrations: [pagefind()], /* ... */ });
```

The npm package pulls in a prebuilt binary for each platform as an optional dependency, and the lockfile records all of them. So `npm ci` on the Linux CI runner works with no extra setup.

## 2. Tell Pagefind what counts as content

Once any page uses `data-pagefind-body`, Pagefind indexes **only** the elements marked with it. Pages without it are skipped. That made it easy to leave out tag lists and archive pages, which would otherwise crowd the results. I added the attribute to the article element of each content template, and `data-pagefind-ignore` to the parts that add noise: breadcrumbs, the date line, the table of contents, series navigation and footers.

```astro
<article class="post-single" data-pagefind-body>
  <SearchMeta title={post.data.title} section="Blog posts" date={post.data.pubDate} topics={...} />
  <div class="post-meta" data-pagefind-ignore>…</div>
  <div class="post-content" data-pagefind-weight="2"><Content /></div>
  <footer data-pagefind-ignore>…</footer>
</article>
```

`data-pagefind-weight="2"` on the post body makes my own blog posts rank a little above podcast summaries that use the same words.

**A pitfall:** Pagefind takes the result title from the first `<h1>` on the page, and my site header has one with the site name. Every result came back titled "Divya van Mahajan". The fix was to set the title explicitly (see below).

## 3. Filters and metadata, without visible markup

Pagefind filters can come from `<meta>` tags inside the indexed body, so nothing extra shows on the page. I wrapped them in one component:

```astro
---
// SearchMeta.astro
const { section, show, date, topics = [], companies = [], tags = [], title } = Astro.props;
const iso = date ? new Date(date).toISOString().slice(0, 10) : undefined;
---
<meta data-pagefind-filter="Section[content]" content={section} />
{show && <meta data-pagefind-filter="Show[content]" content={show} />}
{iso && <meta data-pagefind-filter="Year[content]" content={iso.slice(0, 4)} />}
{iso && <meta data-pagefind-sort="date[content]" content={iso} />}
{iso && <meta data-pagefind-meta="date[content]" content={iso} />}
{title && <meta data-pagefind-meta="title[content]" content={title} />}
{topics.map((t) => <meta data-pagefind-filter="Topic[content]" content={t} />)}
{companies.map((c) => <meta data-pagefind-filter="Company[content]" content={c} />)}
{tags.map((t) => <meta data-pagefind-filter="Tag[content]" content={t} />)}
```

- `data-pagefind-filter` creates a filter group with page counts.
- `data-pagefind-sort` makes "newest first" possible.
- `data-pagefind-meta` returns values with each result.

## 4. One topic list for posts and podcasts

Podcast pages already had a controlled list of 30 topics and 13 companies. Blog and TIL tags are free-form (`ai-agents`, `Agents`, `ai-agent`, …). A small mapping table converts each lower-cased blog tag into the shared topics and companies (`ai-agents` → `agents`, `aws` → `amazon`). Tags with no match go into a separate "Tag" filter, so nothing is lost. A single "Topic" tick now finds blog posts and podcast summaries together.

## 5. A custom UI instead of the default one

Pagefind ships a ready-made UI (`pagefind-ui.js`). It works, but I wanted two things it wouldn't do:

- **Browse by tag alone.** Tick a topic with an empty search box and see everything tagged with it. The default UI stays empty until you type something.
- **A sort switch and search state in the URL**, so links like `/search/?q=harness&topic=agents` can be shared.

The JavaScript API makes a custom UI short. Passing `null` as the search term runs a filter-only search:

```js
const pf = await import('/pagefind/pagefind.js');
const all = await pf.filters();                      // every filter value with its page count

const res = await pf.search(query || null, {
  filters: { Topic: { all: ['agents'] }, Section: { any: ['Blog posts', 'TIL'] } },
  sort: query ? undefined : { date: 'desc' },
});
res.filters;                                          // counts for the current search
const page = await Promise.all(res.results.slice(0, 15).map((r) => r.data()));
// each item: url, excerpt (with <mark> highlights), meta.title, meta.date, sub_results
```

`all` means the page must have every ticked value, which suits topics. `any` means it can have any of them, which suits shows, sections and years. After every change the page rewrites the URL with `history.replaceState`, and on load it reads the URL back, so every search can be bookmarked.

**A pitfall:** Astro's scoped `<style>` doesn't reach HTML inserted by JavaScript, so the result list had no styling. Using `<style is:global>` on the search page, with selectors kept under the page's own ids, fixed it.

The sidebar box loads `pagefind.js` the first time it gets focus, shows the top five results, and links to the full page.

## 6. Testing locally

`astro dev` never runs the build hook, so search isn't available in dev mode. To test it, run:

```bash
npx astro build && npx astro preview --port 4322
```

## Result

- A [search page](/search/) with Topic, Company, Section, Show, Year and Tag filters, each with result counts.
- Browsing by tag alone, with results newest first.
- Search URLs that can be bookmarked and shared.
- Quick results in the sidebar.
- No server and no cost. The index rebuilds on every deploy, so new podcast summaries are searchable as soon as they're published.
