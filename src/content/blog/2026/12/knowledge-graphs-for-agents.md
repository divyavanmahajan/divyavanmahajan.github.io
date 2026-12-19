---
title: "Knowledge Graphs for Agents"
description: "A relational foundation model, an ontology and an LLM-extracted document graph all get called a knowledge graph, but they answer different questions. What each kind of graph is, one small example that shows all three, and how they fit together in an agent."
pubDate: 2026-12-16
updatedDate: 2026-12-18
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["enterprise-context", "context-engineering", "ai-agents", "data-architecture", "knowledge-management", "mcp"]
series: "knowledge_graphs-001"
draft: false
linkedin: false
---

"Put a knowledge graph under your agents" has become standard advice. But three very different things now go by that name. One kind of graph helps an agent *predict*. One helps it *understand* your business terms. The third helps it *read* your documents. If you mix them up, you buy the wrong tool.

This post explains the three kinds with one small example and shows how they fit together. Two companion posts go deeper: [KumoRFM-2 and NVIDIA Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/) covers the first kind, and [the vendor comparison](/posts/2026/12/knowledge-graphs-vendor-comparison/) covers eight products for the other two (NVIDIA Auto-Ontology, Databricks OntoBricks and Unity Ontology, Microsoft Fabric IQ, AWS Context, SAP Knowledge Graph, Microsoft GraphRAG and Foundry IQ), including how well each works with Databricks. It follows my comparison of [enterprise context layers](/posts/2026/12/enterprise-context-layers-compared/) and the posts on [Interoperable Context](/posts/2026/12/interoperable-context/) and the [Open Knowledge Format](/til/2026/12/open-knowledge-format/).

*This is part of a three-part series: [Knowledge graphs for agents: three kinds of graph](/posts/2026/12/knowledge-graphs-for-agents/), [KumoRFM-2 and NVIDIA Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/) and [the vendor comparison](/posts/2026/12/knowledge-graphs-vendor-comparison/).*

## Three kinds of graph

Take a small sales database with four tables:

- `customers(customer_id, segment, country)`
- `orders(order_id, customer_id, ordered_at, total)`
- `order_lines(order_id, product_id, qty)`
- `products(product_id, category)`

Next to it sit the customers' emails, support tickets and contracts.

**The relational graph (also called the data graph).** Every row becomes a node: customer C17, order O9, product P3. Every key reference becomes an edge: O9 points to C17, and an order line points to P3. Orders carry timestamps, so the graph also has a time order. Nobody designs this graph; it falls out of the schema. A relational foundation model, such as [Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/), learns from the neighbourhood around a customer what usually happens next. Ask "how many orders will each customer place in the next 30 days?" and you get a number per customer. It does not know what you mean by an "active customer", only the patterns.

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
| Example tools | Kumo Relational | Auto-Ontology, OntoBricks, Unity Ontology, Fabric IQ, AWS Context, SAP Knowledge Graph | GraphRAG, Foundry IQ knowledge graphs |

NVIDIA's Auto-Ontology post puts the problem that ontologies solve well: "With the wrong definition, an agent can write valid SQL that answers a different business question." ([NVIDIA](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/)). A relational model solves a different problem: it predicts, as my [post on Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/) explains. GraphRAG starts from the documents that neither of the other two reads.

## How they fit together

The three graphs answer different questions, so they stack well. Here is a concrete flow for "Which customers are likely to stop buying next quarter, how much revenue is at risk, and why?"

1. **Meaning first.** The agent asks the ontology what "stop buying" and "revenue" mean. The certified definitions say: churn means no order in 90 days, and revenue means net invoice-line value. The ontology also gives the tables and joins.
2. **Prediction second.** The agent turns the churn definition into a PQL query over those same tables and sends it to [Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/), which returns a churn probability per customer.
3. **Facts third.** The agent computes revenue per customer with the certified metric SQL and joins it to the predictions.
4. **Reasons fourth.** For the customers most at risk, the agent searches the document graph for complaint themes in their emails and tickets, with citations.
5. **Answer with evidence.** The reply cites the definition, the PQL, the SQL and the documents, so a person can check every step.

Steps 1 and 2 already work together: Auto-Ontology's optional `predict` tool has an LLM write the PQL from the ontology's tables and KumoRFM predict. It is off by default, and the README warns that table rows go to the Kumo endpoint.

Four more ways they fit (product details in the [vendor comparison](/posts/2026/12/knowledge-graphs-vendor-comparison/)):

- **Draft, then govern.** Auto-Ontology or AWS's Context Ontology Accelerator drafts; OntoBricks, Unity Ontology, Fabric IQ or AWS Context governs. Bridges are thin (Ossie vs OWL vs an RDF/OWL subset), so this is mostly a manual step.
- **Federate, don't copy, the vendor graphs.** SAP's graph explains SAP; the platform ontologies explain your lakehouse or warehouse. Let each own its domain, and connect them at the agent: ask SAP's agents about SAP processes, and the platform ontology about everything else.
- **Let the ontology steer extraction.** Foundry IQ's entity graph extracts only the entity types your ontology defines. That makes the text-derived graph link back to your data, so "Acme AB" can become customer C17.
- **One agent, several MCP tools.** The harness calls the ontology for meaning, a prediction tool for forecasts and a document graph for reasons. The ontology owns every definition, so "churn" means the same thing everywhere.

## What I would do

1. **Decide which graph you need for each question.** For definitions, metrics and correct SQL, use an ontology. For "what will happen?", use a relational model. For "what do our documents say?", use a text-derived graph. Most agent use cases need two or three.
2. **If you run more than one platform (Databricks, Fabric, AWS), pick one authoritative home per definition.** None of the ontologies syncs with another. Mirroring and catalog connectors move tables and metadata, not meaning, and the RDF/OWL exports lose detail. Plan for this before two teams model "customer" twice.
3. **Insist on per-user identity end to end.** Prefer on-behalf-of or token exchange over shared tokens, and use MCP for context, prediction and document tools.
4. **Ask for exports.** OWL/RDF, OKF or Ossie. Your definitions should outlive any one tool.

## References

- NVIDIA, [Ground Agents in Business Context with NVIDIA Auto-Ontology](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/), NVIDIA Technical Blog, 16 Dec 2026.
- Divya van Mahajan, [KumoRFM-2 and NVIDIA Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/) and [Knowledge graphs for agents: the vendor comparison](/posts/2026/12/knowledge-graphs-vendor-comparison/), December 2026.
