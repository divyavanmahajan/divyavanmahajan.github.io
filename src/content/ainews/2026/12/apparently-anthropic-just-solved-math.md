---
title: Apparently Anthropic Just Solved Math
description: >-
  This episode of The AI Daily Brief, a daily podcast and video about AI news,
  is mostly about one claim. On the evening of 7 December 2026, Levent Alpoge, a
  mathematician at Anthropic, posted on X that he and an unnamed colleague had
  resolved a gro...
pubDate: 2026-12-08T00:00:00.000Z
type: episode
tags:
  - policy-and-regulation
  - consumer-ai
  - anthropic
url: 'https://www.patreon.com/posts/177670482'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast and video about AI news, is mostly about one claim. On the evening of 7 December 2026, Levent Alpoge, a mathematician at Anthropic, posted on X that he and an unnamed colleague had resolved a group of major open problems in number theory, "heavily, heavily using Claude." The host (not named in the transcript) describes what Alpoge claimed and how people reacted. The host then covers what it would mean for cryptography, and asks whether it is a problem that such discoveries depend on lab employees having exclusive access to internal frontier models.

Before the main story, the episode runs through other headlines: the cancelled SpaceX–Tesla merger, AI policy disputes inside the White House, a bipartisan energy permitting bill, an industry initiative on agent interoperability, and personal AI agents launching in the EU.

- **Source video:** No URL was provided with the transcript. The episode is listed at aidailybrief.ai.

## Prerequisites

- **Basic number theory and the "open problem" culture in mathematics.** It helps to know what a conjecture is, and that prizes such as the Millennium Prize and the Fields Medal reward progress on famous unsolved problems.
- **Public-key cryptography.** Much modern encryption relies on number-theoretic problems that are believed to be hard for computers to solve, without that hardness being proven.
- **Formal proof assistants (Lean).** Proofs can be written as machine-checkable files.
- **Frontier AI lab structure.** Labs such as Anthropic and OpenAI run internal models that are more capable than, or not yet released as, their public products.
- **Context from earlier episodes.** The episode assumes you know about the AI-assisted results on Navier–Stokes and the Riemann hypothesis, the recent "cryptography scare," and the "Mythos" model rollout.

## Main Points

### Headlines: SpaceX–Tesla merger called off
- Regulatory filings on Monday said the special board committees were dissolved after failing to agree on terms, "including … with respect to valuation."
- Chad Anderson (Space Capital) pointed to regulatory risk. Possible issues include Tesla's business in China conflicting with SpaceX's status as a military contractor, and a Democrat-controlled Congress taking office.
- The more likely sticking point was valuation. Tesla shareholders reportedly wanted a roughly 20% premium, but the stock had already risen about 19% (to a peak of $429) after the talks were reported. On Monday it fell 10%.
- Fund manager Ross Gerber thinks talks could restart once prices normalize. He blamed Musk's public comments for driving up the price.
- Consequences: harder financing for SpaceX's announced $74B for data centers in Arizona and Texas, and uncertainty over Terrafab, a planned chip fab costing $119B in total ($55B for the first phase).

### Headlines: White House AI policy disarray
- Reporting by Leo Schwartz (The Information) describes factional infighting after Chief of Staff Susie Wiles left. Her real role appears to have been enforcing messaging discipline rather than setting technical policy.
- Cited symptoms:
  - Astra 6.2's release was delayed about a week.
  - Treasury Secretary Scott Bessent contradicted the President on export controls during the NVIDIA scandal.
  - White House Cyber Chief Sean Cairncross left.
- The cyber office has a leadership gap: nominee Kirsten Davies awaits Senate confirmation and Jay Clayton is filling in part-time. That office also manages the whitelist of firms that get early access to new AI models.
- One senior official said: "Who's in charge? … we're not sure, or no one."

