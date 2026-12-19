---
title: "KumoRFM-2 and NVIDIA Kumo Relational: Predicting From Your Database Without Training a Model"
description: "Kumo's relational foundation model, now NVIDIA Kumo Relational, treats a company's database as a graph and predicts churn, demand or fraud with no per-task training. How it works, what the claims and caveats are, how it pairs with an ontology, and how well it works with Databricks."
pubDate: 2026-12-18
author: "Divya van Mahajan"
categories: ["AI", "Enterprise Architecture"]
tags: ["ai-agents", "data-architecture", "machine-learning", "enterprise-context", "knowledge-management"]
series: "knowledge_graphs-002"
draft: false
linkedin: false
---

Most company data that matters for prediction sits in linked tables: customers, orders, products, payments. The usual way to predict from it is slow. A data scientist joins the tables, builds features by hand and trains one model per question. Kumo's idea is a pre-trained model that skips both steps. Co-founder Jure Leskovec put the premise in one line: "Database is not a document, it is a graph of relationships" ([PR Newswire](https://www.prnewswire.com/news-releases/kumo-launches-kumorfm-2-the-first-foundation-model-to-outperform-machine-learning-on-enterprise-data-scaling-to-500-billion-rows-302741975.html)).

*This is part of a three-part series: [Knowledge graphs for agents: three kinds of graph](/posts/2026/12/knowledge-graphs-for-agents/), [KumoRFM-2 and NVIDIA Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/) and [the vendor comparison](/posts/2026/12/knowledge-graphs-vendor-comparison/).*

## The relational graph

Take a small sales database with four tables:

- `customers(customer_id, segment, country)`
- `orders(order_id, customer_id, ordered_at, total)`
- `order_lines(order_id, product_id, qty)`
- `products(product_id, category)`

**The relational graph (also called the data graph).** Every row becomes a node: customer C17, order O9, product P3. Every key reference becomes an edge: O9 points to C17, and an order line points to P3. Orders carry timestamps, so the graph also has a time order. Nobody designs this graph; it falls out of the schema. A relational foundation model learns from the neighbourhood around a customer what usually happens next. Ask "how many orders will each customer place in the next 30 days?" and you get a number per customer. It does not know what you mean by an "active customer", only the patterns.

That makes it a different tool from an ontology. An ontology tells an agent what "active customer" or "revenue" means and how to calculate it. A relational model tells it what will probably happen next, per customer, product or account.

## What KumoRFM-2 is

