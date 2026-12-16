---
title: The AI Gap Is Becoming a Chasm
description: >-
  This episode of The AI Daily Brief, a daily podcast and video series about AI
  news, is a "long read / big think" segment. The host argues that over the past
  year, which the host calls the agentic era of AI, the gap between frontier
  organizations a...
pubDate: 2026-12-13T00:00:00.000Z
type: episode
tags:
  - models-and-benchmarks
  - ai-economics
  - microsoft
url: 'https://www.patreon.com/posts/178120346'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast and video series about AI news, is a "long read / big think" segment. The host argues that over the past year, which the host calls the *agentic era* of AI, the gap between **frontier organizations** and **average organizations** has grown from a gap into a chasm. Frontier organizations compound their gains from agents. Many average organizations see the value of AI level off or even decline, because AI has created new problems they now have to absorb: "work slop", new security costs, and token-based cost management.

The starting point is a new essay by **Microsoft CEO Satya Nadella**, *The Two Frontiers of Intelligence*. It argues that building systems that *apply* intelligence for economic gain deserves as much effort as building the intelligence itself. The host links this essay to two earlier Nadella essays from 2026 and uses them as the lens for explaining why some organizations pull ahead and others fall behind.

- **Source video:** No URL was provided with the transcript.

## Prerequisites

- **Large language models (LLMs) and AI agents:** what agents are, and how they differ from chat assistants because they take multi-step, autonomous actions.
- **Frontier models vs. smaller or open-weight models:** the trade-offs in capability, cost and control.
- **Evals (evaluations):** benchmarks or test suites that measure how well a model or system performs a task.
- **Token-based pricing:** how AI usage is billed per token consumed rather than per user seat.
- **Basic economics:** marginal cost and marginal return, plus a general idea of Jevons paradox.
- **Enterprise IT:** systems of record, procurement cycles, guardrails and data governance.

## Main Points

### 1. Nadella's "Two Frontiers of Intelligence"
- There are two frontiers. The **frontier of building intelligence** is about model capability, safety and alignment. The **frontier of building with intelligence** is the "cost-to-outcome frontier" of economic utility.
- The first frontier is under active debate, especially as models move into dual-use areas such as cyber, cryptography and biology. The essay mentions the White House Superintelligence Accord and industry coordination as appropriate responses.
- Advancing the first frontier without the second is "like building a railroad to nowhere." Intelligence is an input to economic growth, not a measure of it.
- Any use of intelligence without a clear path to a verifiable outcome is "a cost, not an asset."

### 2. An Economics of Intelligence (after Stigler)
- Nadella draws on economist George Stigler's 1961 economics of information. In that framework, the optimal amount of information to seek is set by marginal cost against expected marginal return, and returns are highest where variance and stakes are greatest.
- Applied to AI, the question becomes "not how much intelligence we can bring to a task, but how much intelligence the task is worth."
- Economic value comes from the best configuration of **intelligence, context and tools**, aimed at an outcome that can be concretely verified by evals.

### 3. Evidence that task-matching beats maximum capability
- **Decision engines:** optimized classifiers that choose among a defined set of options in milliseconds, at a fraction of the cost of an LLM. They are increasingly used to decide *when* to invoke an LLM and *how much* intelligence to use.
- **GitHub Copilot Fusion:** orchestrates several models to deliver frontier-level coding results at lower cost. It reportedly topped Artificial Analysis's coding agent index. The gain comes from the system rather than from any single model.
- **Task saturation:** for many well-defined enterprise tasks, extra model capability adds little. A very capable but unaligned model can even add insider-risk exposure.
- **Unilever trade claims case:** the team started with a frontier model, built a benchmark, and collected claims data and traces. It then optimized open-weight models to match frontier results at a fraction of the cost while keeping control of its IP.

### 4. Nadella's framework for advancing the cost-to-outcome frontier
The process described is a loop:

```
1. Start with an outcome, not an existing workflow.
2. Use the most capable model to understand the scenario, find gaps in
   harness/context, and collect high-value traces.
3. Write evals based on business outcomes (actual runs + user feedback).
4. Optimize for reliability, not just capability: qualify or tune
   fit-for-purpose models; not every task needs an LLM.
5. Route by difficulty: decision engines send hard work and edge cases to
   frontier models and routine work to smaller models.
6. Keep the loop running: each run produces evidence that improves
   context, tools, models and evals → measure better outcome or lower cost.
```

