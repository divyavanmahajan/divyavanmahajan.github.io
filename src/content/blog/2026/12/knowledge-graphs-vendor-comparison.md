---
title: "Knowledge Graphs for Agents: The Vendor Comparison"
description: "Eight products for ontologies and document graphs, compared in plain English: NVIDIA Auto-Ontology, Databricks Labs OntoBricks, Databricks Unity Ontology, Microsoft Fabric IQ, AWS Context, SAP Knowledge Graph, Microsoft GraphRAG and GraphRAG Zero in Foundry IQ. What each does, its status and price, and how well it works with Databricks."
pubDate: 2026-12-18
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["enterprise-context", "context-engineering", "ai-agents", "data-architecture", "knowledge-management", "mcp"]
series: "knowledge_graphs-003"
draft: false
linkedin: false
---

In [Knowledge graphs for agents](/posts/2026/12/knowledge-graphs-for-agents/) I separated three kinds of graph: a relational graph that a model predicts over, a semantic graph (an ontology) that gives agents meaning, and a text-derived graph built from documents. This post compares the products for the second and third kinds. The first kind has [its own post](/posts/2026/12/kumo-relational-foundation-model/).

Eight releases show the split:

- **NVIDIA Auto-Ontology**: an open-source library that drafts an ontology from your database for experts to review, then helps agents write correct SQL.
- **Databricks Labs OntoBricks**: an app for designing a formal ontology on Unity Catalog tables and exposing it to agents.
- **Databricks Unity Ontology** (until this week Genie Ontology): the product ontology inside Unity Catalog, mostly learned from how people use the data and governed by stewards.
- **Microsoft Fabric IQ**: an ontology that binds business concepts, rules and Power BI measures to data in OneLake.
- **AWS Context**: a managed context graph over AWS data catalogs and documents, free to build for AWS data sources.
- **SAP Knowledge Graph**: SAP's prebuilt map of the entities, processes, APIs and data fields in its own applications, used by its Joule agents.
- **Microsoft GraphRAG**: a research library in which a language model builds a graph from documents.
- **Microsoft Foundry IQ knowledge graphs**: the managed successor on Azure, with GraphRAG Zero for themes and an ontology-guided entity graph.

All benchmark and customer figures below are the vendors' own.

*This is part of a three-part series: [Knowledge graphs for agents: three kinds of graph](/posts/2026/12/knowledge-graphs-for-agents/), [KumoRFM-2 and NVIDIA Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/) and [the vendor comparison](/posts/2026/12/knowledge-graphs-vendor-comparison/).*

## The eight tools

Unity Ontology, AWS Context and SAP Knowledge Graph are mainly the second kind, but each touches the third kind in its own way, as noted below.

### NVIDIA Auto-Ontology

