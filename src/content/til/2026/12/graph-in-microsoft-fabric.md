---
title: "Graph in Microsoft Fabric: What It Is, How Agents Reach It, and Whether It Replaces Neo4j"
description: "Graph in Microsoft Fabric builds a GQL property graph from OneLake tables. How to use it, its documented limits and price, the four ways an agent can reach it over MCP, an honest comparison with Neo4j, and why NVIDIA Kumo Relational is a different kind of tool."
pubDate: 2026-12-18
tags: ["microsoft-fabric", "graph-database", "gql", "knowledge-graph", "neo4j", "mcp", "enterprise-context"]
draft: false
---

Today I learned that **Graph in Microsoft Fabric is an analytics graph, not an operational graph database.** It reads lakehouse tables, builds a read-optimised copy of them as a graph, and lets you query that copy in GQL. You cannot write to it with GQL. That one fact settles most of the "can it replace Neo4j?" question.

I looked at it for my [knowledge graphs series](/posts/2026/12/knowledge-graphs-for-agents/). Fabric IQ uses it as the place where multi-hop questions run. Everything below comes from Microsoft Learn, Neo4j and NVIDIA documentation, read on 18 December 2026. Vendor figures are the vendors' claims.

## What it is

A **graph model** is a Fabric item. You map **node types** and **edge types** to tables in OneLake (lakehouses and mirrored databases are the supported sources). Fabric then builds a [labeled property graph](https://learn.microsoft.com/en-us/fabric/graph/overview) on a scale-out, sharded engine. You query it in **GQL**, the ISO/IEC 39075 standard graph query language.

You don't build an ETL pipeline, but the data is still copied. According to [How graph works](https://learn.microsoft.com/en-us/fabric/graph/how-graph-works), when you save the model, Fabric reads the lakehouse tables and builds a read-optimised graph for traversal. That copy is the graph storage you pay for.

- **Status.** The public preview started rolling out on 1 October 2025 ([Fabric blog](https://blog.fabric.microsoft.com/en/blog/graph-in-microsoft-fabric)). At Build on 2 June 2026, Microsoft wrote: "We're announcing the general availability of graph in Fabric" ([Azure blog](https://azure.microsoft.com/en-us/blog/microsoft-build-2026-building-agentic-apps-with-microsoft-fabric-and-microsoft-databases/)). Natural language to GQL (NL2GQL) through a Fabric data agent is still in **preview**.
- **Tools.** The Query Builder is a visual, no-code explorer. The Code Editor is for GQL. A REST GQL Query API is there for programs.
- **Algorithms.** The overview says graph comes with built-in graph analytics algorithms. I could not find a list of them in the docs. Shortest path is available inside GQL (`ANY SHORTEST`), but named procedure calls (`CALL proc()`) are not supported.
- **Price.** There is no separate SKU. Load, refresh and queries use Fabric capacity units (CUs). Graph compute pauses after about 20 minutes idle. Graph storage has a **100 GB minimum**, billed at the OneLake Cache rate. The quickstart needs F2 or a trial.
- **Security.** Access is scoped to the workspace. Users outside the workspace cannot query the graph ([quickstart](https://learn.microsoft.com/en-us/fabric/graph/quickstart), [security](https://learn.microsoft.com/en-us/fabric/graph/security-overview)).

The [limitations page](https://learn.microsoft.com/en-us/fabric/graph/limitations) (updated 1 December 2026) has the numbers that matter:

- Up to about **2 billion graph elements** (nodes plus edges). Above that, Microsoft says to contact support.
- Loading a large graph can take several hours. Microsoft asks for a support ticket if one runs past 24 hours.
- **Incremental refresh only adds rows.** Updated and deleted source rows are not applied to the graph. Schema changes trigger a full reload.
- Query responses are cut off at 64 MB (intermediate results at 128 MB), with no continuation token. The Query API times out after 20 minutes.
- No writes: "Data Manipulation Language (DML) operations such as INSERT, UPDATE, and DELETE aren't supported through GQL". No DDL either.
- No `VECTOR` type, no export of query results, and no direct Power BI connection. `ALL SHORTEST` isn't supported, and the Explore UI path builder stops at eight hops.
- It is available in 36 regions, including North Europe, West Europe and Sweden Central.

## How to use it

1. In a workspace, create a **Graph model** item. Choose **Get data** and pick lakehouse tables from the OneLake catalog.
2. **Add nodes** and **Add edges**, mapping each one to a table and its key columns.
3. **Save.** Saving stores the model and loads the data in one step ([Manage data](https://learn.microsoft.com/en-us/fabric/graph/manage-data)). Add a **scheduled refresh** (by the minute, hourly, daily, weekly or monthly) in a shared workspace.
4. **Query** in the Code Editor. This example comes from the [tutorial](https://learn.microsoft.com/en-us/fabric/graph/tutorial-query-code-editor):

   ```gql
   MATCH (c:Customer)-[:purchases]->(o:`Order`)-[:`contains`]->(p:`Product`)
   FILTER c.fullName = 'Carla Adams'
   RETURN c.fullName, o, p.productName
   ```

5. **Visualise** results as a graph diagram or a table, and save them as read-only querysets.
6. **Call it from code** through the [GQL Query API](https://learn.microsoft.com/en-us/fabric/graph/gql-query-api): `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true` with `{"query": "..."}` and an Entra bearer token for `https://api.fabric.microsoft.com`. The API is **beta**, and Microsoft does not recommend it for production yet.
7. **Add it to a Fabric data agent** as a [graph source (preview)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-add-datasources). NL2GQL then writes the GQL for you. You cannot limit the agent to some node or edge types.
8. In **Fabric IQ**, the ontology treats graph as an optional execution layer for multi-hop, reachability and shortest-path questions. Instance data loads only if you opt in ([ontology overview](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview)).

## How agents reach it over MCP

There is **no Microsoft MCP server that exposes raw GQL** over a Fabric graph. You have three options, plus two look-alikes to avoid.

**1. A Fabric data agent as an MCP server** ([docs](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-mcp-server), preview). A published agent exposes one tool that takes a question. It needs a paid F2+ (or P1+) capacity. The listed source types are warehouse, lakehouse, Power BI semantic model, KQL database, mirrored database and ontology. **Graph isn't listed**, although graph is a preview source for data agents. So a graph behind this endpoint should work, but the docs don't say so. Also note Microsoft's warning: responses "might be sent outside of Fabric's compliance boundary or geographic region".

**2. The Fabric IQ ontology MCP endpoint** ([docs](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-use-ontology-mcp-server), preview). It answers in ontology terms, not in GQL. The URL may change, and service principals don't work yet.

**3. Your own small MCP server** around the GQL Query API. One `run_gql` tool is enough, and because GQL in Fabric cannot write, the tool is read-only by design. Here is a sketch. I ran it only against a mocked API, not a live graph:

```python
# Sketch only: an MCP tool over the Fabric GQL Query API (beta).
import os, requests
from azure.identity import DefaultAzureCredential
from mcp.server.mcpserver import MCPServer  # mcp SDK 2.x (1.x: mcp.server.fastmcp.FastMCP)

URL = (f"https://api.fabric.microsoft.com/v1/workspaces/{os.environ['WORKSPACE_ID']}"
       f"/graphModels/{os.environ['GRAPH_MODEL_ID']}/executeQuery?beta=true")
cred = DefaultAzureCredential()  # az login locally: runs as the signed-in user
mcp = MCPServer("fabric-graph")

@mcp.tool()
def run_gql(query: str) -> dict:
    """Run a read-only GQL query on the Fabric graph and return the result table."""
    token = cred.get_token("https://api.fabric.microsoft.com/.default").token
    headers = {"Authorization": f"Bearer {token}", "Accept": "application/json"}
    body = {"query": query}
    data = requests.post(URL, json=body, headers=headers, timeout=120).json()
    while data.get("result", {}).get("nextPage"):  # long query: poll with the token
        data = requests.post(URL, params={"continuationToken": data["result"]["nextPage"]},
                             json=body, headers=headers, timeout=120).json()
    return data

if __name__ == "__main__":
    mcp.run()
```

A shared, remote version needs an on-behalf-of token flow, so that each user's own Fabric permissions apply. Add a row `LIMIT` too, because of the 64 MB cut-off.

**Two look-alikes.** The [API for GraphQL MCP sample](https://learn.microsoft.com/en-us/fabric/data-engineering/api-graphql-local-model-context-protocol) is GraphQL, the web API language, not GQL. The [Fabric MCP Server](https://github.com/microsoft/mcp/tree/main/servers/Fabric.Mcp.Server) in microsoft/mcp covers Fabric's public APIs, item definitions and OneLake files. Its README doesn't mention GQL.

## Can it replace Neo4j?

Only for some jobs. Here is how they differ:

- **Language.** Fabric speaks GQL with partial [conformance](https://learn.microsoft.com/en-us/fabric/graph/gql-conformance). Neo4j says Cypher now supports most mandatory GQL features ([Neo4j](https://neo4j.com/docs/cypher-manual/current/appendix/gql-conformance/)). Simple `MATCH … RETURN` queries port across; anything larger needs rework.
- **Storage and writes.** Neo4j is a native, transactional graph database: you read and write the graph itself. Fabric rebuilds its graph from tables and cannot be written with GQL. Fresh data arrives only as fast as your refresh schedule.
- **Algorithms and vectors.** Neo4j Graph Data Science covers [centrality, community detection, similarity, path finding, embeddings and link prediction](https://neo4j.com/docs/graph-data-science/current/algorithms/). Neo4j has [vector indexes](https://neo4j.com/docs/cypher-manual/current/indexes/search-indexes/vector-indexes/); Fabric graph has no vector type.
- **Scale.** Neo4j's [Infinigraph](https://neo4j.com/blog/graph-database/infinigraph-is-generally-available/) (GA January 2026) shards properties across machines, and Neo4j claims workloads above 100 TB. It is self-managed only, [not on Aura](https://neo4j.com/docs/operations-manual/current/scalability/sharded-property-databases/overview/).
- **Agents.** Neo4j has an [official MCP server](https://neo4j.com/docs/mcp/current/) that runs Cypher reads and writes.
- **Deployment and cost.** Neo4j runs anywhere: [Community (GPLv3), Enterprise or Aura](https://neo4j.com/licensing/). Fabric graph runs only in Fabric, on capacity you may already pay for.

Neo4j also sells [Graph Intelligence for Microsoft Fabric](https://neo4j.com/blog/news/ga-graph-intelligence-microsoft-fabric/), a workload that moves OneLake data into Aura and runs algorithms such as PageRank and Louvain from Fabric. So the choice is not only "Fabric or Neo4j".

**Verdict.** Fabric graph can replace Neo4j for **analytical graphs over data already in OneLake**: fraud rings, supply-chain paths, dependency analysis and multi-hop context for Fabric agents, without another platform. Keep Neo4j for **graph applications that write**, for low-latency traversals at request time, for a large algorithm library, for vector-plus-graph retrieval, and for anything outside Azure.

## Kumo Relational is a different kind of tool

[NVIDIA Kumo Relational](/posts/2026/12/kumo-relational-foundation-model/) (formerly KumoRFM-2, [arXiv 2604.12596](https://arxiv.org/abs/2604.12596)) is not a graph database. It treats your tables as a graph **implicitly**: rows become nodes and keys become edges. It **predicts** what will happen (churn, demand, fraud), using a predictive query language (PQL). Fabric graph does the opposite: you model nodes and edges explicitly and ask what is connected. The two complement each other. Graph gives you paths and features, and Kumo gives you predictions. The code is Apache 2.0 and the [weights](https://huggingface.co/nvidia/Kumo-Relational) are OpenMDW 1.1 ([Hugging Face blog](https://huggingface.co/blog/nvidia/kumo-relational)).

Can Kumo read OneLake? **There is no documented connector.** The Kumo Relational client lists Snowflake, Databricks, Lakebase, PostgreSQL, DuckDB, SQLite and S3 ([NVIDIA docs](https://docs.nvidia.com/sdgm/client/llms.txt)). Kumo Engine adds GCS, BigQuery and local Parquet/CSV ([FAQ](https://docs.nvidia.com/sdgm/kumo-engine/faq/kumo-engine/data-graphs/what-types-of-data-can-kumo-ingest)). Reading Delta tables into pandas in a Fabric notebook and passing them in memory should work, but I haven't tested it.

## Scale, side by side

| | Fabric graph | Neo4j | Kumo Relational |
|---|---|---|---|
| What it is | Analytics graph engine built from OneLake tables | Native transactional graph database | Prediction model over related tables |
| Interface | GQL, Query Builder, NL2GQL (preview), REST (beta) | Cypher (most mandatory GQL), drivers, GDS | Python SDK / NIM, PQL |
| Writes | None through GQL; refresh from tables | Transactional (ACID) reads and writes | Reads tables; returns predictions |
| Scale (documented) | ~2 billion nodes plus edges; loads can take hours | Infinigraph sharding, 100 TB+ (vendor claim) | 500B+ rows (vendor claim); SDM inference on one GPU; client sends at most 10,000 context rows ([FAQ](https://docs.nvidia.com/sdgm/structured-data-models/faq/kumo-foundation-models/what-are-the-context-size-limits)) |
| Runs where | Fabric only (36 regions) | Anywhere, or Aura | Your GPU, NIM, Snowflake, Databricks |
| Agent access | Data agent MCP (graph undocumented), or your own wrapper | Official MCP server | Via your own tools (e.g. Auto-Ontology `predict`) |
| Licence / cost | Fabric CUs; 100 GB storage minimum | GPLv3 Community, commercial Enterprise/Aura | Apache 2.0 code, OpenMDW 1.1 weights; no public NIM price found |

Kumo Engine's [own benchmark](https://docs.nvidia.com/sdgm/kumo-engine/faq/kumo-engine/setup-infrastructure/how-does-kumo-engine-scale) processed 50 billion nodes and 175.5 billion edges on one machine. That is NVIDIA's test, not a capacity limit.

For where this fits among ontologies and document graphs, see the [vendor comparison](/posts/2026/12/knowledge-graphs-vendor-comparison/).

## What I'd do

1. Use Fabric graph when the data is already in OneLake and the questions are analytical and multi-hop. Check the 2-billion-element limit and the add-only incremental refresh first.
2. For agents today, put the graph behind a small `run_gql` MCP wrapper with user tokens. Test the data agent MCP path before you rely on it, because the docs don't cover graph there.
3. Keep Neo4j (or another operational graph database) for applications that write, need low latency, or run outside Fabric.
4. Treat Kumo as the prediction layer next to the graph, not as a replacement for it.

## References

- [What is graph in Microsoft Fabric?](https://learn.microsoft.com/en-us/fabric/graph/overview), Microsoft Learn, updated 1 Dec 2026
- [How graph in Microsoft Fabric works](https://learn.microsoft.com/en-us/fabric/graph/how-graph-works), Microsoft Learn, 2 Jun 2026
- [Current limitations of graph in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/graph/limitations), Microsoft Learn, updated 1 Dec 2026
- [Manage data in graph](https://learn.microsoft.com/en-us/fabric/graph/manage-data) and [GQL Query API reference](https://learn.microsoft.com/en-us/fabric/graph/gql-query-api), Microsoft Learn, Sep 2026
- [Introducing Graph in Microsoft Fabric](https://blog.fabric.microsoft.com/en/blog/graph-in-microsoft-fabric), Microsoft Fabric Blog, 9 Oct 2025
- [Microsoft Build 2026: Building agentic apps with Microsoft Fabric](https://azure.microsoft.com/en-us/blog/microsoft-build-2026-building-agentic-apps-with-microsoft-fabric-and-microsoft-databases/), Azure Blog, 2 Jun 2026
- [Graph-powered AI reasoning (Preview)](https://blog.fabric.microsoft.com/en/blog/graph-powered-ai-reasoning-preview), Microsoft Fabric Blog, 23 Mar 2026
- [Data agent as MCP server](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-mcp-server) and [Add a data source to a data agent](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-add-datasources), Microsoft Learn
- [Ontology overview](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview) and [Ontology MCP endpoint](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-use-ontology-mcp-server), Microsoft Learn
- [Microsoft Fabric MCP Server](https://github.com/microsoft/mcp/tree/main/servers/Fabric.Mcp.Server), GitHub
- [GQL conformance](https://neo4j.com/docs/cypher-manual/current/appendix/gql-conformance/), Neo4j Cypher Manual, 1 Jun 2026
- [Infinigraph is now generally available](https://neo4j.com/blog/graph-database/infinigraph-is-generally-available/), Neo4j, 27 Jan 2026
- [Neo4j Graph Intelligence for Microsoft Fabric GA](https://neo4j.com/blog/news/ga-graph-intelligence-microsoft-fabric/), Neo4j, 23 Oct 2025
- [Neo4j MCP](https://neo4j.com/docs/mcp/current/) and [Graph Data Science algorithms](https://neo4j.com/docs/graph-data-science/current/algorithms/), Neo4j docs
- [KumoRFM-2: Scaling Foundation Models for Relational Learning](https://arxiv.org/abs/2604.12596), arXiv, 14 Apr 2026
- [NVIDIA Kumo Relational](https://huggingface.co/blog/nvidia/kumo-relational), Hugging Face blog, 21 Oct 2026
