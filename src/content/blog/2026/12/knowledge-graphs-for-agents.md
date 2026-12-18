---
title: "Two kinds of graph: what KumoRFM, NVIDIA Auto-Ontology and OntoBricks each do for agents"
description: "A relational foundation model and an ontology both turn your database into a graph, but they answer different questions. A plain-English look at KumoRFM-2 (now NVIDIA Kumo Relational), NVIDIA Auto-Ontology and Databricks Labs OntoBricks, how they fit together, and how well each one works with Databricks."
pubDate: 2026-12-16
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["enterprise-context", "context-engineering", "ai-agents", "data-architecture", "knowledge-management", "mcp"]
series: "platform_plays-012"
draft: true
linkedin: false
---

"Put a knowledge graph under your agents" has become standard advice. But two very different things now go by that name. One kind of graph helps an agent *predict*. The other helps it *understand*. If you mix them up, you buy the wrong tool.

Three releases this year show the split clearly:

- **KumoRFM-2** from Kumo, which now ships as **NVIDIA Kumo Relational**. It is a pre-trained model that treats your database as a graph and predicts things like churn or demand without training a model for each task.
- **NVIDIA Auto-Ontology**, an open-source library that drafts an ontology from your database for experts to review, then uses it to help agents write correct SQL.
- **Databricks Labs OntoBricks**, an app that lets you design a formal ontology on top of Unity Catalog tables, build a knowledge graph from it, reason over it and expose it to agents.

This post explains the two kinds of graph with one small example, then covers each tool, how they fit together and how well each one works with Databricks. It follows my comparison of [enterprise context layers](/posts/2026/12/enterprise-context-layers-compared/) and the posts on [Interoperable Context](/posts/2026/12/interoperable-context/) and the [Open Knowledge Format](/til/2026/12/open-knowledge-format/). All benchmark figures below are the vendors' own.

## Two kinds of graph

Take a small sales database with four tables:

- `customers(customer_id, segment, country)`
- `orders(order_id, customer_id, ordered_at, total)`
- `order_lines(order_id, product_id, qty)`
- `products(product_id, category)`

**The relational graph (also called the data graph).** Every row becomes a node: customer C17, order O9, product P3. Every key reference becomes an edge: O9 points to C17, and an order line points to P3. Orders carry timestamps, so the graph also has a time order. Nobody designs this graph. It falls out of the schema. A relational foundation model looks at the neighbourhood around a customer before a cut-off date and learns what usually happens next. You ask it "how many orders will each customer place in the next 30 days?" and you get a number per customer. It does not know what your company means by an "active customer". It only knows the patterns.

**The semantic graph (an ontology).** Here the nodes are *concepts*: Customer, Order, Product, Revenue. The edges have names: a Customer *places* an Order, an Order *contains* a Product. On top of that sit definitions ("revenue is the sum of invoice-line prices, excluding returns"), synonyms, certified metrics, rules ("an active customer ordered in the last 90 days") and a mapping from each concept to the tables and columns that hold it. People write this graph, or at least review it. An agent uses it to answer "what does this mean, where is it stored, how do I calculate it, and can I trust it?" The output is a correct query and an explanation, not a probability.

| | Relational graph | Semantic graph (ontology) |
|---|---|---|
| Nodes | Rows (C17, O9, P3) | Concepts (Customer, Order, Revenue) |
| Edges | Primary/foreign keys, plus time | Named relationships, definitions, rules |
| Built by | The schema, automatically | An LLM draft, then expert review |
| Answers | "What will happen?" | "What does it mean, and how do I compute it?" |
| Output | A score or forecast per entity | Correct SQL/SPARQL, an explanation, lineage |
| Typical use | Churn, demand, fraud, recommendations | Grounding agents, governed metrics, text-to-SQL |

