---
title: "WebMCP: Giving Browser Agents Tools Instead of Screenshots, and How I Would Add It to This Blog"
description: "WebMCP is a draft web API that lets a page register tools that AI agents in the browser can call. What it is, how the API looks today, who backs it, its security model and open problems, how it differs from an MCP server and llms.txt, and a design for adding it to this static Astro blog with no server at all."
pubDate: 2026-12-06
author: "Divya van Mahajan"
categories: ["AI", "Architecture"]
tags: ["webmcp", "mcp", "ai-agents", "browser", "astro", "pagefind"]
draft: false
linkedin: false
---

Most agents that use a website today take a screenshot or a DOM snapshot, guess which button does what, click, and look again. It works, but it is slow and breaks when the layout changes.

**WebMCP** is a proposal to give those agents a better path. A web page registers a few named **tools**, each with a description, a JSON Schema for its input and a JavaScript function. An agent running in the browser can list the tools and call them directly. In [Who Owns the Front Door?](/posts/2026/12/agent-interaction-layer-compared/) I looked at where people meet agents, including the browser. WebMCP is about what the website offers once the agent arrives.

This post explains WebMCP as of early December 2026, then sketches how I would add it to this blog, a static site on GitHub Pages with no server.

## What WebMCP is and why

The [WebMCP explainer](https://github.com/webmachinelearning/webmcp) (first published 13 August 2025) states the goal in one line: "The motivation of WebMCP is to provide a lightweight way to adapt web content for use by AI agents."

The explainer contrasts two ways for an agent to use a service:

- **Backend integrations**, such as an MCP server or an OpenAPI description. The agent's platform calls the service's servers directly. That skips the web page, so the site has to rebuild the user's state and login on a separate server.
- **In-browser tools**. The page defines tools in its own JavaScript. They run in the tab, with the user's session, and can update what the user sees.

The explainer notes that general-purpose agents often work from screenshots and snapshots of the DOM and accessibility tree, then simulate clicks and typing. WebMCP gives them an alternative and gives the site control over how agents use it ([explainer](https://github.com/webmachinelearning/webmcp), [Chrome for Developers](https://developer.chrome.com/docs/ai/webmcp)).

## How it works

There are two APIs.

**The imperative API.** The page calls `document.modelContext.registerTool()`. A tool has a `name`, an optional `title`, a `description`, an `inputSchema`, an optional `outputSchema`, optional `annotations` and an `execute` function. The function returns a value that the browser serialises to JSON for the agent ([spec, section 4.2](https://webmachinelearning.github.io/webmcp/)):

```js
if ("modelContext" in document) {
  await document.modelContext.registerTool({
    name: "search_flights",
    description: "Searches for one-way or round-trip flights.",
    inputSchema: { type: "object", properties: { origin: { type: "string" } } },
    annotations: { readOnlyHint: true },
    execute: async ({ origin }, { signal }) => searchFlights(origin, { signal }),
  });
}
```

To remove a tool you pass an `AbortSignal` when registering it and abort it later. In-page agents can call `getTools()` and `executeTool()`. A newer `waitForToolsUntil(promise)` tells agents to wait while the page is still registering tools ([spec](https://webmachinelearning.github.io/webmcp/), [Chrome API updates](https://developer.chrome.com/docs/ai/webmcp/updates)).

**The declarative API.** You add `toolname` and `tooldescription` attributes to an ordinary HTML `<form>`. The browser builds the JSON Schema from the form fields. `toolparamdescription` describes a field, `toolautosubmit` lets the agent submit, and the submit event gets an `agentInvoked` flag and a `respondWith()` method to return a result ([Chrome declarative API](https://developer.chrome.com/docs/ai/webmcp/declarative-api)).

**The API has changed a lot.** Early articles and demos use `navigator.modelContext` and `provideContext()`. Chrome removed `provideContext()` and `clearContext()` in Chrome 147, replaced `unregisterTool()` with an `AbortSignal` in 148, deprecated `navigator.modelContext` in 150 and removed it in 152. `registerTool()` became async in 151, and `outputSchema` arrived in 159 ([Chrome API updates](https://developer.chrome.com/docs/ai/webmcp/updates), 26 November 2026). Code written for the 2025 shape registers nothing in a current Chrome.

## Status and who backs it

- **Spec stage.** WebMCP is a Draft Community Group Report of the W3C Web Machine Learning Community Group, dated 4 December 2026. The document says: "It is not a W3C Standard nor is it on the W3C Standards Track." Its editors are two Microsoft and two Google engineers ([spec](https://webmachinelearning.github.io/webmcp/)).
- **Chrome.** A developer trial behind `chrome://flags/#enable-webmcp-testing` started in Chrome 146. A public origin trial started in Chrome 149 and was extended to Chrome 162 ([Chrome Status](https://chromestatus.com/feature/5117755740913664), [Chrome for Developers](https://developer.chrome.com/docs/ai/webmcp)). Without a flag or an origin-trial token, `document.modelContext` does not exist.
- **Edge.** Microsoft documents WebMCP for Edge 159 and later, with a local flag and a separate Edge origin trial ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-edge/web-ai/webmcp), 2 December 2026).
- **Firefox and Safari.** Chrome Status shows no position from either ([Chrome Status](https://chromestatus.com/feature/5117755740913664)).
- **Polyfills.** The Community Group publishes `@w3c/webmcp-polyfill` for the standard API. MCP-B's `@mcp-b/global` wraps it and adds a bridge to MCP clients, plus MCP prompts and resources ([MCP-B: choose a runtime](https://docs.mcp-b.ai/how-to/choose-runtime), [npm](https://www.npmjs.com/package/@mcp-b/global)). The explainer lists MCP-B as prior art ([explainer](https://github.com/webmachinelearning/webmcp)).

So: a serious proposal from two browser makers, with working code, but not a standard, and only in Chromium browsers behind a trial.

## Security, consent and open problems

The spec spends much of its length on security. It names prompt injection through tool descriptions (tool poisoning) and through tool outputs, misrepresented intent, privacy leaks through over-broad parameters, and the same-origin policy ([spec, section 6](https://webmachinelearning.github.io/webmcp/)). The current controls are modest:

- **Origins.** Tools are visible to same-origin agents by default. A tool is shared with another origin only if both sides opt in, through `exposedTo` on the tool and `fromOrigins` on the caller. Cross-origin iframes need `allow="tools"` ([spec](https://webmachinelearning.github.io/webmcp/), [Chrome](https://developer.chrome.com/docs/ai/webmcp)).
- **Annotations.** `readOnlyHint`, `untrustedContentHint` (the output contains third-party or user content) and `consequentialHint` (the action is hard to undo, so ask the user first). Microsoft points out that annotations are only advisory, so risky actions still need server-side checks ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-edge/web-ai/webmcp)).
- **Consent.** There is no standard confirmation dialog yet. How a tool asks the user for permission is an open issue ([explainer](https://github.com/webmachinelearning/webmcp)).
- **Extensions.** Chrome warns that extensions with host permissions can query and run a page's tools ([Chrome tool security](https://developer.chrome.com/docs/ai/webmcp/secure-tools)).

Chrome suggests about 500 characters per tool description and 1,500 per tool output ([Chrome tool security](https://developer.chrome.com/docs/ai/webmcp/secure-tools)). Other open problems: discovery (an agent only finds tools after it opens the page), forms that navigate away, streaming and multimodal outputs, schema validation, and service-worker tools for sites that are not open ([explainer](https://github.com/webmachinelearning/webmcp)).

## WebMCP compared with an MCP server and llms.txt

Chrome's comparison calls MCP a call center and WebMCP an in-store expert. It also says: "Instead of your application being a guest within an agent, the agent is a guest on your platform." ([Chrome: WebMCP versus MCP](https://developer.chrome.com/docs/ai/webmcp/compare-mcp)).

| | MCP server | WebMCP | llms.txt |
|---|---|---|---|
| Where it runs | Your server | The open tab | A static file |
| Who can use it | Any MCP client, any time | An agent in the user's browser, while the page is open | Any crawler or agent that fetches it |
| Login | Its own credentials | The user's session | None |
| What it offers | Tools, resources, prompts | Tools only | A Markdown map of the site |
| Cost for a static site | Needs hosting | None | None |

The spec says a WebMCP page can be thought of as an MCP server whose tools run in client-side script instead of on the backend ([spec](https://webmachinelearning.github.io/webmcp/)). Chrome describes it as inspired by MCP rather than an implementation of Anthropic's protocol: it has tools only, no resources ([Chrome](https://developer.chrome.com/docs/ai/webmcp/compare-mcp)). [llms.txt](https://llmstxt.org/) is a different thing again: a Markdown file at the site root that tells an LLM what the site contains. The three complement each other. And as [Microsoft's Web IQ](/posts/2026/12/microsoft-web-iq-grounding/) shows, most agents still meet the web through a search and extraction layer, not a live tab.

## Adding WebMCP to this blog without a server

This blog is static Astro output with no backend, but it already has a client-side search engine. [Pagefind](https://pagefind.app/docs/api/) indexes the built HTML, and the `/search/` page calls its JavaScript API with filters for topic, company, show, section, year and tag, plus sorting by date. I described that setup in [the Pagefind TIL](/til/2026/12/pagefind-search-astro/). Each post and podcast page marks its content with `data-pagefind-body` and carries title, date and section metadata. That is enough for read-only tools that run entirely in the browser.

### The tools

| Tool | What it does | Data source |
|---|---|---|
| `search_site` | Full-text search with the same filters as `/search/` (`q`, `topic`, `company`, `show`, `section`, `year`, `tag`, `sort`, `limit`) | Pagefind JS API |
| `get_current_article` | Title, date, tags and body text of the open page, in 1,500-character chunks | The page DOM |
| `get_page_content` | The same for any page on this site, including podcast summaries | `fetch()` of the same-origin page |
| `list_posts` | Posts and TILs with date, description, tags and series, filterable by tag and year | `/agent/index.json` |
| `list_tags` | Blog and TIL tags with counts | `/agent/index.json` |
| `list_podcast_topics` | Podcast shows and the shared topic vocabulary | `/agent/index.json` |
| `open_page` | Navigate the tab to a page on this site | `location.assign()` |

All are read-only, with `readOnlyHint: true`. Podcast summaries describe other people's episodes, so tools that return them can also set `untrustedContentHint`. There are no forms and no write actions, so there is nothing to confirm.

### Sketch 1: the build-time index

An Astro endpoint writes one JSON file during the build:

```ts
// src/pages/agent/index.json.ts
import { getCollection } from "astro:content";
import { podcastShows } from "../../podcast-shows.mjs";
import taxonomy from "../../data/podcast-taxonomy.json";

export async function GET() {
  const base = import.meta.env.BASE_URL;
  const entry = (kind, dir) => (e) => ({
    kind, title: e.data.title, description: e.data.description,
    url: `${base}${dir}/${e.slug}/`,
    date: e.data.pubDate.toISOString().slice(0, 10),
    tags: e.data.tags ?? [], series: e.data.series,
  });
  const live = (e) => !e.data.draft;
  const items = [
    ...(await getCollection("blog")).filter(live).map(entry("post", "posts")),
    ...(await getCollection("til")).filter(live).map(entry("til", "til")),
  ].sort((a, b) => b.date.localeCompare(a.date));
  return new Response(JSON.stringify({
    items,
    shows: podcastShows.map(({ slug, name }) => ({ name, url: `${base}podcasts/${slug}/` })),
    topics: Object.keys(taxonomy.topics),
  }), { headers: { "Content-Type": "application/json" } });
}
```

It does not list the thousands of podcast summaries, which would make the file large. Agents reach those through `search_site`.

### Sketch 2: the tool script

A small component goes into the `<head>` of both layouts (`BaseLayout.astro` and `WideLayout.astro`). In the `<head>` it registers early, which matters because Chrome is still deciding how long agents wait for tools on a new page ([Chrome API updates](https://developer.chrome.com/docs/ai/webmcp/updates)).

```astro
---
// src/components/AgentTools.astro  (SKETCH: check names against the current spec)
const base = import.meta.env.BASE_URL;
---
<script is:inline define:vars={{ base }}>
(() => {
  const mc = document.modelContext;   // older builds used navigator.modelContext
  if (!mc) return;                    // normal visitors: no effect
  let pf;
  const pagefind = async () => (pf ??= await import(base + "pagefind/pagefind.js"));
  const plain = (html) => new DOMParser().parseFromString(html, "text/html").body.textContent;
  const list = (d) => ({ type: "array", items: { type: "string" }, description: d });
  const ro = { readOnlyHint: true };

  mc.registerTool({
    name: "search_site",
    description: "Search this blog's posts, TILs and podcast summaries. Returns title, URL, date and a short excerpt.",
    inputSchema: { type: "object", properties: {
      q: { type: "string" }, topic: list("all must match"), company: list("all must match"),
      tag: list("all must match"), show: list("any"), section: list("any"), year: list("any"),
      sort: { type: "string", enum: ["relevance", "date"] },
      limit: { type: "integer", minimum: 1, maximum: 10 } } },
    annotations: ro,
    async execute(a) {
      const f = {};
      for (const [k, g, m] of [["topic","Topic","all"],["company","Company","all"],["tag","Tag","all"],
                               ["show","Show","any"],["section","Section","any"],["year","Year","any"]])
        if (a[k]?.length) f[g] = { [m]: a[k] };
      const api = await pagefind();
      const res = await api.search(a.q || null,
        { filters: f, ...(a.sort === "date" || !a.q ? { sort: { date: "desc" } } : {}) });
      const top = await Promise.all(res.results.slice(0, a.limit ?? 5).map((r) => r.data()));
      return { total: res.results.length, results: top.map((d) => ({
        title: d.meta.title, url: d.url, date: d.meta.date, section: d.meta.section,
        show: d.meta.show, excerpt: plain(d.excerpt) })) };
    },
  }).catch(console.warn);

  mc.registerTool({
    name: "get_current_article",
    description: "Title, date, tags and text of the page open in this tab, in chunks of up to 1,500 characters.",
    inputSchema: { type: "object", properties: { offset: { type: "integer", minimum: 0 } } },
    annotations: ro,
    async execute({ offset = 0 }) {
      const art = document.querySelector("[data-pagefind-body]");
      if (!art) return { error: "This page has no article." };
      const text = (art.querySelector(".post-content") ?? art).innerText;
      return { title: art.querySelector("h1")?.textContent.trim(), url: location.pathname,
        date: art.querySelector("time")?.getAttribute("datetime")?.slice(0, 10),
        tags: [...art.querySelectorAll(".post-tags a, .tags a")].map((x) => x.textContent.trim()),
        text: text.slice(offset, offset + 1500),
        nextOffset: offset + 1500 < text.length ? offset + 1500 : null };
    },
  }).catch(console.warn);

  // get_page_content: fetch(url) + DOMParser, same logic. list_posts, list_tags and
  // list_podcast_topics: fetch(base + "agent/index.json") once and filter.
  // open_page: accept only same-origin paths, return first, then
  // setTimeout(() => location.assign(path)), because the tab's tools vanish on unload.
})();
</script>
```

To enable it on the live site, Chrome and Edge each need an origin-trial token for `divyavanmahajan.github.io`, added as a `<meta http-equiv="origin-trial">` tag. Origin-trial tokens are public by design, so that is not a secret. For local testing the browser flag is enough. If I wanted MCP clients outside the browser to reach the same tools, I could load `@mcp-b/global`. It is optional, and I would only load it when the native API is missing.

The declarative API would also fit the sidebar search box, since it is a plain GET form. I would leave it out at first, so every tool lives in one script.

### What it costs and where it stops

- **Progressive enhancement.** Without `document.modelContext` the script returns on its first line. Normal readers see no change.
- **Cost.** No server, no API keys: one build-time JSON file plus the existing Pagefind index.
- **Reach.** It only helps an agent in the reader's browser. Crawlers and assistants that fetch pages server-side never run the script. For them, add an `llms.txt` at the root (this site has none yet) that links to `/agent/index.json`.
- **API churn.** Keep the script small enough to rewrite in an hour when names change again.

## What I take from it

WebMCP fits sites that already have useful logic in the browser: search, filters, a cart. A static blog is the easy case, because Pagefind already provides an API and every tool is read-only. Consent and discovery for sites with write actions are still open. I would build the read-only tools now, behind the flag, and add `llms.txt` at the same time for agents that never open a tab.

## References

- [WebMCP, Draft Community Group Report](https://webmachinelearning.github.io/webmcp/), W3C Web Machine Learning Community Group, 4 December 2026.
- [WebMCP explainer](https://github.com/webmachinelearning/webmcp), webmachinelearning on GitHub, first published 13 August 2025.
- [WebMCP](https://developer.chrome.com/docs/ai/webmcp), Chrome for Developers, published 18 May 2026, updated 7 October 2026.
- [WebMCP API updates](https://developer.chrome.com/docs/ai/webmcp/updates), Chrome for Developers, 26 November 2026.
- [Declarative API](https://developer.chrome.com/docs/ai/webmcp/declarative-api), Chrome for Developers, updated 25 September 2026.
- [WebMCP versus MCP](https://developer.chrome.com/docs/ai/webmcp/compare-mcp), Chrome for Developers, updated 27 October 2026.
- [WebMCP tool security](https://developer.chrome.com/docs/ai/webmcp/secure-tools), Chrome for Developers, updated 1 September 2026.
- [WebMCP feature entry](https://chromestatus.com/feature/5117755740913664), Chrome Platform Status, updated 25 November 2026.
- [Expose site actions to AI agents with WebMCP](https://learn.microsoft.com/en-us/microsoft-edge/web-ai/webmcp), Microsoft Learn, 2 December 2026.
- [Choose a runtime](https://docs.mcp-b.ai/how-to/choose-runtime), MCP-B documentation; [@mcp-b/global](https://www.npmjs.com/package/@mcp-b/global), npm.
- [The /llms.txt file](https://llmstxt.org/), llmstxt.org.
- [Pagefind JavaScript API](https://pagefind.app/docs/api/), Pagefind documentation.
