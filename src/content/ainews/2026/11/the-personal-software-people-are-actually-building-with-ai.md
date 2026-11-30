---
title: The Personal Software People Are Actually Building With AI
description: >-
  This episode of The AI Daily Brief, a daily podcast about AI news, looks at
  whether people are using AI to build their own custom or personal software,
  and what they are building. The host traces how the story changed between
  roughly September 202...
pubDate: 2026-11-29T00:00:00.000Z
type: episode
tags:
  - agents
  - ai-coding
url: 'https://www.patreon.com/posts/176706279'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast about AI news, looks at whether people are using AI to build their own custom or personal software, and what they are building. The host traces how the story changed between roughly September 2025 and April 2026:

- **Pessimism:** the MIT report said 95% of enterprise generative AI pilots were failing, which fed talk of an AI bubble.
- **The agent boom:** Opus 4.5 and OpenClaw arrived, and the personal-agent era began.
- **The "SaaS-pocalypse":** markets cut the value of traditional SaaS vendors on the idea that anyone could now build their own software.

That idea faded, but it has come back over the last six to eight weeks, now backed by real examples from individuals and small teams. The host uses Nicholas Sherrier's "Butler vs. Gardener" framework and 14 real-world cases to argue three things:

- Personal, single-user software tends to stick.
- Shared software built the same way runs into maintenance, data-integrity and security problems.
- The most valuable custom software works less like traditional applications and more like an advanced interface for managing agents.

**Source video:** No URL was provided.

## Prerequisites

- **AI coding agents and harnesses:** A general idea of tools like Claude Code, Codex and OpenClaw that let users build and run software through natural-language instructions.
- **SaaS business models:** How subscription software vendors (Salesforce, HubSpot, Attio) price and deliver products, and why their pricing power matters to investors.
- **CRM systems:** What customer relationship management software does: tracking contacts, deals, pipeline stages and history.
- **Agent tool use:** The basic loop where a model decides on an action, calls a tool, waits for the result and reads it back.
- **Model Context Protocol (MCP) and APIs:** How agents connect to outside software.
- **Basic software maintenance:** Ideas like a source of truth, pull requests, code review, documentation and authentication.

## Main Points

### 1. The custom-software story returns, with real examples

- After the SaaS-pocalypse faded, people remembered that most companies don't want to maintain their own CRM on top of their main business. Still, the "build your own" idea never fully went away.
- Dan Shipper (Every) reported that "everyone at Every is making their own tools," for example a thumbnail designer built by the design and marketing teams.
- Commenters were skeptical. One said every team building its own tools means every team now has a backlog. Another said building the MVP is easy but maintenance still takes developer hours.
- Dan Tao (Atlassian) sees a similar trend but calls most of these tools *disposable*. He expects them to coexist with long-lived tools rather than replace them.
- Some examples are complex. Claire Vo (How I AI) shared a custom podcast studio with an end-to-end agentic producer and eval-backed agents that tune performance and cost at every creative step.

### 2. The framework: Butler agents vs. Gardener agents

- Nicholas Sherrier (Notion) argues that two kinds of agent look alike on the surface (loops with tools working toward a goal) but are different. Ali Spittel summed up the confusion: "I really don't want to use your agent. I want to use my agent to use your thing."
- **Butlers** serve one person. They remember that person's preferences and are one-player by nature, which makes them useful and easier to build. OpenClaw, GrokBot, Muse, Duet and Dot are examples of generalist butlers.
- **Gardeners** tend a shared space that outlives the people working in it, such as a codebase, a CRM or a company brain.
- **The test:** if a person leaves the company and the agent goes with them, it's a butler. If it stays, it's a gardener.

| Dimension | Butler | Gardener |
|---|---|---|
| Answers to | One person | A shared space |
| When the person leaves | Leaves with them | Stays |
| Remembers | Personal preferences | Institutional memory |
| Time horizon | The task | Long-term upkeep |
| Maintained by | An individual | A team |
| Feels like paying for | Labor | Outcomes for your data |

- Don't force one into the other's role: "A butler might notice a weed, but I don't think it will take responsibility for the weeding." The model is the **pull request**. The butler proposes a change, and the shared system's own process decides whether to accept it.
- In the examples, butler-style personal software has stuck far better than gardener-style software that other people came to depend on.

### 3. Examples of personal ("audience of one") software