**What it is.** Kumo published [KumoRFM-2](https://arxiv.org/abs/2604.12596) on 14 April 2026 as the next version of its pre-trained foundation model for relational data. In June, [Fortune reported](https://fortune.com/2026/06/03/nvidia-snaps-up-kumo-ai-in-latest-acquisition/), citing two sources, that NVIDIA had bought Kumo. NVIDIA declined to comment. The model now ships as **NVIDIA Kumo Relational**. NVIDIA's [model page](https://docs.nvidia.com/sdgm/structured-data-models/models/kumo-relational) cites the KumoRFM-2 paper, and kumo.ai now redirects to NVIDIA's documentation.

**How it works.** You describe the related tables and state the task in Predictive Query Language (PQL), for example `PREDICT COUNT(orders.*, 0, 30, days) FOR EACH users.user_id`. The model samples historical examples with known outcomes from your own data, seeing only data from before each cut-off date, and predicts in one forward pass. Under the hood, a network embeds each table's rows, a graph network passes them along the key relationships for a few hops, and attention over the examples produces the answer ([Hugging Face blog](https://huggingface.co/blog/nvidia/kumo-relational)). Version 2 can be fine-tuned and scales to billion-row data (paper).

**Outputs.** Predictions, probabilities, rankings or quantiles per entity: classification, regression, forecasting and temporal link prediction ([model card](https://build.nvidia.com/nvidia/kumo-relational/modelcard)).

**Claims and caveats.** Kumo and NVIDIA report results on 41 tasks across 15 databases (RelBench, SAP SALT, 4DBInfer). The paper says it beats supervised and other foundation-model approaches by up to 8%. These are vendor results, and another team claims a higher [RelBench leaderboard](https://star-project.stanford.edu/relbench/leaderboard/) score. NVIDIA states the limits itself: supervised models may win with lots of training data, and the signal must sit within a few hops.

**Licence and access.** The code is Apache 2.0. The [weights](https://huggingface.co/nvidia/Kumo-Relational) are under OpenMDW 1.1. You can run it in a GPU notebook or as an NVIDIA NIM under NVIDIA's licences. I found no public price.

## How it pairs with an ontology

The two work well together. Take the question "which customers are likely to stop buying next quarter, and how much revenue is at risk?" The ontology supplies the certified definition of churn (no order in 90 days) and the tables and joins. The agent turns that definition into a PQL query over the same tables and sends it to Kumo Relational, which returns a churn probability per customer. Revenue at risk then comes from the certified revenue metric.

NVIDIA has already wired the two together. Auto-Ontology's optional `predict` tool has a language model write the PQL from the ontology's tables and lets KumoRFM predict. It is off by default, and the README warns that table rows go to the Kumo endpoint. The [vendor comparison](/posts/2026/12/knowledge-graphs-vendor-comparison/) covers Auto-Ontology in detail.

## Databricks support

Support level: a connector, plus serving the model on Databricks Model Serving. In detail:

- **Unity Catalog:** Reads `catalog.schema` tables; converts metric views ([docs](https://docs.nvidia.com/sdgm/client/kumo-relational/user-guide/prepare-data/connect-data-sources/databricks))
- **SQL warehouse:** Yes, or a notebook's Spark session
- **Delta tables:** Read
- **Databricks Apps:** No
- **Marketplace / Partner Connect:** Not found
- **Databricks agents (Genie, Agent Framework):** No MCP server; call it from code ([client](https://docs.nvidia.com/sdgm/client/overview))
- **Authentication:** Notebook identity or workspace client; access tokens

Agents call it through code, not MCP, and Kumo's former Databricks native app pages now redirect to NVIDIA's documentation.

## What I would do

1. **Pick one use case with labelled history**, such as churn or demand, and compare Kumo Relational with your current model on your own data. Do not rely on leaderboards.
2. **Check that the signal sits within a few hops** of the entity you predict for. That is where NVIDIA says the model works best.
3. **Write the prediction target in your ontology first**, so "churn" in the PQL means the same as "churn" in your reports.
4. **Settle the licence and hosting** before production: the weights, the NIM and the NVIDIA licences differ, and I found no public price.
5. **Keep a supervised baseline** for tasks with lots of training data, where NVIDIA itself says a trained model may win.

## References

- Hudovernik et al., [KumoRFM-2: Scaling Foundation Models for Relational Learning](https://arxiv.org/abs/2604.12596), arXiv, 14 Apr 2026.
- Kumo, [Kumo Launches KumoRFM-2](https://www.prnewswire.com/news-releases/kumo-launches-kumorfm-2-the-first-foundation-model-to-outperform-machine-learning-on-enterprise-data-scaling-to-500-billion-rows-302741975.html), PR Newswire, 14 Apr 2026.
- Fortune, [Nvidia snaps up Kumo AI in latest acquisition](https://fortune.com/2026/06/03/nvidia-snaps-up-kumo-ai-in-latest-acquisition/), 3 Jun 2026.
- NVIDIA, [NVIDIA Kumo Relational Outperforms Supervised Machine Learning on Relational Data](https://huggingface.co/blog/nvidia/kumo-relational), Hugging Face blog, 21 Oct 2026.
- NVIDIA, [Kumo Relational model page](https://docs.nvidia.com/sdgm/structured-data-models/models/kumo-relational), [NIM model card](https://build.nvidia.com/nvidia/kumo-relational/modelcard), [Databricks connector](https://docs.nvidia.com/sdgm/client/kumo-relational/user-guide/prepare-data/connect-data-sources/databricks) and [weights](https://huggingface.co/nvidia/Kumo-Relational), accessed 18 Dec 2026.