NVIDIA's Auto-Ontology post puts the problem that ontologies solve well: "With the wrong definition, an agent can write valid SQL that answers a different business question." ([NVIDIA](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/)). A relational model solves a different problem. Kumo co-founder Jure Leskovec put it this way: "Database is not a document, it is a graph of relationships" ([PR Newswire](https://www.prnewswire.com/news-releases/kumo-launches-kumorfm-2-the-first-foundation-model-to-outperform-machine-learning-on-enterprise-data-scaling-to-500-billion-rows-302741975.html)).

## The three tools

### KumoRFM-2, now NVIDIA Kumo Relational

**What it is.** Kumo published [KumoRFM-2](https://arxiv.org/abs/2604.12596) on 14 April 2026 as the next version of its pre-trained foundation model for relational data. In June, [Fortune reported](https://fortune.com/2026/06/03/nvidia-snaps-up-kumo-ai-in-latest-acquisition/), citing two sources, that NVIDIA had bought Kumo. NVIDIA declined to comment. The model now ships as **NVIDIA Kumo Relational**. NVIDIA's [model page](https://docs.nvidia.com/sdgm/structured-data-models/models/kumo-relational) cites the KumoRFM-2 paper as its reference, and kumo.ai now redirects to NVIDIA's documentation. So if you search for KumoRFM-2 and find little, this is why.

**How it works.** You describe the related tables and state the task in Predictive Query Language (PQL), for example `PREDICT COUNT(orders.*, 0, 30, days) FOR EACH users.user_id`. The model samples historical examples with known outcomes from your own data. It sees only data from before each example's cut-off date, which prevents leakage. It then predicts in one forward pass. Under the hood, a small network embeds the rows of each table, a graph network passes those embeddings along the key relationships for a fixed number of hops, and attention over the context examples produces the answer ([Hugging Face blog](https://huggingface.co/blog/nvidia/kumo-relational)). Compared with version 1, version 2 brings the task in earlier, can be fine-tuned, and scales from small in-memory datasets to billion-row ones (paper).

**Inputs and outputs.** Inputs are tables, keys, timestamps and a PQL query. Outputs are predictions, probabilities, rankings or quantiles per entity. The NIM supports classification, regression, forecasting and temporal link prediction ([model card](https://build.nvidia.com/nvidia/kumo-relational/modelcard)).

**Claims and caveats.** Kumo and NVIDIA report results on 41 tasks across 15 databases (RelBench, SAP SALT, 4DBInfer). The paper says it beats supervised and other foundation-model approaches by up to 8%. These are vendor results, and they are contested: in the blog's comments, another team says its agent harness scores higher on the [RelBench leaderboard](https://star-project.stanford.edu/relbench/leaderboard/). NVIDIA also states the limits itself. Supervised models may still win when you have a lot of training data, and the useful signal must sit within a few hops.

**Licence and access.** The code is Apache 2.0. The [weights](https://huggingface.co/nvidia/Kumo-Relational) are under OpenMDW 1.1. You can run the model in your own GPU notebook or deploy it as an NVIDIA NIM, which the model card puts under NVIDIA's software and open-model licences. I found no public price.

*What only it does:* it predicts over many linked tables with no per-task training and no feature engineering.

### NVIDIA Auto-Ontology

**What it is.** [Auto-Ontology](https://github.com/NVIDIA/auto-ontology) is an Apache 2.0 library. Version 1.4.0 came out on 9 December 2026, and NVIDIA's [launch post](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/) followed on 16 December. It drafts an ontology from schemas, keys, metadata and query history. Experts then review it, and agents use it to answer data questions with SQL. The README is honest about the name: the "auto" part covers only the first draft, and expert review is still essential.

**How it works.** Ingestion reads tables, columns, keys, views and query history. A language model proposes foreign keys, column descriptions and business terms. Inferred joins are kept only if the data confirms them. Reviewed SQL "attributes" (metrics such as margin) are attached to terms. People test the draft with real questions and certify what is right. To answer a question, the agent retrieves terms and join paths, runs SQL that is checked against the catalog, and returns the answer with the SQL and the steps it took. Version 1.4 added checks for inflated totals caused by joins and for empty results.

**Inputs and outputs.** Inputs are source databases (13 engines, including Databricks, Snowflake, Fabric, BigQuery and Oracle) and an LLM. It defaults to NVIDIA Nemotron models, but any OpenAI-compatible endpoint works. The ontology lives in Postgres with pgvector. It imports and exports [Apache Ossie](https://ossie.apache.org/) YAML, not OWL or RDF. Agents reach it through a read-only MCP server, a REST API or a CLI. A separate toolkit measures accuracy with and without the ontology on your own questions.

**Claims.** NVIDIA reports first place on BEAVER and second on BIRD-Interact (with Claude Opus 5.5, leaderboards as of 10 December). Oddly, the README badges claim first place on both.

*What only it does:* it drafts an ontology for many database engines, tests whether that ontology improves an agent's accuracy, and can call Kumo for predictions (more below).

### Databricks Labs OntoBricks

**What it is.** [OntoBricks](https://github.com/databrickslabs/ontobricks) is a Databricks App (version 0.9.5, 12 December 2026) that turns Unity Catalog tables into a knowledge graph you can explore and query. It is a Databricks Labs project. Labs projects are offered for exploration only, as is, with no support SLA. The licence is the source-available Databricks License, which allows use only with Databricks services. It is not open source in the OSI sense.

**How it works.** It has four steps. Import table metadata from Unity Catalog. Generate an OWL ontology with an LLM wizard (or draw it on a canvas, or import FIBO, HL7 FHIR and other standards). Auto-map each class and relationship to tables, which become W3C R2RML mappings. Then synchronise, which builds the graph on a SQL warehouse. From there it can reason over the graph (OWL 2 RL, SWRL rules, SHACL data-quality checks), let you explore it, and answer GraphQL or read-only SPARQL queries, which it translates to Spark SQL. Each domain moves through draft, in review and published, with sign-offs.

**Inputs and outputs.** Inputs are Unity Catalog tables, views and metric views, plus a model behind AI Gateway or Model Serving. Each domain picks a graph store: Lakebase Postgres (the default), Delta triple tables in Unity Catalog, or Neo4j. Agents use a separate MCP app.

*What only it does:* it is a formal, standards-based ontology (OWL, R2RML, SHACL) with reasoning, and it lives entirely inside Databricks.

One more thing changed this week. Databricks renamed Genie Ontology to [Unity Ontology](https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai). It is now built into Unity Catalog and open-sourced, and it lists RDF, OWL, OKF and Ossie import and export (Ossie is marked as coming soon). That is Databricks' product ontology. OntoBricks is a Labs project next to it, not the same thing.

## How they fit together

The two graphs answer different questions about the same tables, so they stack well. Here is a concrete flow for "Which customers are likely to stop buying next quarter, and how much revenue is at risk?"

1. **Meaning first.** The agent asks the ontology what "stop buying" and "revenue" mean. The certified definitions say: churn means no order in 90 days, and revenue means net invoice-line value. The ontology also gives the tables and joins.
2. **Prediction second.** The agent turns the churn definition into a PQL query over those same tables and sends it to Kumo Relational, which returns a churn probability per customer.
3. **Facts third.** The agent computes revenue per customer with the certified metric SQL and joins it to the predictions.
4. **Answer with evidence.** The reply cites the definition, the PQL and the SQL, so a person can check every step.

This is not hypothetical. Auto-Ontology already has an optional `predict` tool: an LLM writes the PQL from the ontology's tables, and KumoRFM makes the prediction. It is off by default, and the README warns that table rows are sent to the Kumo endpoint, so review that first. NVIDIA's own post gives an example: estimating which providers are likely to have audit findings in the next 90 days.

Two more ways they fit:

- **Draft, then govern.** Auto-Ontology drafts terms, joins and metrics from metadata and query history. OntoBricks or Unity Ontology then governs the result in Unity Catalog. There is no direct bridge today: Auto-Ontology speaks Ossie, OntoBricks speaks OWL, and Unity Ontology's Ossie support is not out yet. Treat this as a manual step for now.
- **One agent, several MCP tools.** The harness calls the ontology's MCP tools for meaning and a prediction tool for forecasts. The ontology should own the definition of every prediction target, so "churn" means the same thing in the model and in the dashboard.

## Databricks support

I checked the docs and, where possible, the code. "Native" means it runs inside Databricks. "Connector" means it reads Databricks data from outside through the SQL connector or SDK.

| Capability | Kumo Relational | Auto-Ontology | OntoBricks |
|---|---|---|---|
| Support level | Connector, plus model on Model Serving | Connector (1 of 13 engines) | Native (Databricks only) |
| Unity Catalog | Reads `catalog.schema` tables; converts metric views ([docs](https://docs.nvidia.com/sdgm/client/kumo-relational/user-guide/prepare-data/connect-data-sources/databricks)) | Reads one catalog per connection, incl. keys ([connections](https://github.com/NVIDIA/auto-ontology/blob/main/docs/connections.md)) | Imports metadata; maps tables, views, metric views; writes triple tables |
| SQL warehouse | Yes, or a notebook's Spark session | Yes (`databricks-sql-connector`) | Yes |
| Delta tables | Read | Read | Read; optional Delta triple store ([backend](https://github.com/databrickslabs/ontobricks/blob/master/docs/backend.md)) |
| Databricks Apps | No | No (Docker Compose or Kubernetes, see [deployment](https://github.com/NVIDIA/auto-ontology/blob/main/DEPLOYMENT.md)) | Yes, app plus MCP app ([deployment](https://github.com/databrickslabs/ontobricks/blob/master/docs/deployment.md)) |
| Marketplace / Partner Connect | Not found | Not found | Not yet ([issue #256](https://github.com/databrickslabs/ontobricks/issues/256)) |
| Databricks agents (Genie, Agent Framework) | No MCP server; call it from code ([client](https://docs.nvidia.com/sdgm/client/overview)) | Generic MCP server; no documented Genie setup | Documented: Unity Catalog HTTP connection to Genie One ([MCP guide](https://github.com/databrickslabs/ontobricks/blob/master/docs/mcp.md)) |
| Authentication | Notebook identity or workspace client; access tokens | Personal access token, or SSO token exchange that keeps each user's Unity Catalog rights ([code](https://github.com/NVIDIA/auto-ontology/blob/main/auto_ontology/connectors/databricks_oauth.py)) | App service principal (OAuth); reads on behalf of the signed-in user |

In short, OntoBricks is the only one of the three that runs natively in Databricks, but it comes with no SLA and a Databricks-only licence. Auto-Ontology connects to Databricks like any SQL engine, with good per-user identity handling but no Databricks Apps packaging. Kumo Relational reads Databricks tables and metric views through its client and can be served from Model Serving, but agents call it through code, not MCP. Before Kumo joined NVIDIA, it offered a Databricks native app. Those pages now redirect, and I could not confirm its status.

## What I would do

1. **Decide which graph you need for each question.** For definitions, metrics and correct SQL, use an ontology. For "what will happen?", use a relational model. Most agent use cases need both.
2. **Keep certified definitions in the catalog.** If you are on Databricks, put the core metrics in Unity Catalog metric views and treat Unity Ontology as the main home. Use OntoBricks where you need formal OWL reasoning or SHACL checks, and accept that it is a Labs project.
3. **Use Auto-Ontology to draft, especially across platforms.** It works across several engines and has the most honest evaluation story: run your own questions with and without the ontology.
4. **Pilot relational prediction on one use case where labelled history exists**, such as churn or demand. Run it against your current model, on your own data. Do not rely on leaderboard numbers.
5. **Make the ontology own every prediction target.** If "churn" is defined in one place, the model, the dashboard and the agent all agree.
6. **Insist on per-user identity end to end.** Prefer on-behalf-of or token exchange over shared tokens, and use MCP for both context and prediction tools.
7. **Ask for exports.** OWL/RDF, OKF or Ossie. Your definitions should outlive any one tool.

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
- [Apache Ossie](https://ossie.apache.org/); [RelBench leaderboard](https://star-project.stanford.edu/relbench/leaderboard/).
