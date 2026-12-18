---
title: "Three kinds of graph: what KumoRFM, Auto-Ontology, OntoBricks, Fabric IQ, GraphRAG and Foundry IQ each do for agents"
description: "A relational foundation model, an ontology and an LLM-extracted document graph all get called a knowledge graph, but they answer different questions. A plain-English look at KumoRFM-2 (now NVIDIA Kumo Relational), NVIDIA Auto-Ontology, Databricks Labs OntoBricks, Microsoft Fabric IQ, Microsoft GraphRAG and its successor GraphRAG Zero in Foundry IQ, how they fit together, and how well each one works with Databricks."
pubDate: 2026-12-16
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["enterprise-context", "context-engineering", "ai-agents", "data-architecture", "knowledge-management", "mcp"]
draft: false
linkedin: false
---

"Put a knowledge graph under your agents" has become standard advice. But three very different things now go by that name. One kind of graph helps an agent *predict*. One helps it *understand* your business terms. The third helps it *read* your documents. If you mix them up, you buy the wrong tool.

Six releases show the split:

- **KumoRFM-2**, now **NVIDIA Kumo Relational**: a pre-trained model that treats your database as a graph and predicts churn or demand without per-task training.
- **NVIDIA Auto-Ontology**: an open-source library that drafts an ontology from your database for experts to review, then helps agents write correct SQL.
- **Databricks Labs OntoBricks**: an app for designing a formal ontology on Unity Catalog tables and exposing it to agents.
- **Microsoft Fabric IQ**: an ontology that binds business concepts, rules and Power BI measures to data in OneLake.
- **Microsoft GraphRAG**: a research library in which a language model builds a graph from documents.
- **Microsoft Foundry IQ knowledge graphs**: the managed successor on Azure, with GraphRAG Zero for themes and an ontology-guided entity graph.

Below: the three kinds of graph in one small example, each tool, how they fit together and how each works with Databricks. It follows my comparison of [enterprise context layers](/posts/2026/12/enterprise-context-layers-compared/) and the posts on [Interoperable Context](/posts/2026/12/interoperable-context/) and the [Open Knowledge Format](/til/2026/12/open-knowledge-format/). All benchmark figures below are the vendors' own.

## Three kinds of graph

Take a small sales database with four tables:

- `customers(customer_id, segment, country)`
- `orders(order_id, customer_id, ordered_at, total)`
- `order_lines(order_id, product_id, qty)`
- `products(product_id, category)`

Next to it sit the customers' emails, support tickets and contracts.

**The relational graph (also called the data graph).** Every row becomes a node: customer C17, order O9, product P3. Every key reference becomes an edge: O9 points to C17, and an order line points to P3. Orders carry timestamps, so the graph also has a time order. Nobody designs this graph; it falls out of the schema. A relational foundation model learns from the neighbourhood around a customer what usually happens next. Ask "how many orders will each customer place in the next 30 days?" and you get a number per customer. It does not know what you mean by an "active customer", only the patterns.

**The semantic graph (an ontology).** Here the nodes are *concepts*: Customer, Order, Product, Revenue. The edges have names: a Customer *places* an Order, an Order *contains* a Product. On top sit definitions ("revenue is the sum of invoice-line prices, excluding returns"), synonyms, certified metrics, rules ("an active customer ordered in the last 90 days") and a mapping from each concept to the tables and columns that hold it. People write or review this graph. An agent uses it to answer "what does this mean, where is it stored, how do I calculate it?" The output is a correct query and an explanation, not a probability.

**The text-derived graph (extracted from documents).** Now a language model reads the emails and contracts. It pulls out the things they *mention*, such as "Acme AB", "the P3 pump", "late delivery" and "contract K-17", and the relations between them: Acme complained about late P3 deliveries, and K-17 sets a two-year warranty on P3. Each entity and relation keeps a pointer to the text it came from. Clustering then groups related entities into communities ("delivery complaints in the Nordics"), and the model writes a short report on each. Nobody certifies this noisy graph. It answers "what do our documents say, and what themes run through them?" with a cited summary. And "Acme AB" in an email is not yet customer C17: linking them takes entity resolution.