**What it is.** [Auto-Ontology](https://github.com/NVIDIA/auto-ontology) is an Apache 2.0 library. Version 1.4.0 came out on 9 December 2026, and NVIDIA's [launch post](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/) followed on 16 December. It drafts an ontology from schemas, keys, metadata and query history; experts review it; agents use it to answer data questions with SQL. The README is honest: "auto" covers only the first draft.

**How it works.** Ingestion reads tables, columns, keys, views and query history. A language model proposes foreign keys, column descriptions and business terms. Inferred joins are kept only if the data confirms them. Reviewed SQL "attributes" (metrics such as margin) are attached to terms. People test the draft with real questions and certify it. To answer, the agent retrieves terms and join paths, runs SQL checked against the catalog, and returns the answer with the SQL and its steps.

**Inputs and outputs.** Inputs are source databases (13 engines, including Databricks, Snowflake, Fabric, BigQuery and Oracle) and an LLM. It defaults to NVIDIA Nemotron models, but any OpenAI-compatible endpoint works. The ontology lives in Postgres with pgvector. It imports and exports [Apache Ossie](https://ossie.apache.org/) YAML, not OWL or RDF. Agents reach it through a read-only MCP server, a REST API or a CLI. A separate toolkit measures accuracy with and without the ontology on your own questions. NVIDIA reports first place on BEAVER and second on BIRD-Interact (as of 10 December); the README badges oddly claim first on both.

*What only it does:* it drafts an ontology for many database engines, tests whether that ontology improves an agent's accuracy, and can call [Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/) for predictions.

### Databricks Labs OntoBricks

**What it is.** [OntoBricks](https://github.com/databrickslabs/ontobricks) is a Databricks App (version 0.9.5, 12 December 2026) that turns Unity Catalog tables into a knowledge graph you can explore and query. It is a Databricks Labs project: exploration only, no support SLA, under the source-available Databricks License (use only with Databricks services).

**How it works.** Import metadata from Unity Catalog, generate an OWL ontology with an LLM wizard (or draw it, or import FIBO or HL7 FHIR), auto-map classes to tables as W3C R2RML mappings, then build the graph on a SQL warehouse. It reasons over the graph (OWL 2 RL, SWRL, SHACL checks) and answers GraphQL or read-only SPARQL, translated to Spark SQL. Each domain goes through draft, review and publish.

**Inputs and outputs.** Inputs are Unity Catalog tables, views and metric views, plus a model behind AI Gateway or Model Serving. Each domain picks a graph store: Lakebase Postgres (the default), Delta triple tables in Unity Catalog, or Neo4j. Agents use a separate MCP app.

*What only it does:* it is a formal, standards-based ontology (OWL, R2RML, SHACL) with reasoning, and it lives entirely inside Databricks.

### Databricks Unity Ontology

**What it is.** Databricks' product ontology, built into Unity Catalog. It became generally available as Genie Ontology on [11 November 2026](https://www.databricks.com/blog/announcing-ga-genie-ontology), and Databricks [renamed it](https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai) Unity Ontology on 16 December.

**How it works.** The [docs](https://docs.databricks.com/aws/en/unity-ontology/) split it in two. *Modeled knowledge* is what you define and certify: metric views, domains, pages (a governed definition with a named owner), certified assets and curated Genie agents. *Learned knowledge* is a set of "snippets" built automatically from metric views, dashboards, SQL query history and, in beta, Power BI semantic models. Each snippet gets an authority score from its source, use and freshness, and modeled knowledge wins a conflict. Snippets inherit the permissions of their source asset, except those from external BI tools, which every user in the account can see. Ontology Manager (GA since 16 December) is the stewards' console and review queue.

**Delivery, price and formats.** Genie One and Genie Code use it automatically. Other agents use [MCP tools](https://docs.databricks.com/aws/en/agents/mcp-tools/unity-ontology) on the Genie One MCP server: `ontology_search`, `ontology_get_asset_info`, `ontology_list_domains`, `ontology_create_page` (a draft for a steward to publish) and `ontology_submit_feedback`. Curating snippets is free for now; Databricks may change that at any time. The launch blog lists import and export for RDF, OWL, OKF and Ossie, with a "coming soon" label; I found no docs page for it yet. The open-source version is a [prototype on a branch](https://github.com/unitycatalog/unitycatalog/tree/ontology) of Unity Catalog OSS, planned for Unity Catalog 1.0.

**Which graph.** The second kind, built mostly from usage. It touches the third kind through Unity Search (formerly Genie Search), whose indexed documents feed the authority ranking, but it builds no entity graph from text. The docs describe no OWL reasoning or SHACL checks; for those you still need OntoBricks.

*What only it does:* it learns most of its content from how people already use the platform, and any MCP agent can write corrections back as drafts for a steward, all under Unity Catalog permissions.

### Microsoft Fabric IQ

**What it is.** Fabric IQ is the business-data part of Microsoft IQ. Microsoft's [overview](https://learn.microsoft.com/en-us/fabric/iq/overview) says: "Fabric IQ provides context on the state of your business." Its core items are the **ontology** and the **Power BI semantic model**, over data in OneLake. Watch the status. Microsoft announced Fabric IQ as generally available at [Build in June 2026](https://azure.microsoft.com/en-us/blog/microsoft-build-2026-building-agentic-apps-with-microsoft-fabric-and-microsoft-databases/), but the [ontology item](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview) itself is still in preview. The [Fabric roadmap](https://roadmap.fabric.microsoft.com/?product=iq) plans its general availability for the first quarter of 2027.

**How it works.** An ontology defines entity types, properties, relationships, natural-language rules and metrics. You build it by hand, approve what the built-in ontology agent proposes, or generate it from a Power BI semantic model, whose DAX measures become metrics that the model still owns. Bindings connect each entity to lakehouses, warehouses, eventhouses, mirrored databases or semantic models. The ontology copies no data. A Fabric data agent reads it as context, writes SQL, KQL or DAX, and runs that query at the source under the user's permissions ([docs](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-ontology-sources)). For multi-hop or shortest-path questions, you can materialise the data into [Graph in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/graph/overview), a scale-out property graph over OneLake that you query in the ISO standard GQL. Graph has been generally available since Build.

**Delivery, price and formats.** Agents reach the ontology through Fabric data and operations agents, Foundry, Copilot Studio and an [MCP endpoint](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-use-ontology-mcp-server). All of these ontology integrations are in preview, and the MCP endpoint does not yet accept service principals. There is no separate SKU: usage comes out of Fabric capacity units, and some ontology meters are listed as not billable yet ([capacity usage](https://learn.microsoft.com/en-us/fabric/iq/ontology/resources-capacity-usage)). Graph compute pauses after about 20 minutes idle. You can [import and export](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-import-export) a subset of RDF and OWL in Turtle or RDF/XML. Microsoft says itself that this is not lossless; OWL restrictions, for example, are dropped. OKF and Ossie are not supported, although Microsoft has said it backs Ossie.

*What only it does:* it builds an ontology straight from existing Power BI semantic models, so agents in Copilot and Fabric reuse the measures that analysts already maintain.

### AWS Context

**What it is.** A managed AWS service that builds a context graph of, in AWS's words, "what your terms mean, how your numbers are calculated, and which rules apply" ([What's New](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/)). AWS [introduced it](https://aws.amazon.com/blogs/machine-learning/context-intelligence-for-your-data-and-ai-agents-at-scale/) at AWS Summit New York on 17 June 2026 and made it generally available on 1 December at re:Invent, in US East (N. Virginia), US West (Oregon) and Europe (Ireland).

**How it works.** It reads metadata and business glossaries through the Glue Data Catalog (S3, Redshift, Athena, Aurora, DynamoDB and others), and documents from SharePoint, Google Drive, Confluence, Salesforce and more, with their access lists ([features](https://aws.amazon.com/data/context/features/)). It builds the graph itself, finding joins and learning from query logs, and stores it in Amazon Neptune. Stewards add data dictionaries and example queries, and approve changes through curation policies, tests and change sets. Ontologies are in preview: a generated first draft, prebuilt ontologies, or OWL/RDF imported from the open-source [Context Ontology Accelerator](https://github.com/aws/context-ontology-accelerator) (Apache 2.0). Ossie files feed a metrics store.

**Delivery and price.** Agents use MCP tools (search, traverse, retrieve, query data, give feedback) from Bedrock AgentCore, AWS Quick, Claude Code, Kiro and others, with each user's identity passed through. Building and storing graphs from supported AWS data services is free. Retrieval, curation and search cost $0.04 per agent-unit after 3,750 free units in the first 30 days. Graphs built from documents use agent-units to build and cost $5 per GB-month to store ([pricing](https://aws.amazon.com/data/context/pricing/)). AWS's [launch story](https://www.aboutamazon.com/news/aws/aws-context-launches-free-context-graph-creation) quotes BBVA going from 54% to 89% accuracy (a customer claim).

**Which graph.** The second kind, but it maps documents into the same graph, so it reaches further into the third kind than the others.

*What only it does:* one managed graph that covers catalog metadata and documents. Building it from AWS data is free, and changes to the context can be tested before agents see them.

### SAP Knowledge Graph

**What it is.** SAP's semantic graph of its own applications: business entities, processes, APIs, data models and how they relate, filled in by SAP. SAP [announced it at TechEd 2024](https://news.sap.com/2025/02/joule-sap-uniquely-delivers-ai-agents/), and the RDF/SPARQL knowledge graph engine in SAP HANA Cloud became [generally available in Q1 2025](https://news.sap.com/2025/04/sap-business-ai-release-highlights-q1-2025/). At Sapphire on 12 May 2026, SAP placed it [at the core](https://news.sap.com/2026/05/sap-sapphire-sap-unveils-autonomous-enterprise/) of the new SAP Business AI Platform (BTP, Business Data Cloud and Business AI). SAP says agents can choose from more than 7 million data fields.

**How it works.** SAP's [architecture guide](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture/foundation-layer) says it links API metadata, business semantics, data-product metadata and customer extensions. Ask "show me overdue orders", and it finds the right API and filters. Joule agents use it with Business Data Cloud data products. According to SAP's [FAQ](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture/frequently-asked-questions), the graph does not enforce permissions; the data product or API checks them when the agent asks for data.

**Status and price.** Today it mainly holds SAP reference knowledge. At [TechEd in October 2026](https://www.sap.com/topics/events/teched/innovation-news-guide-2026), SAP said customer-specific content (data products in Business Data Cloud, extensions) would be generally available in Q1 2027. A separate BDC Ontology Manager, for domain ontologies over SAP and non-SAP data products, was planned to enter beta in November 2026. External agents are meant to delegate to SAP's agents over A2A "rather than unrestricted direct access to the SAP Knowledge Graph" (FAQ). I found no separate price: design-time use in Joule Studio is free within fair use, and runtime is billed through SAP's consumption model and AI Units ([SAP Learning](https://learning.sap.com/courses/introducing-joule/understanding-the-commercial-model_a778010e-ba84-4378-ab3f-6c4b31d360eb)).

**Which graph.** The second kind. Documents go through a separate, separately billed Document Grounding service, and a "context graph" of agent decision traces is so far only part of SAP's target architecture.

*What only it does:* it arrives already knowing what SAP's own tables, fields and APIs mean, so nobody has to model S/4HANA by hand.

### Microsoft GraphRAG

**What it is.** [GraphRAG](https://github.com/microsoft/graphrag) is a Microsoft Research method and MIT-licensed Python library, described in a [2024 paper](https://arxiv.org/abs/2404.16130). The latest release is 3.3.0 (8 October 2026), but read the README first: "This project is largely in maintenance mode, and won't be accepting new PRs or implementing new features." It also calls the code a demonstration, not a supported Microsoft offering.

**How it works.** A language model reads the documents in chunks and extracts entities and relationships, each with a description. It groups entities into a hierarchy of communities with the Leiden algorithm and writes a report for each. *Local* search starts from the entities in your question and pulls in neighbours and source text. *Global* search maps the question over all community reports and combines the answers, which is how it handles "what are the main themes?", a weak spot of vector search. *DRIFT* search starts local and uses community context for follow-up questions.

**Cost.** Indexing is the expensive part: the README says to start small, and graph extraction is about 75% of indexing cost. A cheaper "fast" mode uses classic NLP instead. Microsoft Research then built [LazyGraphRAG](https://www.microsoft.com/en-us/research/blog/lazygraphrag-setting-a-new-standard-for-quality-and-cost/), which postpones all language-model work until a question arrives. In Microsoft's tests, indexing cost fell to 0.1% of full GraphRAG's, and answers to global questions were of comparable quality at more than 700 times lower query cost. LazyGraphRAG is not in the open-source library.

**Where it lives now.** Microsoft carried the ideas into a product, Foundry IQ, covered next.

*What only it does:* it answers questions about a whole document collection, not only about the passages that match the query.

### Microsoft Foundry IQ knowledge graphs and GraphRAG Zero

**What it is.** Foundry IQ, labelled "Foundry IQ (Azure AI Search)" in Microsoft's docs, is the document part of Microsoft IQ, next to Fabric IQ for business data. At Ignite (17 November 2026) Microsoft added [knowledge graphs](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683) in public preview. There are two kinds, for two kinds of question ([overview](https://learn.microsoft.com/en-us/azure/search/knowledge-graph-features-overview)):

- A **topic graph** groups related content into communities and arranges them in a hierarchy. It needs no ontology. It is for broad questions such as "what topics do the customer feedback documents cover?", and it works by sampling evidence across topics on top of your existing vector search ([how-to](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-topic-graph)).
- An **entity graph** extracts people, organisations, products and their relationships from documents in Blob Storage. You must supply an ontology, written as a small JSON-LD document with OWL classes and properties, and the service extracts only those types. You query it through a knowledge base in natural language, or directly in GQL, with source citations ([how-to](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-entity-graph)).

**GraphRAG Zero.** Microsoft Research [describes](https://www.microsoft.com/en-us/research/story/the-evolution-of-graphrag-advancing-systems-and-evaluation-together/) GraphRAG Zero as the latest, lightweight version of GraphRAG and says it "is now available as an option within Foundry IQ (Azure AI Search)". The big change: it "eliminates LLM calls at index time". It builds its graph from the geometry of text embeddings instead of from language-model extraction, and it can also retrieve without any language-model call at query time, so retrieval takes under a second. The path there was gradual: the original GraphRAG used a model for everything, LazyGraphRAG moved the model work to question time, and GraphRAG Zero takes it out of indexing altogether. In Microsoft's own test on podcast transcripts and news articles, coverage of the points a good answer to a global question should contain rose from 53.4% with plain vector search to 57.4% with GraphRAG Zero, using the same embedding model and answer model. That is a modest gain, but it comes almost free. The Learn pages don't use the name, but the description matches the topic graph. GitHub's Repo Mind Light also ships with it.

**Cost and status.** Both graph types are in public preview. During the preview there is no extra charge for the entity graph itself, but you pay for the model tokens used to extract it, so Microsoft advises estimating cost from corpus size and the number of entities extracted. The entity graph reads Blob Storage only for now: no ADLS Gen2, and no permission or sensitivity-label ingestion. Microsoft also announced SharePoint grounding with each user's permissions enforced, and a small model, Microsoft Retriever 1, that plans searches without a frontier model (both preview).

*What only it does:* it gives you GraphRAG-style answers over documents as a managed service, with no graph database to build, and it lets your ontology decide which entities the text graph contains. That ontology link is what joins the third kind of graph to the second.

## Databricks support

I checked the docs and, where possible, the code. "Native" means it runs inside Databricks. "Connector" means it reads Databricks data from outside through the SQL connector or SDK.

| Capability | Auto-Ontology | OntoBricks | Fabric IQ | GraphRAG |
| --- | --- | --- | --- | --- |
| Support level | Connector (1 of 13 engines) | Native (Databricks only) | Indirect, through OneLake (Azure Databricks only) | None official; a Python library you run yourself |
| Unity Catalog | Reads one catalog per connection, incl. keys ([connections](https://github.com/NVIDIA/auto-ontology/blob/main/docs/connections.md)) | Imports metadata; maps tables, views, metric views; writes triple tables | Mirrored catalog is GA; publishing from Databricks is in preview ([options](https://learn.microsoft.com/en-us/azure/databricks/partners/bi/fabric)). Views and metric views are not mirrored | No |
| SQL warehouse | Yes (`databricks-sql-connector`) | Yes | No | No |
| Delta tables | Read | Read; optional Delta triple store ([backend](https://github.com/databrickslabs/ontobricks/blob/master/docs/backend.md)) | Read through OneLake shortcuts; tables with row filters or column masks are not supported ([limitations](https://learn.microsoft.com/en-us/fabric/mirroring/azure-databricks-limitations)) | No; writes parquet files |
| Databricks Apps | No (Docker Compose or Kubernetes, see [deployment](https://github.com/NVIDIA/auto-ontology/blob/main/DEPLOYMENT.md)) | Yes, app plus MCP app ([deployment](https://github.com/databrickslabs/ontobricks/blob/master/docs/deployment.md)) | No | No |
| Marketplace / Partner Connect | Not found | Not yet ([issue #256](https://github.com/databrickslabs/ontobricks/issues/256)) | Not applicable | Not found |
| Databricks agents (Genie, Agent Framework) | Generic MCP server; no documented Genie setup | Documented: Unity Catalog HTTP connection to Genie One ([MCP guide](https://github.com/databrickslabs/ontobricks/blob/master/docs/mcp.md)) | Generic MCP endpoint (preview); no documented Genie setup | No MCP server |
| Authentication | Personal access token, or SSO token exchange that keeps each user's Unity Catalog rights ([code](https://github.com/NVIDIA/auto-ontology/blob/main/auto_ontology/connectors/databricks_oauth.py)) | App service principal (OAuth); reads on behalf of the signed-in user | Fabric connection with OAuth or a service principal; after that, Fabric permissions apply, not Unity Catalog's | Model API keys only |

In short, of the tools in the table only OntoBricks runs natively in Databricks, with no SLA and a Databricks-only licence. Auto-Ontology connects like any SQL engine, with good per-user identity.

Fabric IQ reaches Azure Databricks data only through OneLake mirroring, which is read-only and copies no data. The ontology docs list mirrored databases as a source, but I found no page that names a mirrored Databricks catalog, so test that binding. Your Databricks definitions (metric views, Unity Ontology) do not come across, so you would maintain a second set in Fabric. Microsoft's GraphRAG has no Databricks integration; you can run it in a notebook and load its parquet output into Delta yourself. Databricks' own "GraphRAG" [examples](https://www.databricks.com/blog/building-improving-and-deploying-knowledge-graph-rag-systems-databricks) use Neo4j and LangChain, not this library.

Foundry IQ's entity graph reads Azure Blob Storage only for now, with no ADLS Gen2, so Databricks data has to be exported to Blob first. I found no documented Databricks integration for it.

The three platform graphs, briefly:

- **Unity Ontology: native.** It is part of Unity Catalog and learns from metric views, dashboards and query history without setup. Genie uses it automatically, and outside agents use the MCP tools under Unity Catalog permissions; a read-only MCP policy switches off the two write tools. Use it for everyday definitions, and OntoBricks beside it where you need formal OWL classes, reasoning or SHACL checks. The two do not sync, and OntoBricks remains a Labs project.
- **AWS Context: connector, in preview.** AWS lists a Databricks Unity Catalog connection that keeps Unity Catalog access controls and also ingests governed metrics from Databricks ([features](https://aws.amazon.com/data/context/features/)). It needs no Glue federation. The [GA announcement](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/) lists it among the preview connections, and the free graph tier covers AWS services only. AWS does not say whether Unity Ontology pages or snippets come across, so test that.
- **SAP Knowledge Graph: data and metadata reach Databricks, the graph does not.** SAP Databricks inside Business Data Cloud, and BDC Connect for an existing workspace, share SAP data products with Databricks through zero-copy Delta Sharing ([Databricks docs](https://docs.databricks.com/aws/en/opensharing/sap-bdc/)). Since April 2026 they also sync table descriptions, primary and foreign keys and personal-data tags into Unity Catalog ([Databricks](https://www.databricks.com/blog/unlocking-sap-business-context-databricks-semantic-metadata-delta-sharing)), which Genie, and probably Unity Ontology's learned knowledge, can use. The Knowledge Graph itself stays in SAP. I found no export or MCP access for non-SAP agents.

## What I would do

1. **Keep certified definitions where they are computed.** On Databricks, put core metrics in Unity Catalog metric views and treat Unity Ontology as their home. Where they already live in Power BI semantic models, generate the Fabric IQ ontology from those models. Use OntoBricks where you need formal OWL reasoning or SHACL checks, and accept that it is a Labs project.
2. **If you run more than one platform (Databricks, Fabric, AWS), pick one authoritative home per definition.** None of the ontologies syncs with another. Mirroring and catalog connectors move tables and metadata, not meaning, and the RDF/OWL exports lose detail. Plan for this before two teams model "customer" twice.
3. **Let SAP explain SAP.** Use the SAP Knowledge Graph through Joule agents (A2A) for SAP process questions, take SAP data into the lakehouse as shared data products with their synced descriptions and keys, and do not rebuild SAP's data model in your own ontology. Ask SAP when the graph will be open to non-SAP agents.
4. **Use Auto-Ontology to draft across platforms.** It connects to Databricks and Fabric, and lets you test your own questions with and without the ontology.
5. **For documents, start with a managed service, not the GraphRAG library.** The library is in maintenance mode and costly to index. On Azure, try Foundry IQ's knowledge graphs (still in preview) and give the entity graph your ontology's entity types. On AWS, AWS Context maps documents into its context graph.
6. **Ask for exports.** OWL/RDF, OKF or Ossie. Your definitions should outlive any one tool.

## References

- NVIDIA, [Ground Agents in Business Context with NVIDIA Auto-Ontology](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/), NVIDIA Technical Blog, 16 Dec 2026.
- NVIDIA, [auto-ontology repository](https://github.com/NVIDIA/auto-ontology) ([v1.4.0 release](https://github.com/NVIDIA/auto-ontology/releases/tag/v1.4.0), [API docs](https://nvidia.github.io/auto-ontology/)), accessed 18 Dec 2026.
- Databricks Labs, [ontobricks repository](https://github.com/databrickslabs/ontobricks) and [ontobricks.org](https://ontobricks.org/), accessed 18 Dec 2026; [Databricks Labs projects](https://www.databricks.com/learn/labs).
- Databricks, [Introducing Unity Ontology](https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai), 16 Dec 2026; [Announcing the general availability of Genie Ontology](https://www.databricks.com/blog/announcing-ga-genie-ontology), 11 Nov 2026; [Unity Ontology docs](https://docs.databricks.com/aws/en/unity-ontology/) and [Unity Ontology MCP tools](https://docs.databricks.com/aws/en/agents/mcp-tools/unity-ontology), accessed 18 Dec 2026; [Unity Catalog OSS ontology branch](https://github.com/unitycatalog/unitycatalog/tree/ontology).
- AWS, [Context intelligence for your data and AI agents at scale](https://aws.amazon.com/blogs/machine-learning/context-intelligence-for-your-data-and-ai-agents-at-scale/), AWS Machine Learning blog, 17 Jun 2026; [AWS Context is now generally available](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/), What's New, 1 Dec 2026; [AWS Context features](https://aws.amazon.com/data/context/features/) and [pricing](https://aws.amazon.com/data/context/pricing/), accessed 18 Dec 2026; [context-ontology-accelerator repository](https://github.com/aws/context-ontology-accelerator).
- Amazon, [AWS Context makes AI agents more accurate with free graph creation](https://www.aboutamazon.com/news/aws/aws-context-launches-free-context-graph-creation), 1 Dec 2026.
- SAP, [How SAP Uniquely Delivers AI Agents with Joule](https://news.sap.com/2025/02/joule-sap-uniquely-delivers-ai-agents/), 13 Feb 2025; [SAP Business AI: Release Highlights Q1 2025](https://news.sap.com/2025/04/sap-business-ai-release-highlights-q1-2025/), 7 Apr 2025; [SAP Unveils the Autonomous Enterprise](https://news.sap.com/2026/05/sap-sapphire-sap-unveils-autonomous-enterprise/), 12 May 2026; [SAP Sapphire keynote](https://news.sap.com/2026/05/sap-sapphire-keynote-business-ai-platform-power-autonomous-enterprise/), 13 May 2026; SAP News Center.
- SAP, [SAP TechEd 2026 Innovation News Guide](https://www.sap.com/topics/events/teched/innovation-news-guide-2026), 27 Oct 2026; SAP Architecture Center, [Foundation Layer: AI, Data & Knowledge Graph](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture/foundation-layer), 23 Oct 2026, and [AI-native architecture FAQ](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture/frequently-asked-questions), 4 Nov 2026; SAP Learning, [Understanding the Commercial Model](https://learning.sap.com/courses/introducing-joule/understanding-the-commercial-model_a778010e-ba84-4378-ab3f-6c4b31d360eb), accessed 18 Dec 2026.
- Databricks, [Share data between SAP Business Data Cloud and Databricks](https://docs.databricks.com/aws/en/opensharing/sap-bdc/), and [Unlocking SAP business context in Databricks with semantic metadata Delta Sharing](https://www.databricks.com/blog/unlocking-sap-business-context-databricks-semantic-metadata-delta-sharing), 30 Apr 2026.
- Microsoft, [What is Fabric IQ?](https://learn.microsoft.com/en-us/fabric/iq/overview), [What is ontology (preview)?](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview), [Import and export ontologies](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-import-export), [Ontology capacity usage](https://learn.microsoft.com/en-us/fabric/iq/ontology/resources-capacity-usage), [Ontology MCP server](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-use-ontology-mcp-server), [Ontology in Fabric data agent](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-ontology-sources) and [Graph in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/graph/overview), Microsoft Learn, accessed 18 Dec 2026.
- Microsoft, [Microsoft Build 2026: Building agentic apps with Microsoft Fabric and Microsoft Databases](https://azure.microsoft.com/en-us/blog/microsoft-build-2026-building-agentic-apps-with-microsoft-fabric-and-microsoft-databases/), Azure blog, 2 Jun 2026; [Microsoft Fabric roadmap: IQ](https://roadmap.fabric.microsoft.com/?product=iq), accessed 18 Dec 2026; [Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/), 17 Nov 2026.
- Microsoft, [Microsoft Fabric with Azure Databricks](https://learn.microsoft.com/en-us/azure/databricks/partners/bi/fabric) and [mirrored Azure Databricks limitations](https://learn.microsoft.com/en-us/fabric/mirroring/azure-databricks-limitations), Microsoft Learn, accessed 18 Dec 2026.
- Edge et al., [From Local to Global: A Graph RAG Approach to Query-Focused Summarization](https://arxiv.org/abs/2404.16130), arXiv, 24 Apr 2024 (revised 19 Feb 2025).
- Microsoft, [graphrag repository](https://github.com/microsoft/graphrag) (v3.3.0, 8 Oct 2026), accessed 18 Dec 2026.
- Microsoft Research, [LazyGraphRAG: Setting a new standard for quality and cost](https://www.microsoft.com/en-us/research/blog/lazygraphrag-setting-a-new-standard-for-quality-and-cost/), 25 Nov 2024, and [The evolution of GraphRAG](https://www.microsoft.com/en-us/research/story/the-evolution-of-graphrag-advancing-systems-and-evaluation-together/), 17 Nov 2026.
- Microsoft, [Foundry IQ: Introducing knowledge graphs, engineered for agents](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683), Microsoft Tech Community, 17 Nov 2026, and [Knowledge graph features overview](https://learn.microsoft.com/en-us/azure/search/knowledge-graph-features-overview), Microsoft Learn.
- Databricks, [Building, Improving and Deploying Knowledge Graph RAG Systems on Databricks](https://www.databricks.com/blog/building-improving-and-deploying-knowledge-graph-rag-systems-databricks), 1 Apr 2025.
- [Apache Ossie](https://ossie.apache.org/); [RelBench leaderboard](https://star-project.stanford.edu/relbench/leaderboard/).