### Headlines: Energy permitting bill and data-center scrutiny
- The bipartisan American Affordability and Jobs Act streamlines energy infrastructure permitting.
- It has something for each backer: oil and gas, clean energy, labor, and utilities (billing reform).
- Utilities must bill data-center developers for the extra infrastructure they need instead of spreading the cost across all customers.
- Rep. Jamie Raskin, incoming House Judiciary chair, opened a probe into SpaceX's and QTS's use of nondisclosure agreements with local officials on data-center deals.

### Headlines: Interoperable Context and EU agent launches
- NVIDIA, Microsoft, OpenAI and Notion launched "Interoperable Context." They committed to common standards for agent context: MCP, agents.md, agent skills, plugins and connectors.
- Notion's Ivan Zhao said agents now generate more data on Notion than humans do. The host welcomes anything that reduces lock-in.
- Meta's Muse agent is now available in the EU, except for features such as making calls and connecting bank accounts. It follows OpenAI's DOTS and Gemini's task mode. Meta says agent data is firewalled from its advertising systems.

### Background: Levent Alpoge and AI mathematics in 2026
- Alpoge has been central to AI-assisted mathematics over the past six months:
  - He worked with Tristan Buckmaster on Navier–Stokes, which OpenAI published first in September.
  - In late November he released what is currently believed to be a general proof of the Riemann hypothesis, after OpenAI's partial proof earlier that month.
- The host says that without AI involved, this work would have earned at least one Millennium Prize and made a Fields Medal near-certain.
- Work that was expected to take decades has been compressed into about three months.