| | Relational graph | Semantic graph (ontology) | Text-derived graph |
|---|---|---|---|
| Nodes | Rows (C17, O9, P3) | Concepts (Customer, Order, Revenue) | Things mentioned in text (Acme AB, late delivery) |
| Edges | Primary/foreign keys, plus time | Named relationships, definitions, rules | Relations stated in text, plus communities |
| Built by | The schema, automatically | An LLM draft, then expert review | An LLM over documents, automatically |
| Answers | "What will happen?" | "What does it mean, and how do I compute it?" | "What do our documents say?" |
| Output | A score or forecast per entity | Correct SQL/GQL/DAX, an explanation, lineage | A cited summary or answer |
| Typical use | Churn, demand, fraud, recommendations | Grounding agents, governed metrics, text-to-SQL | Themes, research, cross-document questions |
| Example tools | Kumo Relational | Auto-Ontology, OntoBricks, Unity Ontology, Fabric IQ | GraphRAG, Foundry IQ knowledge graphs |

NVIDIA's Auto-Ontology post puts the problem that ontologies solve well: "With the wrong definition, an agent can write valid SQL that answers a different business question." ([NVIDIA](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/)). A relational model solves a different problem. Kumo co-founder Jure Leskovec put it this way: "Database is not a document, it is a graph of relationships" ([PR Newswire](https://www.prnewswire.com/news-releases/kumo-launches-kumorfm-2-the-first-foundation-model-to-outperform-machine-learning-on-enterprise-data-scaling-to-500-billion-rows-302741975.html)). GraphRAG starts from the documents that sentence excludes.

## The six tools

### KumoRFM-2, now NVIDIA Kumo Relational