- **Peter Yang** replaced a $200/year YouTube research subscription with a Chrome extension that Claude built in about five minutes. It only has to work for him.
- **Zara Zhang** built tools for bulk meeting transcription, receipt renaming, desktop cleanup, and a lock-screen generator for Japanese flashcards, with more than 60 more ideas queued. Her principle: the workflows "just need to work for me." She is working through her whole workload systematically rather than chasing one idea.
- **Alex Shartsis** built a personal CRM that is really a tuned instance of Claude Desktop connected to Gmail, Calendar, Grain and Stripe. It produces follow-up lists, campaign lists and a Monday meeting summary.
- Because each has one user, it only has to stay useful to that one person.

### 4. CRMs are the most commonly rebuilt software

- Six of the 14 cases the host reviewed were in some way rebuilds of a CRM.
- The reasoning: everyone in business manages contacts, and general-purpose CRMs need a lot of customization and learning before they deliver value. Some people would rather design a CRM for themselves from scratch than learn someone else's system.
- The problem: Sherrier lists the CRM as a classic *garden*, so a personal CRM can quickly turn into a shared system.
- **Julian** (a small training center in France) built his own CRM after agencies quoted €50–100k with a six-month minimum. It covers telephony, SMS/WhatsApp, bank reconciliation, invoicing for government-funded courses and role permissions.
- **Josh Lohman** (agency owner) left Attio after its MCP connection failed and its API lacked commands he needed, which left his agents "handcuffed." He built "Pipeline," a Kanban board on Supabase. Every hour his agents read email, Slack, meetings and calendar and move deals on their own. He canceled Attio and his whole team now uses Pipeline.

### 5. Failure mode: latency from putting the model in every action

- **Chris Scott** built a personal CRM that worked and looked good, but he stopped using it. The AI wasn't the problem. Every interaction went through the model and took 30–45 seconds or more.
- Logging one conversation took six model-and-tool round trips: find the contact, check for duplicates, write the row, update the last-touch date, recalculate the next touch, and stamp the record.
- Typing a note into a CRM field takes about four seconds and keeps the user's attention on the task. A 45-second wait is long enough to check email and forget the call you were about to make.
- "Every time the work got done correctly, but every time the cost was the thing I was in the middle of." He is now trying to make the system more efficient.

### 6. Failure mode: costs move rather than disappear

- **Curative** built a replacement CRM over a couple of months and gave notice on a Salesforce contract worth about $600,000/year, as part of a plan to cut SaaS spending by about 80%.
- Over the same period, its Anthropic bill grew by roughly 600%, and it took on a new cost: the time spent maintaining the system. CEO Fred Turner called maintenance one of the hardest parts.
- Legal obligations around personal and sensitive data don't go away when Salesforce does. They move from the vendor back into the company.

### 7. Failure mode: a butler forced to act like a gardener

- Many problems appeared when a tool someone built for themselves was shared and now had to be maintained for group use.
- When Josh Lohman's team adopted Pipeline, three problems appeared:
  1. Two sources of truth, so deals moved to a new stage would sometimes snap back.
  2. No stage history, so past months' numbers were lost.
  3. Another user's agent generated about 500 sales tasks that had to be deleted by hand.
- **Joe Carlson (CloudQuery)** handled the transition well. His personal repo of Claude skills (social, SEO analysis, a brand-voice file) "accidentally became internal tooling" when coworkers asked to use it. He started running it as a full product, with an owner, PR review and documentation. In effect, he built the infrastructure that turns a butler into a gardener.

### 8. Failure mode: security

- A researcher at METR vibe-coded an agent-orchestration app, ran it on a personal cloud instance and made it public.
- A fail-open vulnerability silently turned off authentication. An attacker took the model API key and used roughly 600,000 in donated credits over three weeks without anyone noticing.
- METR now requires an additional security review before anyone deploys an app publicly.

### 9. Green flags: when to try building custom software

- **You are the only user.** This is much safer, with less risk of unintended consequences.
- **You want to use your own agent.** Vendors increasingly control how users' agents interact with their products, and many people would rather use their own agents than be pushed onto the vendor's. The host expects this to become a growing reason to build.
- **It's one step up from an existing Claude Code or Codex workflow.** The Every thumbnail tool and the How I AI studio do things content creators already do in Claude Code or Codex, but a custom interface improves the process in a meaningful way.

### 10. The "monothread" paradigm and why a UX layer helps

