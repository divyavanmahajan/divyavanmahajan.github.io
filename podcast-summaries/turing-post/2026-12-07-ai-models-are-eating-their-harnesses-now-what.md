---
title: "AI Models Are Eating Their Harnesses. Now What?"
date: 2026-12-07
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/ai_models_are_eating_their_harnesses_now_what"
youtube: "https://www.youtube.com/watch?v=pEHfZUrahGc"
duration_min: 29
hosts: ["Ksenia Se"]
guests: []
description: "As models improve, harness parts that compensate for model weaknesses become removable, but runtime, permissions, state and recovery infrastructure grow more important."
tags: ["ai-harness", "agents", "agent-engineering", "evaluations", "context-management"]
source_transcript: "turing-post/episodes/2026/12/2026-12-07-ai-models-are-eating-their-harnesses-now-what.md"
draft: false
---

## Thesis

Ksenia Se draws on talks from AI Engineer NYC to argue that the debate over whether harnesses are dead misses a distinction. Scaffolding that compensates for model weaknesses can be removed as models improve. The infrastructure that executes work, enforces permissions, preserves state and recovers from failure becomes more demanding as agents take on longer, more autonomous tasks.

## Key points

- **A harness can be tiny.** Se walks through The Focus AI's "smallest coding agent," about 25 lines that give a model a Bash tool and loop over its tool calls. She defines the harness as the software that manages a model's execution, tools, context and interactions with the outside world.
- **Runtime versus context orchestration.** Citing Jediah Katz, Se separates the runtime (execution, environment, state) from context orchestration (what the model sees and which tools it gets). She warns that careless context compaction can turn "probably caused" into a false conclusion.
- **Removing scaffolding.** Cursor cut parts of its system prompt by roughly 66%, including instructions encouraging sub-agent use, because post-trained models delegate better on their own. NormAI and Blackstone found through expert-labeled evals that simpler agentic approaches could outperform earlier deterministic scaffolding.
- **Long-running work is about state, not continuous thinking.** Aman Singh of Arca described agents that register interest in events such as an ACH payment arriving. Aparna Dhinakaran of Arize described artifacts that survive sandbox failures.
- **Authority lives outside the model.** In Anthropic's trade-break example, a deterministic hook requires human approval before an amendment is applied. Philipp Schmid of Google DeepMind described proxies that keep real credentials out of agent sandboxes.
- **Measure the harness tax.** Katz cited UC Berkeley and Apple/EPFL studies in which more sophisticated harnesses did not necessarily score significantly better but could cost substantially more. Katz also tracks temporary behavioural corrections so they can be removed later. Se closes by asking how much of the harness models should be allowed to change, and who decides.

## Quotes

> "A long-running task does not require the model to be thinking continuously. It requires a system to preserve the work and resume it when something happens." — Ksenia Se

> "Harness engineering includes knowing when to delete things." — Ksenia Se