**What it is.** Kumo published [KumoRFM-2](https://arxiv.org/abs/2604.12596) on 14 April 2026 as the next version of its pre-trained foundation model for relational data. In June, [Fortune reported](https://fortune.com/2026/06/03/nvidia-snaps-up-kumo-ai-in-latest-acquisition/), citing two sources, that NVIDIA had bought Kumo. NVIDIA declined to comment. The model now ships as **NVIDIA Kumo Relational**. NVIDIA's [model page](https://docs.nvidia.com/sdgm/structured-data-models/models/kumo-relational) cites the KumoRFM-2 paper, and kumo.ai now redirects to NVIDIA's documentation.

**How it works.** You describe the related tables and state the task in Predictive Query Language (PQL), for example `PREDICT COUNT(orders.*, 0, 30, days) FOR EACH users.user_id`. The model samples historical examples with known outcomes from your own data, seeing only data from before each cut-off date, and predicts in one forward pass. Under the hood, a network embeds each table's rows, a graph network passes them along the key relationships for a few hops, and attention over the examples produces the answer ([Hugging Face blog](https://huggingface.co/blog/nvidia/kumo-relational)). Version 2 can be fine-tuned and scales to billion-row data (paper).

**Outputs.** Predictions, probabilities, rankings or quantiles per entity: classification, regression, forecasting and temporal link prediction ([model card](https://build.nvidia.com/nvidia/kumo-relational/modelcard)).

**Claims and caveats.** Kumo and NVIDIA report results on 41 tasks across 15 databases (RelBench, SAP SALT, 4DBInfer). The paper says it beats supervised and other foundation-model approaches by up to 8%. These are vendor results, and another team claims a higher [RelBench leaderboard](https://star-project.stanford.edu/relbench/leaderboard/) score. NVIDIA states the limits itself: supervised models may win with lots of training data, and the signal must sit within a few hops.

**Licence and access.** The code is Apache 2.0. The [weights](https://huggingface.co/nvidia/Kumo-Relational) are under OpenMDW 1.1. You can run it in a GPU notebook or as an NVIDIA NIM under NVIDIA's licences. I found no public price.

*What only it does:* it predicts over many linked tables with no per-task training and no feature engineering.

### NVIDIA Auto-Ontology

**What it is.** [Auto-Ontology](https://github.com/NVIDIA/auto-ontology) is an Apache 2.0 library. Version 1.4.0 came out on 9 December 2026, and NVIDIA's [launch post](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/) followed on 16 December. It drafts an ontology from schemas, keys, metadata and query history; experts review it; agents use it to answer data questions with SQL. The README is honest: "auto" covers only the first draft.

**How it works.** Ingestion reads tables, columns, keys, views and query history. A language model proposes foreign keys, column descriptions and business terms. Inferred joins are kept only if the data confirms them. Reviewed SQL "attributes" (metrics such as margin) are attached to terms. People test the draft with real questions and certify it. To answer, the agent retrieves terms and join paths, runs SQL checked against the catalog, and returns the answer with the SQL and its steps.

**Inputs and outputs.** Inputs are source databases (13 engines, including Databricks, Snowflake, Fabric, BigQuery and Oracle) and an LLM. It defaults to NVIDIA Nemotron models, but any OpenAI-compatible endpoint works. The ontology lives in Postgres with pgvector. It imports and exports [Apache Ossie](https://ossie.apache.org/) YAML, not OWL or RDF. Agents reach it through a read-only MCP server, a REST API or a CLI. A separate toolkit measures accuracy with and without the ontology on your own questions. NVIDIA reports first place on BEAVER and second on BIRD-Interact (as of 10 December); the README badges oddly claim first on both.

*What only it does:* it drafts an ontology for many database engines, tests whether that ontology improves an agent's accuracy, and can call Kumo for predictions (more below).

### Databricks Labs OntoBricks

**What it is.** [OntoBricks](https://github.com/databrickslabs/ontobricks) is a Databricks App (version 0.9.5, 12 December 2026) that turns Unity Catalog tables into a knowledge graph you can explore and query. It is a Databricks Labs project: exploration only, no support SLA, under the source-available Databricks License (use only with Databricks services).

**How it works.** Import metadata from Unity Catalog, generate an OWL ontology with an LLM wizard (or draw it, or import FIBO or HL7 FHIR), auto-map classes to tables as W3C R2RML mappings, then build the graph on a SQL warehouse. It reasons over the graph (OWL 2 RL, SWRL, SHACL checks) and answers GraphQL or read-only SPARQL, translated to Spark SQL. Each domain goes through draft, review and publish.

**Inputs and outputs.** Inputs are Unity Catalog tables, views and metric views, plus a model behind AI Gateway or Model Serving. Each domain picks a graph store: Lakebase Postgres (the default), Delta triple tables in Unity Catalog, or Neo4j. Agents use a separate MCP app.

*What only it does:* it is a formal, standards-based ontology (OWL, R2RML, SHACL) with reasoning, and it lives entirely inside Databricks.

One more thing changed this week. Databricks renamed Genie Ontology to [Unity Ontology](https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai). It is built into Unity Catalog, open-sourced, and lists RDF, OWL, OKF and Ossie (coming soon) import and export. That is Databricks' product ontology; OntoBricks is a Labs project beside it.

### Microsoft Fabric IQ

**What it is.** Fabric IQ is the business-data part of Microsoft IQ. Microsoft's [overview](https://learn.microsoft.com/en-us/fabric/iq/overview) says: "Fabric IQ provides context on the state of your business." Its core items are the **ontology** and the **Power BI semantic model**, over data in OneLake. Watch the status. Microsoft announced Fabric IQ as generally available at [Build in June 2026](https://azure.microsoft.com/en-us/blog/microsoft-build-2026-building-agentic-apps-with-microsoft-fabric-and-microsoft-databases/), but the [ontology item](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview) itself is still in preview. The [Fabric roadmap](https://roadmap.fabric.microsoft.com/?product=iq) plans its general availability for the first quarter of 2027.

**How it works.** An ontology defines entity types, properties, relationships, natural-language rules and metrics. You build it by hand, approve what the built-in ontology agent proposes, or generate it from a Power BI semantic model, whose DAX measures become metrics that the model still owns. Bindings connect each entity to lakehouses, warehouses, eventhouses, mirrored databases or semantic models. The ontology copies no data. A Fabric data agent reads it as context, writes SQL, KQL or DAX, and runs that query at the source under the user's permissions ([docs](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-ontology-sources)). For multi-hop or shortest-path questions, you can materialise the data into [Graph in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/graph/overview), a scale-out property graph over OneLake that you query in the ISO standard GQL. Graph has been generally available since Build.

**Delivery, price and formats.** Agents reach the ontology through Fabric data and operations agents, Foundry, Copilot Studio and an [MCP endpoint](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-use-ontology-mcp-server). All of these ontology integrations are in preview, and the MCP endpoint does not yet accept service principals. There is no separate SKU: usage comes out of Fabric capacity units, and some ontology meters are listed as not billable yet ([capacity usage](https://learn.microsoft.com/en-us/fabric/iq/ontology/resources-capacity-usage)). Graph compute pauses after about 20 minutes idle. You can [import and export](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-import-export) a subset of RDF and OWL in Turtle or RDF/XML. Microsoft says itself that this is not lossless; OWL restrictions, for example, are dropped. OKF and Ossie are not supported, although Microsoft has said it backs Ossie.

*What only it does:* it builds an ontology straight from existing Power BI semantic models, so agents in Copilot and Fabric reuse the measures that analysts already maintain.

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

## How they fit together

The three graphs answer different questions, so they stack well. Here is a concrete flow for "Which customers are likely to stop buying next quarter, how much revenue is at risk, and why?"

1. **Meaning first.** The agent asks the ontology what "stop buying" and "revenue" mean. The certified definitions say: churn means no order in 90 days, and revenue means net invoice-line value. The ontology also gives the tables and joins.
2. **Prediction second.** The agent turns the churn definition into a PQL query over those same tables and sends it to Kumo Relational, which returns a churn probability per customer.
3. **Facts third.** The agent computes revenue per customer with the certified metric SQL and joins it to the predictions.
4. **Reasons fourth.** For the customers most at risk, the agent searches the document graph for complaint themes in their emails and tickets, with citations.
5. **Answer with evidence.** The reply cites the definition, the PQL, the SQL and the documents, so a person can check every step.

Steps 1 and 2 already work together: Auto-Ontology's optional `predict` tool has an LLM write the PQL from the ontology's tables and KumoRFM predict. It is off by default, and the README warns that table rows go to the Kumo endpoint.

Three more ways they fit:

- **Draft, then govern.** Auto-Ontology drafts; OntoBricks, Unity Ontology or Fabric IQ governs. No direct bridge exists yet (Ossie vs OWL vs an RDF/OWL subset), so this is a manual step.
- **Let the ontology steer extraction.** Foundry IQ's entity graph extracts only the entity types your ontology defines. That makes the text-derived graph link back to your data, so "Acme AB" can become customer C17.
- **One agent, several MCP tools.** The harness calls the ontology for meaning, a prediction tool for forecasts and a document graph for reasons. The ontology owns every definition, so "churn" means the same thing everywhere.

## Databricks support

I checked the docs and, where possible, the code. "Native" means it runs inside Databricks. "Connector" means it reads Databricks data from outside through the SQL connector or SDK.

| Capability | Kumo Relational | Auto-Ontology | OntoBricks | Fabric IQ | GraphRAG |
|---|---|---|---|---|---|
| Support level | Connector, plus model on Model Serving | Connector (1 of 13 engines) | Native (Databricks only) | Indirect, through OneLake (Azure Databricks only) | None official; a Python library you run yourself |
| Unity Catalog | Reads `catalog.schema` tables; converts metric views ([docs](https://docs.nvidia.com/sdgm/client/kumo-relational/user-guide/prepare-data/connect-data-sources/databricks)) | Reads one catalog per connection, incl. keys ([connections](https://github.com/NVIDIA/auto-ontology/blob/main/docs/connections.md)) | Imports metadata; maps tables, views, metric views; writes triple tables | Mirrored catalog is GA; publishing from Databricks is in preview ([options](https://learn.microsoft.com/en-us/azure/databricks/partners/bi/fabric)). Views and metric views are not mirrored | No |
| SQL warehouse | Yes, or a notebook's Spark session | Yes (`databricks-sql-connector`) | Yes | No | No |
| Delta tables | Read | Read | Read; optional Delta triple store ([backend](https://github.com/databrickslabs/ontobricks/blob/master/docs/backend.md)) | Read through OneLake shortcuts; tables with row filters or column masks are not supported ([limitations](https://learn.microsoft.com/en-us/fabric/mirroring/azure-databricks-limitations)) | No; writes parquet files |
| Databricks Apps | No | No (Docker Compose or Kubernetes, see [deployment](https://github.com/NVIDIA/auto-ontology/blob/main/DEPLOYMENT.md)) | Yes, app plus MCP app ([deployment](https://github.com/databrickslabs/ontobricks/blob/master/docs/deployment.md)) | No | No |
| Marketplace / Partner Connect | Not found | Not found | Not yet ([issue #256](https://github.com/databrickslabs/ontobricks/issues/256)) | Not applicable | Not found |
| Databricks agents (Genie, Agent Framework) | No MCP server; call it from code ([client](https://docs.nvidia.com/sdgm/client/overview)) | Generic MCP server; no documented Genie setup | Documented: Unity Catalog HTTP connection to Genie One ([MCP guide](https://github.com/databrickslabs/ontobricks/blob/master/docs/mcp.md)) | Generic MCP endpoint (preview); no documented Genie setup | No MCP server |
| Authentication | Notebook identity or workspace client; access tokens | Personal access token, or SSO token exchange that keeps each user's Unity Catalog rights ([code](https://github.com/NVIDIA/auto-ontology/blob/main/auto_ontology/connectors/databricks_oauth.py)) | App service principal (OAuth); reads on behalf of the signed-in user | Fabric connection with OAuth or a service principal; after that, Fabric permissions apply, not Unity Catalog's | Model API keys only |

In short, only OntoBricks runs natively in Databricks, with no SLA and a Databricks-only licence. Auto-Ontology connects like any SQL engine, with good per-user identity. Kumo Relational reads tables and metric views through its client, but agents call it through code, not MCP; its former Databricks native app pages now redirect.

Fabric IQ reaches Azure Databricks data only through OneLake mirroring, which is read-only and copies no data. The ontology docs list mirrored databases as a source, but I found no page that names a mirrored Databricks catalog, so test that binding. Your Databricks definitions (metric views, Unity Ontology) do not come across, so you would maintain a second set in Fabric. Microsoft's GraphRAG has no Databricks integration; you can run it in a notebook and load its parquet output into Delta yourself. Databricks' own "GraphRAG" [examples](https://www.databricks.com/blog/building-improving-and-deploying-knowledge-graph-rag-systems-databricks) use Neo4j and LangChain, not this library.

Foundry IQ's entity graph reads Azure Blob Storage only for now, with no ADLS Gen2, so Databricks data has to be exported to Blob first. I found no documented Databricks integration for it.

## What I would do

1. **Decide which graph you need for each question.** For definitions, metrics and correct SQL, use an ontology. For "what will happen?", use a relational model. For "what do our documents say?", use a text-derived graph. Most agent use cases need two or three.
2. **Keep certified definitions where they are computed.** On Databricks, put core metrics in Unity Catalog metric views and treat Unity Ontology as their home. Where they already live in Power BI semantic models, generate the Fabric IQ ontology from those models. Use OntoBricks where you need formal OWL reasoning or SHACL checks, and accept that it is a Labs project.
3. **If you run both Fabric and Databricks, pick one authoritative home per definition.** Neither ontology syncs with the other. Mirroring moves tables, not meaning, and the RDF/OWL exports lose detail. Plan for this before two teams model "customer" twice.
4. **Use Auto-Ontology to draft across platforms.** It connects to Databricks and Fabric, and lets you test your own questions with and without the ontology.
5. **Pilot relational prediction on one use case with labelled history**, such as churn, against your current model. Do not rely on leaderboards.
6. **For documents, start with a managed service, not the GraphRAG library.** The library is in maintenance mode and costly to index. On Azure, try Foundry IQ's knowledge graphs (still in preview) and give the entity graph your ontology's entity types.
7. **Insist on per-user identity end to end.** Prefer on-behalf-of or token exchange over shared tokens, and use MCP for context, prediction and document tools.
8. **Ask for exports.** OWL/RDF, OKF or Ossie. Your definitions should outlive any one tool.

## References

- Hudovernik et al., [KumoRFM-2: Scaling Foundation Models for Relational Learning](https://arxiv.org/abs/2604.12596), arXiv, 14 Apr 2026.
- Kumo, [Kumo Launches KumoRFM-2](https://www.prnewswire.com/news-releases/kumo-launches-kumorfm-2-the-first-foundation-model-to-outperform-machine-learning-on-enterprise-data-scaling-to-500-billion-rows-302741975.html), PR Newswire, 14 Apr 2026.
- Fortune, [Nvidia snaps up Kumo AI in latest acquisition](https://fortune.com/2026/06/03/nvidia-snaps-up-kumo-ai-in-latest-acquisition/), 3 Jun 2026.
- NVIDIA, [NVIDIA Kumo Relational Outperforms Supervised Machine Learning on Relational Data](https://huggingface.co/blog/nvidia/kumo-relational), Hugging Face blog, 21 Oct 2026.
- NVIDIA, [Kumo Relational model page](https://docs.nvidia.com/sdgm/structured-data-models/models/kumo-relational), [NIM model card](https://build.nvidia.com/nvidia/kumo-relational/modelcard), [Databricks connector](https://docs.nvidia.com/sdgm/client/kumo-relational/user-guide/prepare-data/connect-data-sources/databricks) and [weights](https://huggingface.co/nvidia/Kumo-Relational), accessed 18 Dec 2026.
- NVIDIA, [Ground Agents in Business Context with NVIDIA Auto-Ontology](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/), NVIDIA Technical Blog, 16 Dec 2026.
- NVIDIA, [auto-ontology repository](https://github.com/NVIDIA/auto-ontology) ([v1.4.0 release](https://github.com/NVIDIA/auto-ontology/releases/tag/v1.4.0), [API docs](https://nvidia.github.io/auto-ontology/)), accessed 18 Dec 2026.
- Databricks Labs, [ontobricks repository](https://github.com/databrickslabs/ontobricks) and [ontobricks.org](https://ontobricks.org/), accessed 18 Dec 2026; [Databricks Labs projects](https://www.databricks.com/learn/labs).
- Databricks, [Introducing Unity Ontology](https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai), 16 Dec 2026, and [Unity Ontology docs](https://docs.databricks.com/aws/en/unity-ontology/).
- Microsoft, [What is Fabric IQ?](https://learn.microsoft.com/en-us/fabric/iq/overview), [What is ontology (preview)?](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview), [Import and export ontologies](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-import-export), [Ontology capacity usage](https://learn.microsoft.com/en-us/fabric/iq/ontology/resources-capacity-usage), [Ontology MCP server](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-use-ontology-mcp-server), [Ontology in Fabric data agent](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-ontology-sources) and [Graph in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/graph/overview), Microsoft Learn, accessed 18 Dec 2026.
- Microsoft, [Microsoft Build 2026: Building agentic apps with Microsoft Fabric and Microsoft Databases](https://azure.microsoft.com/en-us/blog/microsoft-build-2026-building-agentic-apps-with-microsoft-fabric-and-microsoft-databases/), Azure blog, 2 Jun 2026; [Microsoft Fabric roadmap: IQ](https://roadmap.fabric.microsoft.com/?product=iq), accessed 18 Dec 2026; [Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/), 17 Nov 2026.
- Microsoft, [Microsoft Fabric with Azure Databricks](https://learn.microsoft.com/en-us/azure/databricks/partners/bi/fabric) and [mirrored Azure Databricks limitations](https://learn.microsoft.com/en-us/fabric/mirroring/azure-databricks-limitations), Microsoft Learn, accessed 18 Dec 2026.
- Edge et al., [From Local to Global: A Graph RAG Approach to Query-Focused Summarization](https://arxiv.org/abs/2404.16130), arXiv, 24 Apr 2024 (revised 19 Feb 2025).
- Microsoft, [graphrag repository](https://github.com/microsoft/graphrag) (v3.3.0, 8 Oct 2026), accessed 18 Dec 2026.
- Microsoft Research, [LazyGraphRAG: Setting a new standard for quality and cost](https://www.microsoft.com/en-us/research/blog/lazygraphrag-setting-a-new-standard-for-quality-and-cost/), 25 Nov 2024, and [The evolution of GraphRAG](https://www.microsoft.com/en-us/research/story/the-evolution-of-graphrag-advancing-systems-and-evaluation-together/), 17 Nov 2026.
- Microsoft, [Foundry IQ: Introducing knowledge graphs, engineered for agents](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683), Microsoft Tech Community, 17 Nov 2026, and [Knowledge graph features overview](https://learn.microsoft.com/en-us/azure/search/knowledge-graph-features-overview), Microsoft Learn.
- Databricks, [Building, Improving and Deploying Knowledge Graph RAG Systems on Databricks](https://www.databricks.com/blog/building-improving-and-deploying-knowledge-graph-rag-systems-databricks), 1 Apr 2025.
- [Apache Ossie](https://ossie.apache.org/); [RelBench leaderboard](https://star-project.stanford.edu/relbench/leaderboard/).
