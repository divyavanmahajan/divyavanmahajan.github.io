// Search filters (Pagefind): one shared "Topic" and "Company" vocabulary for blog
// posts, TILs and podcast pages.
//
// Podcast pages already carry controlled topics/companies from
// src/data/podcast-taxonomy.json. Blog/TIL tags are free-form, so they are mapped
// onto that vocabulary here. Tags without a mapping become a "Tag" filter value
// (lower-cased), so nothing is lost.
import taxonomy from "./data/podcast-taxonomy.json";

const TOPICS = new Set(Object.keys(taxonomy.topics));
const COMPANIES = new Set(Object.keys(taxonomy.companies));

// lower-cased blog/TIL tag -> controlled topic(s)
const TAG_TO_TOPIC = {
    "ai-agents": ["agents"], "ai-agent": ["agents"], agents: ["agents"], subagents: ["agents"],
    "agent-platforms": ["agents"], "agentic-commerce": ["agents"], "agent-governance": ["agents", "enterprise-adoption"],
    mcp: ["agents", "context-engineering"], copilots: ["agents"], "human-in-the-loop": ["agents"],
    "ai-coding": ["ai-coding"], "coding-assistants": ["ai-coding"], "claude-code": ["ai-coding"], cursor: ["ai-coding"],
    antigravity: ["ai-coding"], "harness-engineering": ["ai-coding", "agents"], "spec-engineering": ["ai-coding"],
    "context-engineering": ["context-engineering"], "enterprise-context": ["context-engineering", "enterprise-adoption"],
    "knowledge graph": ["context-engineering"],
    "ai-strategy": ["enterprise-adoption"], governance: ["enterprise-adoption"], enterprise: ["enterprise-adoption"],
    transformation: ["enterprise-adoption"], "enterprise-architecture": ["enterprise-adoption"],
    "reference-architecture": ["enterprise-adoption"], automation: ["enterprise-adoption"], "automation-debt": ["enterprise-adoption"],
    "platform-strategy": ["ai-economics"], "aggregation-theory": ["ai-economics"], integration: ["ai-economics"],
    modularization: ["ai-economics"], strategy: ["ai-economics"],
    productivity: ["jobs-and-work"], career: ["jobs-and-work"], leadership: ["jobs-and-work"], learning: ["jobs-and-work"],
    llm: ["models-and-benchmarks"], llms: ["models-and-benchmarks"], evals: ["models-and-benchmarks"],
    evaluation: ["models-and-benchmarks"], "vending-bench": ["models-and-benchmarks"], "long-horizon": ["models-and-benchmarks"],
    genai: ["generative-media"], "generative-ai": ["generative-media"], creativity: ["generative-media"], homogenization: ["generative-media"],
    "ai-infrastructure": ["infrastructure-and-chips"], gpu: ["infrastructure-and-chips"], inference: ["infrastructure-and-chips"],
    "data-centers": ["infrastructure-and-chips"],
    "software-development": ["software-engineering"], "software-engineering": ["software-engineering"], devtools: ["software-engineering"],
    "developer-tools": ["software-engineering"], "technical-debt": ["software-engineering"], modernization: ["software-engineering"],
    migration: ["software-engineering"], frameworks: ["software-engineering"], architecture: ["software-engineering"],
    "data-architecture": ["mlops-and-data"], "data-analytics": ["mlops-and-data"], "data-science": ["mlops-and-data"],
    observability: ["mlops-and-data"], neo4j: ["mlops-and-data"],
    security: ["ai-safety"], trust: ["ai-safety"], risk: ["ai-safety"],
    ocr: ["nlp-and-speech"], translation: ["nlp-and-speech"],
    culture: ["society-and-culture"], history: ["society-and-culture"],
};
// lower-cased blog/TIL tag -> controlled company
const TAG_TO_COMPANY = {
    microsoft: "microsoft", copilot: "microsoft", "dynamics-365": "microsoft", dataverse: "microsoft",
    aws: "amazon", amazon: "amazon", google: "google", gemini: "google", antigravity: "google",
    claude: "anthropic", "claude-code": "anthropic", anthropic: "anthropic", openai: "openai",
    nvidia: "nvidia", meta: "meta", apple: "apple", salesforce: "salesforce",
};

/** Map free-form blog/TIL tags to { topics, companies, tags } search filter values. */
export function searchFiltersForTags(rawTags = []) {
    const topics = new Set(), companies = new Set(), tags = new Set();
    for (const raw of rawTags) {
        const t = String(raw).trim().toLowerCase();
        if (!t) continue;
        let hit = false;
        if (TOPICS.has(t)) { topics.add(t); hit = true; }
        if (COMPANIES.has(t)) { companies.add(t); hit = true; }
        for (const x of TAG_TO_TOPIC[t] ?? []) { topics.add(x); hit = true; }
        if (TAG_TO_COMPANY[t]) { companies.add(TAG_TO_COMPANY[t]); hit = true; }
        if (!hit) tags.add(t);
    }
    return { topics: [...topics], companies: [...companies], tags: [...tags] };
}

/** Split controlled podcast tags into topics and companies (drops anything else). */
export function splitControlled(list = []) {
    return {
        topics: list.filter((t) => TOPICS.has(t)),
        companies: list.filter((t) => COMPANIES.has(t)),
    };
}