- Claude Code's new Projects feature differs from older projects, which were folders of sessions with shared context and files.
- In the new model, everything runs from one managed thread. The user talks mainly to a **coordinator agent** that manages dozens, hundreds or thousands of sub-agents across separate threads, without switching session windows. The host describes planning three episodes at once this way.
- He sees this as a major upgrade and likely the standard way to work with agents. But for repeated, regular work such as thumbnail review, the "just talk to me" coordinator experience may leave value on the table, which a purpose-built interface can capture.

### 11. Lessons and best practices

For personal tools:
- Don't put the model in every action.
- Have a standard process for testing how new model updates change your custom software's behavior.

For shared (gardener-style) tools, treat them as managed products with higher shared standards, not as disposable software. They need:
- An owner
- A review process before changes ship
- Documentation so others can use and modify them
- Sources of truth with history, to resolve discrepancies
- Security and governance reviews

### 12. Where this nets out

- Moving away from the "AI will replace all SaaS" story was correct. Most companies face too much overhead, maintenance, risk and work unrelated to their core business. Whether the *ability* to build changes SaaS pricing is a separate question, but SaaS as a category will last a long time.
- Even so, the host expects a "flowering" of custom-software experiments by individuals and small teams, whether small companies or small teams inside larger organizations.
- The valuable custom software looks more like **an advanced interface for agents** than traditional software. Agents do the work underneath, and the software is a better system for managing them.
- It will often appear around repeated workflows that default harnesses (Claude Code, Codex) don't fit well, and when someone wants to share a workflow they've tuned with their team.
- The host's own example: he runs the animation and B-roll pipeline for the new *How We Got Here* podcast alone. When editors join, a custom-built home where everyone works with the same agent from their own vantage point may be easier than a shared cloud harness.

## Key Concepts

- **SaaS-pocalypse:** The Wall Street story, from late 2025 into 2026, that AI-built software would erode traditional SaaS vendors' value and pricing power.
- **Butler agent:** An agent that serves one person, remembers their preferences, focuses on tasks, and leaves when that person leaves.
- **Gardener agent:** An agent that tends a shared space (codebase, CRM, company brain), keeps institutional memory, and stays when individuals leave.
- **The departure test:** Sherrier's heuristic. If the agent leaves with the person it's a butler; if it stays it's a gardener.
- **Pull-request model:** The butler proposes changes and the shared system's own review process decides whether to accept them.
- **Disposable / ephemeral tools:** Single-purpose tools built for a specific need and then dropped (Dan Tao's description).
- **Audience of one:** Software that only has to work for its creator, which greatly lowers the bar for being useful.
- **Model-in-every-action latency:** Slowness caused by sending every step through model decision-and-tool round trips, which made Chris Scott abandon his personal CRM.
- **Two sources of truth:** A data-integrity problem where conflicting records cause state to revert, as in Pipeline's deals snapping back.
- **Fail-open vulnerability:** A security flaw where a failure disables protection (here, authentication) instead of blocking access.
- **Monothread paradigm:** Claude Code's new Projects model, where one coordinator agent manages many sub-agent threads from a single conversation.
- **Coordinator agent:** The main agent in the monothread model that keeps parallel workstreams separate and brings them back on request.
- **MCP (Model Context Protocol):** A connection standard that lets agents use outside software. Its failure in Attio prompted Josh Lohman's rebuild.
- **OpenClaw:** The open personal-agent project credited with starting the personal-agent era.

## Summary

The episode argues that "AI will let everyone replace their SaaS" was wrong, but "people will build their own software with AI" is coming true in a narrower and more interesting way. Using Nicholas Sherrier's split between butler agents (serving one person) and gardener agents (tending shared spaces), the host shows from 14 cases, six of them CRM rebuilds, that personal "audience of one" tools tend to stick, while trouble starts when a personal tool becomes shared infrastructure. The problems include conflicting sources of truth, lost history, runaway agents, costs moving to AI vendors and to maintenance, data-compliance duties coming back in-house, and security holes. Practical lessons: keep the model out of every action, test personal tools against model updates, and run shared tools as real products with an owner, review, documentation, a source of truth with history, and security governance. SaaS will endure, but the host expects a wave of custom-software experiments by individuals and small teams. The software that delivers the most value is best seen as an advanced interface for managing agents around repeated workflows, often built so one person can share a tuned agent workflow with colleagues.