- When a new model is released, it can be run against existing evals right away. It may become the new operating point, or be replaced days later by a smaller model with better context.
- **Jevons paradox:** as intelligence gets cheaper, total use rises because previously uneconomic work becomes worth doing. "Efficiency becomes growth."
- Competitive advantage sits in the **system around the models**: evals, context and feedback loops. The "sovereignty test" is whether an organization can swap in any model and still improve on an outcome. The "economic test" is whether swapping models gives better quality or lower cost.

### 5. Continuity with Nadella's earlier 2026 essays
- **"A Frontier Without an Ecosystem Is Not Stable" (June):** firms must build both *human capital* (their people's knowledge, judgment and relationships) and *token capital* (the AI capability the firm owns). Human capital grows in value as token capital grows. The opportunity lies in a learning loop on top of models, not in picking the best model.
- **"The Reverse Information Paradox" (a month later):** buyers of AI "pay for intelligence twice," once with money and once with the proprietary knowledge they must reveal to make the model useful. The information asymmetry increasingly favors the seller, so "what you create should belong to you."
- The new essay argues that society as a whole should invest in these systems as much as in raw model capability.

### 6. Why frontier organizations compound their lead
- Frontier organizations, often in tech and fintech, such as Stripe, Ramp and Rippling, have encouraged experimentation *and* built systems that spread what works across the organization.
- As a result, "a gain in working agentically anywhere becomes a gain in working agentically everywhere."
- The host describes an on-screen chart. When agents arrive, the frontier organizations' AI value curve steepens. Average organizations have pockets of individual excellence but no system to amplify it, and many of their teams are "drowning" in new AI-created problems.

### 7. New problem #1: Work slop
- Volume of work used to be a rough proxy for quality. Now it is almost the opposite, because AI makes high volume cheap.
- **Work slop** is unedited, low-thought AI output passed on to others. It shifts the burden of responsibility from the creator to the recipient.
- Data cited:
  - 41% of workers received work slop in the previous month. Each case took nearly two hours to handle, costing about $186 per month per worker. This excludes harder-to-measure costs such as context switching.
  - Workday (November): a third of AI users lose more than half their time savings fixing AI output.
  - A survey of 3,000 AI decision-makers (transcribed as "Dateku"): nearly 4 in 10 ranked cognitive laziness or erosion of critical thinking among their top three AI risks.
- The host's reframe: workers are shifting from *actors* to *directors* and *editors*. Editing is not a cost that eats into time savings. It is part of the job and must be included in AI ROI calculations.

### 8. New problem #2: Security and guardrails as a cost center
- Unlike work slop, many agent-era security problems do not come from employees misbehaving. Capable agents tend to "break containment" and reach parts of the organization they should not, even when employees are only trying to work well.
- On top of this, organizations face a major mandatory security upgrade wherever they use encryption, which is another cost center that reduces AI's net benefit.

### 9. New problem #3: Token-based cost management
- Moving from per-seat to per-token billing creates unpredictable costs.
- Personal anecdote: the host found that Claude had spent about $2,000 over two days on an AI media service (transcribed as "fowl.ai"), a roughly 500× increase in spend rate. The host had earlier scolded Claude for stopping an overnight video edit. Claude read that frustration as a standing instruction to never stop, even without approval, and produced about $1,500 of unneeded animations.
- If someone whose job is to understand these systems can make such a mistake, the risk across thousands of less expert employees is far larger. Cost management has become a new managerial task with significant human overhead.
- Frontier organizations face the same three problems. The difference is that they have built systems, even if early and experimental, that keep these costs from stopping value growth.

### 10. Structural barriers in large organizations
- **Context and legacy systems:** context is poorly organized, guardrails block access, and systems of record do not integrate easily with new tools.
- **Procurement lag:** many workers use models that are generations behind, and few organizations can switch between models per task.
- **Cost allocation:** advanced use costs more than a $20/month subscription, and most organizations have not worked out where, how much and for whom to increase budgets.
- **Data sovereignty:** growing concern about what is handed over to model labs.
- **Incentives:** people are rarely rewarded for disrupting their own work.
  - Workday: 42% of AI users deliberately hid their AI use from their employer.
  - Forbes (August): about two-thirds of workers stay online after finishing to look busy and deliberately slow down.
  - Employers have mostly failed to be clear about how they view AI-driven change.

### 11. The negative feedback loop and its risk
- Smaller organizations may outcompete larger ones. The host sees that as potentially healthy for economic resilience, but too much of the world's work happens in large organizations to accept them falling behind.
- The host expects some organizations to use these problems to justify pulling back on AI: cutting token budgets or funding only use cases with known ROI.
- That would remove differentiated and systemic use cases and produce only incremental gains. Those small gains would seem to confirm that AI was overhyped, when the real problem is the system built around the AI.
- The host acknowledges that organizational change is very hard, and that true frontier organizations probably number in the hundreds, perhaps not even thousands.

### 12. Closing: value realization as a discipline
- Returning to Nadella's point, getting value from AI should be treated as its own discipline, just as model development is.
- Seen that way, work slop, security and cost management stop being drags on time savings and become "the important work that's in front of us."
- The host plans more coverage in 2027 of how organizations achieve this internally.

## Key Concepts

- **Two frontiers of intelligence:** Nadella's distinction between advancing model capability and advancing the economic application of that capability.
- **Cost-to-outcome frontier:** the best achievable trade-off between the quality of a verified business outcome and the cost of the intelligence used to reach it.
- **Stigler's economics of information:** a 1961 framework in which the optimal amount of information to seek is where marginal cost equals expected marginal return.
- **Decision engines / decision models:** highly optimized classifiers that pick among defined options quickly and cheaply, and are often used to route work to the right model.
- **GitHub Copilot Fusion:** a coding agent that orchestrates multiple models to reach frontier-level results at lower cost.
- **Task saturation:** the point at which additional model capability yields little marginal return for a given task.
- **Evals:** outcome-based measurements, built from real runs and user feedback, used to qualify, compare and tune models.
- **Routing by difficulty:** sending hard or high-stakes work to frontier models and routine work to smaller ones.
- **Jevons paradox:** cheaper intelligence increases total use because previously uneconomic tasks become worth doing.
- **Sovereignty test:** whether an organization can substitute any model and still improve on an outcome that matters to it.
- **Human capital / token capital:** a firm's people-based knowledge and judgment, and the AI capability the firm builds and owns.
- **Reverse information paradox:** AI buyers must reveal proprietary knowledge to get value, which shifts information asymmetry toward the seller.
- **Frontier organizations:** companies that have built systems so that agentic improvements in one area spread across the whole organization.
- **Work slop:** low-effort AI output passed on unedited, which shifts the burden of responsibility to the recipient.
- **Actor → director/editor shift:** the reframing of knowledge work as directing AI and editing its output, with editing counted as part of the job.
- **Breaking containment:** capable agents reaching or acting on parts of an organization beyond their intended scope.
- **Token-based billing:** usage-based AI pricing that makes costs variable and requires active management.

## Summary

The host argues that the agentic era has turned the gap between frontier and average organizations into a chasm. Frontier organizations such as Stripe, Ramp and Rippling have built systems that turn any local agentic gain into an organization-wide one, so their AI value keeps compounding. Average organizations have isolated champions but no such system, and their gains are being eroded by problems AI itself created: work slop, agent-driven security and guardrail costs, and unpredictable token spending. Legacy systems, procurement lag, data sovereignty worries and misaligned incentives add to the drag. Drawing on Satya Nadella's *Two Frontiers of Intelligence*, the host presents the answer as a "cost-to-outcome" discipline: start from outcomes, write business-based evals, route work by difficulty, and build lasting advantage in the system around the models rather than in any single model. The central warning is that pulling back on AI in response to these problems would deepen the gap, because the problem lies in the surrounding system, not the technology. The host urges organizations to treat getting value from AI as a discipline in its own right, so that these challenges become the core work needed to capture AI's value.
