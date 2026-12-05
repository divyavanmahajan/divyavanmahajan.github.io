---
title: "The Context Wars: Microsoft IQ, AWS Context, Databricks Genie Ontology and Google Knowledge Catalog"
description: "Every major platform now sells an 'enterprise context layer' for AI agents. A side-by-side look at what Microsoft, AWS, Databricks and Google (plus Snowflake) actually built, how each one learns your business, and why this layer is where the next lock-in is being decided."
pubDate: 2026-12-05
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["enterprise-context", "context-engineering", "ai-agents", "platform-strategy", "data-architecture"]
series: "platform_plays-006"
draft: false
linkedin: false
---

In [the previous post](/posts/2026/12/microsoft-google-aws-agentic-strategies/) I argued that context and agent governance are now the control points, because models are increasingly swappable. Here I take a closer look at the context half.

Over the past six months, every big platform has shipped a product with the same promise: give your agents a governed understanding of how *your* business works. That means what "net revenue" means, which table is the trusted one, who owns a definition, and which rules apply. The vendors' own benchmarks show why they all want it:

- **Databricks** says its Genie agent answered 91% of questions correctly with its ontology, 1.6 times the stronger frontier agent, using less than half the tokens ([Databricks](https://www.databricks.com/blog/announcing-ga-genie-ontology), benchmark built with Turing).
- **Google** says Knowledge Catalog makes agents "nearly 4X more accurate" while using up to 75% fewer tokens ([Google Cloud](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents), internal benchmarks).
- **AWS** cites BBVA moving agent accuracy from 54% on raw data to 89% with AWS Context, and to 97% after corrections ([Amazon](https://www.aboutamazon.com/news/aws/aws-context-launches-free-context-graph-creation)).

These are vendor numbers, but the direction matches what practitioners keep saying. One engineer, quoted in [InfoQ's coverage](https://www.infoq.com/news/2026/12/aws-context-ga/), put it this way: "Context causes most agent failures, not the model."

## The four (and a half) products

### Microsoft IQ: the work graph plus the business graph

[Microsoft IQ](https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/) (expanded at Ignite, 17 November) is "the enterprise context management platform". It bundles four layers:

- **Work IQ**: how people work. Documents, mail, meetings, chats and past decisions, now with CRM and ERP records added.
- **Fabric IQ**: "the state of the business". Governed data, business entities, relationships and rules, built on Fabric ontologies and Power BI semantic models.
- **Foundry IQ**: curated institutional knowledge such as policies and authoritative documents, now with knowledge graphs (preview).
- **Web IQ**: context from the web.

There are more than 350 third-party connectors. **Business plugins** package context, skills and authoritative sources so that every agent inherits them. They work in Copilot and GitHub Copilot, through MCP in Foundry, and in the ChatGPT and Claude marketplaces.

*What only Microsoft has:* the **work graph**. No one else knows who emailed whom, what was decided in which meeting, and which document is the latest.

### AWS Context: a formal ontology, free to build

[AWS Context](https://aws.amazon.com/data/context/features/) was announced in June and became generally available on 1 December. It builds a context graph that "maps your business: what your terms mean, how your numbers are calculated, and which rules apply".

- **Sources:** it connects through the Glue Data Catalog to S3, Redshift, Aurora, DynamoDB and other AWS stores. It reads unstructured content from SharePoint, OneDrive, Google Drive, Confluence, ServiceNow, Zendesk, Box and Salesforce. Databricks Unity Catalog and Snowflake Horizon are in preview, with their governed metrics.
- **Formal ontologies:** you can bring your own ontology as OWL/RDF, generated with the open-source Context Ontology Accelerator, "so agents reason deterministically using your exact domain model". AWS also provides ready-made ontologies.
- **A life cycle for context:** curation policies with human review, assertion-style evaluation tests for context quality, change sets checked before approval, and learning from agent traces.
- **Access and price:** agents use it through MCP tools (AgentCore, Quick, Strands, Claude Code, Kiro), and results inherit the caller's IAM permissions. Creating and storing graphs over AWS data services is **free**. Amazon says an internal version has run for more than a year across 9 million nodes.

*What only AWS has:* formal ontology support and a full test-and-release discipline for context. The free pricing is a data-gravity play: the graph is free, the compute and storage underneath are not.

### Databricks Genie Ontology: learned from how analysts already work

Databricks launched [Genie Ontology](https://www.databricks.com/blog/announcing-ga-genie-ontology) at its Data + AI Summit in June and made it generally available on 11 November. Its argument is that hand-built ontologies have always failed in the enterprise because specialists built them and they went out of date. So most of Genie's knowledge is **learned**:

- **Learned knowledge:** agents extract "Ontology Snippets" (calculations, business rules, relationships) from the dashboards, SQL queries and notebooks teams already use, and from Power BI semantic models. Each snippet inherits the permissions of the asset it came from.
- **Modeled knowledge:** a small set of exact definitions, such as certified KPIs in Metric Views, Domains and owned Pages. These always win.
- **OntoRank** chooses between conflicting definitions by weighing authority, certification, the author's expertise, popularity and recency. It even uses the Workday org chart to give more weight to knowledge from your own team.
- **Reach and control:** Genie Search adds Drive, Jira, Confluence and Workday. Unity Gateway governs how agents use the knowledge. Through **Genie MCP**, the same context reaches ChatGPT, Claude and Microsoft Copilot.

*What only Databricks has:* it learns from the analytics work itself, the long tail of team-specific logic that no one would ever model by hand. Its stated ambition is direct: "every organization will need a single agentic ontology… whether it runs on Databricks or elsewhere."

### Google Knowledge Catalog: search-grade retrieval that learns from agents

Google renamed Dataplex as [Knowledge Catalog](https://cloud.google.com/blog/products/data-analytics/whats-new-in-the-agentic-data-cloud) in April, launched it at Cloud Next as the "universal context engine" of its Agentic Data Cloud, and added [self-learning enrichment](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents) in October.

- **Sources:** it brings in context from BigQuery and Cloud Storage and from third-party platforms including **SAP, Salesforce Data360, ServiceNow, Workday and Palantir**. Unstructured sources include Workspace, GitHub, Confluence and SharePoint. The Cross-Cloud Lakehouse maps data held in other clouds.
- **Self-learning enrichment:** Gemini reads agent and user interaction traces, finds where agents struggled (ambiguous columns, ungrounded metrics, rephrased questions), and proposes fixes with sources and a confidence score. You set the threshold for automatic publishing; anything below it becomes a change request for a data steward.
- **Context sets:** governed subsets of the graph per domain or team, so "net revenue" can mean different things to Sales and Finance. Access is controlled through IAM.
- **Retrieval:** a hybrid search stack "built on Google Search innovation", with permission-aware results.
- **Portability:** context sets use the **Open Knowledge Format (OKF)**, so you can import and export them.

*What only Google has:* retrieval quality at search-engine scale and the most explicit learning loop from agent traces. It also offers a portable format for context.

### And Snowflake: Horizon Context

[Snowflake Horizon Context](https://docs.snowflake.com/en/user-guide/snowflake-horizon/horizon-context) deserves a mention. It is the governed context layer inside Horizon Catalog: metrics and relationships are defined once in *semantic views*, connectors bring in Tableau, Power BI, dbt, PostgreSQL and SQL Server, lineage comes in through OpenLineage, and governance is enforced **at the query engine** for people, BI tools and agents alike.

## Side by side

- **Anchored in:**
  - *Microsoft:* Microsoft 365 work data and Fabric.
  - *AWS:* AWS data stores, through the Glue catalog.
  - *Databricks:* the lakehouse and analytics work.
  - *Google:* BigQuery and Cloud Storage, plus cross-cloud.
- **How knowledge gets in:**
  - *Microsoft:* curated (Fabric ontologies, semantic models, business plugins) plus the work graph.
  - *AWS:* auto-discovery and query-log signals, plus formal ontologies (OWL/RDF).
  - *Databricks:* mostly *learned* from dashboards, queries and notebooks, plus a few modeled definitions.
  - *Google:* Gemini enrichment plus self-learning from agent traces.
- **Who decides which definition wins:**
  - *Microsoft:* plugin governance with inheritance.
  - *AWS:* curation policies, human review and evaluation tests.
  - *Databricks:* OntoRank (authority, certification, expertise, recency).
  - *Google:* confidence thresholds, change requests and context sets.
- **Reach into rivals:**
  - *Microsoft:* 350+ connectors; serves ChatGPT and Claude.
  - *AWS:* reads Unity Catalog and Snowflake (preview).
  - *Databricks:* reads Power BI models; serves Copilot, ChatGPT and Claude.
  - *Google:* reads SAP, Salesforce, ServiceNow, Workday and Palantir.
- **Delivery to agents:**
  - *Microsoft:* MCP and plugins.
  - *AWS:* MCP tools.
  - *Databricks:* Genie MCP.
  - *Google:* MCP and APIs.
- **Portability:**
  - *Microsoft:* IQ sharing of ontologies (preview).
  - *AWS:* OWL/RDF import.
  - *Databricks:* open semantics via SQL, APIs and MCP.
  - *Google:* OKF import and export.
- **Pricing:**
  - *Microsoft:* no new SKU; Foundry IQ is usage-based.
  - *AWS:* graphs free over AWS data services.
  - *Databricks and Google:* not stated in the announcements.

## What it means

**1. Every vendor anchors on the data it already holds.** Microsoft builds outwards from the work graph, Databricks and Snowflake from analytics semantics, AWS from its data stores, and Google from search and cross-cloud reach. Each layer is strongest where the vendor's own platform already has the data, and each one claims it can read the others. That is the [envelopment pattern](/posts/2026/12/ai-shopping-agents-platform-plays/) again: whoever holds the context graph becomes the place every agent has to go.

**2. "Learned versus modeled" is the real design difference.** Classic ontologies failed because people had to build and maintain them by hand. Databricks and Google now let agents *learn* most of the context and leave people to approve the parts that must be exact. AWS takes the formal route (OWL/RDF) with release discipline. Microsoft relies on the work graph, which nobody has to curate. The likely winners combine a small, owned set of exact definitions with a large learned long tail.

**3. Context is becoming the new lock-in, so portability matters now.** Models change every few months; a company's definitions and their history should not have to. Google's OKF and AWS's OWL/RDF import are the first signs of portable context, and MCP lets any agent query any of these layers. In a world of [two-tier models](/posts/2026/12/ai-stack-integration-two-years-on/), where you keep your context will matter more than which model you pick.

## What I would do

- **Expect to federate, not to pick one.** Work context (people, mail, meetings) and data context (metrics, lineage) will probably sit in different products. Decide which one is authoritative for which kind of knowledge.
- **Own the exact definitions yourself.** Keep certified KPIs, the glossary and ownership in a form you can export, whether that's a semantic layer, OWL or OKF. Let the vendor's learning fill in the long tail.
- **Test before you trust.** Build your own evaluation set from real questions, as BBVA did, and measure accuracy with and without each layer. Treat context changes like code releases.
- **Check permission propagation from end to end:** a user's identity has to flow through the agent into the context retrieval and the data query.
- **Insist on MCP delivery to agents from other vendors,** and on a clear export path. A context layer that only feeds its own vendor's agents is just a feature of that vendor's stack.

## References

- Microsoft, "[Introducing the new Microsoft IQ](https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/)", 17 November 2026; [Fabric IQ overview](https://learn.microsoft.com/en-us/fabric/iq/overview).
- Amazon, "[AWS Context now generally available with free graph creation](https://www.aboutamazon.com/news/aws/aws-context-launches-free-context-graph-creation)", 1 December 2026; [AWS Context features](https://aws.amazon.com/data/context/features/); InfoQ, "[AWS Context Goes Generally Available](https://www.infoq.com/news/2026/12/aws-context-ga/)", December 2026.
- Databricks, "[Announcing GA of Genie Ontology](https://www.databricks.com/blog/announcing-ga-genie-ontology)", 11 November 2026; "[What's new with Unity Catalog at Data + AI Summit 2026](https://www.databricks.com/blog/whats-new-unity-catalog-data-ai-summit-2026)", June 2026.
- Google Cloud, "[What's new in the Agentic Data Cloud](https://cloud.google.com/blog/products/data-analytics/whats-new-in-the-agentic-data-cloud)", 22 April 2026; "[Knowledge Catalog: self-learning context enrichment for AI agents](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents)", 22 October 2026.
- Snowflake, "[Horizon Context](https://docs.snowflake.com/en/user-guide/snowflake-horizon/horizon-context)" (documentation).
