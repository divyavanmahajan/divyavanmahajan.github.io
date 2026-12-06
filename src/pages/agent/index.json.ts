// Machine-readable site index for AI agents (WebMCP tools in
// src/components/AgentTools.astro, and llms.txt). Built once at build time;
// no bodies, no podcast episode list (agents reach those through Pagefind).
import { getCollection } from "astro:content";
import { topicShows, topicSlugs, companySlugs } from "../../podcast-topics.mjs";
import { getTopicEpisodes, countTags } from "../../lib/podcast-topic-episodes";

export const prerender = true;

export async function GET({ site }: { site?: URL }) {
    const base = import.meta.env.BASE_URL;
    const day = (d: Date) => d.toISOString().slice(0, 10);
    const live = (e: { data: { draft?: boolean } }) => !e.data.draft;

    const posts = (await getCollection("blog")).filter(live).map((e) => ({
        kind: "post",
        title: e.data.title,
        url: `${base}posts/${e.slug}/`,
        date: day(e.data.pubDate),
        description: e.data.description,
        tags: e.data.tags ?? [],
        categories: e.data.categories ?? [],
        ...(e.data.series ? { series: e.data.series } : {}),
    }));
    const tils = (await getCollection("til")).filter(live).map((e) => ({
        kind: "til",
        title: e.data.title,
        url: `${base}til/${e.slug}/`,
        date: day(e.data.pubDate),
        description: e.data.description,
        tags: e.data.tags ?? [],
    }));
    const items = [...posts, ...tils].sort((a, b) => b.date.localeCompare(a.date));

    // Tag counts. Blog tag pages are lower-cased (/tags/<tag>/); TIL tags live under /til/tags/<tag>/.
    const tagMap = new Map<string, { tag: string; posts: number; tils: number }>();
    for (const it of items) for (const raw of it.tags) {
        const tag = raw.toLowerCase();
        const t = tagMap.get(tag) ?? { tag, posts: 0, tils: 0 };
        it.kind === "post" ? t.posts++ : t.tils++;
        tagMap.set(tag, t);
    }
    const tags = [...tagMap.values()]
        .map((t) => ({
            ...t,
            count: t.posts + t.tils,
            ...(t.posts ? { postsUrl: `${base}tags/${t.tag}/` } : {}),
            ...(t.tils ? { tilsUrl: `${base}til/tags/${t.tag}/` } : {}),
        }))
        .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));

    // Podcast shows and the shared topic/company vocabulary, with episode counts.
    const episodes = await getTopicEpisodes();
    const count = countTags(episodes);
    const perShow: Record<string, number> = {};
    for (const e of episodes) perShow[e.show] = (perShow[e.show] || 0) + 1;
    const shows = topicShows
        .filter((s) => perShow[s.slug])
        .map((s) => ({ slug: s.slug, name: s.name, description: s.description, url: `${base}podcasts/${s.slug}/`, episodes: perShow[s.slug] }));
    const vocab = (slugs: string[]) =>
        slugs.filter((k) => count[k]).sort((a, b) => count[b] - count[a]).map((k) => ({
            slug: k, episodes: count[k], url: `${base}podcasts/topics/${k}/`,
        }));

    const body = {
        site: new URL(base, site ?? "https://divyavanmahajan.github.io").href,
        description: "Divya van Mahajan's blog: posts and TILs on AI, agents, enterprise architecture and tools, plus summaries of AI podcasts.",
        generated: new Date().toISOString(),
        search: {
            page: `${base}search/`,
            pagefind: `${base}pagefind/pagefind.js`,
            filters: ["Topic", "Company", "Tag", "Show", "Section", "Year"],
            note: "Topic and Company filter values are the slugs listed under podcasts.topics / podcasts.companies.",
        },
        items,
        tags,
        podcasts: {
            shows,
            topics: vocab(topicSlugs),
            companies: vocab(companySlugs),
        },
    };
    return new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } });
}