### The claim: one definition unlocks number theory
- Alpoge listed results obtained with an anonymous colleague "heavily, heavily using Claude." The transcription garbles several names; the likely standard names are in brackets:
  1. ABC over number fields, uniform (the transcript's "optimal to force order" may be a transcription error)
  2. Roth (subspace)
  3. Effective Mordell (Shafarevich)
  4. Vojta (Bombieri–Lang)
  5. Effective Zilber–Pink for all mixed Shimura varieties
  6. A plausible candidate notion of "absolute Stuckey" (term unclear in the transcript)
  7. A new proof of ERH (Artin, Dedekind)
  8. Many corollaries in other areas
- In his words, the key was finding "the right definition, at which point everything was ready." He compared it to "finally being able to meet the integers for the first time."
- He expects this proof of the generalized Riemann hypothesis, rather than the first "hard-fought" one, to be "the one of the two that lasts."
- What he released was heavily redacted: the Lean files contain only the problem statements, not the proofs.

### How people explained and reacted to it
- Plain-English summaries:
  - The ABC conjecture has been open since 1985, and a 2012 proof of it is still disputed.
  - Effective Mordell would turn Faltings' 1983 finiteness result into a way to actually find the solutions.
  - Vojta's conjecture implies several of the other results.
- Reactions used extreme analogies. One compared it to curing cancer, Alzheimer's and diabetes with one idea. Another to "curing cancer, solving fusion, and cracking quantum gravity in the same weekend."
- Didi Das (Menlo Ventures) noted that partial progress on these problems has already earned five Fields Medals.
- The host admits to habitual skepticism about huge internet claims but, for the discussion, assumes the claims are true.

### What it means for cryptography
- Number theory was long seen as having no practical use until 20th-century cryptography came to depend on it to decide which problems are easy or hard to compute.
- The "right definition" may be a new mathematical primitive, which the host compares to the discovery of differentiation. It could let cryptographic security be proven outright instead of resting on hypotheses.
- On the recent cryptography scare, the host says AI did not get better at brute-force guessing. It found weaknesses that already existed in the schemes. The analogy: not a new way into one safe, but a master code for every safe of a given model.
- If schemes could be formally proven, many would turn out to be more vulnerable than believed in the short term. In the longer run, this would "basically solve cryptography."

### Experts on a reality that "feels unrecognizable"
- Fields medalist Jacob Zimmerman (as transcribed) said the Riemann results made him feel he "no longer [has] a career to go back to."
- His analogy is a wizard teleporting a telephone: what is frightening is not the telephone moving but your whole sense of reality breaking down. If AI can do this, it can probably do cryptography and nanotechnology as well.
- Cryptographer Michael Bentley said predicting 10 years ahead now feels like predicting 100.

### Human–AI "cyborgs" and the future of the field
- One view: this could end "I do proofs" as a profession while starting a golden age with "more progress in a decade than … in a century."
- Jan Kulveit (as transcribed) described Alpoge plus Claude as a "mathematical cyborg." In that framing, Alpoge is best at math combined with AI collaboration, not necessarily best at math without AI.
- On that view, many fields may go through a brief "cyborg period" of maximum human leverage, and AI safety efforts that shorten this period by automating domains are a strategic mistake.

### Concentration of power and access to internal models
- The central question: is Alpoge a once-in-a-generation talent, or would others do the same with the same access to internal models? People pointed out that Terence Tao is not producing comparable results.
- Critics (e.g., Vincent van der Meulen, Mainframe) warned that lab employees could dominate entire fields with exclusive models, sidelining everyone else.
- Others said the advantage is "infinite tokens": being able to spend something like $1M running a thousand agents for a week.
- Some readings of the strategy and its consequences:
  - Labs may shift from selling tokens (the inputs of intelligence) to selling the outputs of intelligence.
  - Morten Lund compared AI to oil: some nations will nationalize it, others will hand it to oligarchies, and some will be left behind.
  - Others argue that only open models can prevent the concentration of power.
- The host does not endorse the harsher descriptions of lab staff but shares the concern about concentration. They point back to the previous week's episode on Dwarkesh Patel's argument that labs should release their internal models, and say this is a consequential moment for AI regulation.

## Key Concepts

- **ABC conjecture:** A central open problem (since 1985) about how the additive and multiplicative structure of whole numbers relate. A 2012 claimed proof is still disputed.
- **Riemann hypothesis / Extended (Generalized) Riemann Hypothesis (ERH/GRH):** Conjectures about where the zeros of the zeta function and related L-functions lie, with deep consequences for how prime numbers are distributed.
- **Effective Mordell (Shafarevich):** A strengthening of Faltings' 1983 theorem that would not only show certain equations have finitely many rational solutions but also give a way to find them.
- **Vojta's conjecture (Bombieri–Lang):** A broad conjecture in Diophantine geometry that implies several other major conjectures, including ABC.
- **Roth / Subspace theorem:** Results about how well algebraic numbers can be approximated by rational numbers.
- **Zilber–Pink conjecture:** A conjecture about unlikely intersections in geometric settings such as mixed Shimura varieties.
- **"The right definition":** Alpoge's description of the single new concept whose discovery let the whole set of results follow.
- **Lean:** A formal proof assistant whose files can be machine-checked. Alpoge's release contained only the problem statements, not the proofs.
- **Mathematical cyborg / cyborg period:** A human-plus-AI team that beats both humans and AI alone, and the possibly brief era in which such teams dominate a field.
- **Internal vs. public models:** The capability gap between models used inside AI labs and those available to the public.
- **Selling outputs vs. inputs of intelligence:** The idea that labs may move from selling tokens to using those tokens themselves to produce discoveries and products.
- **Interoperable Context:** An industry initiative (NVIDIA, Microsoft, OpenAI, Notion) to standardize agent context formats such as MCP, agents.md, skills, plugins and connectors.

## Summary

The episode is about an Anthropic mathematician's casual post on X claiming that he and a colleague, working with Claude, resolved most of the major open conjectures in number theory, including ABC, effective Mordell, Vojta and a new proof of the generalized Riemann hypothesis. The breakthrough, he says, came from finding one key definition. The host takes the claims at face value for the discussion while noting that the proofs have not been released. If true, it would be a historic shift in mathematics, with direct consequences for cryptography: likely short-term vulnerabilities but the prospect of provable security afterward. The host's main point, though, is about power. Results like this seem to require lab-internal models and nearly unlimited compute, so the most consequential discoveries may go to whoever has access. That raises questions about fairness, national advantage, open models and regulation that the host thinks matter more than the problems people expected to be dealing with.
