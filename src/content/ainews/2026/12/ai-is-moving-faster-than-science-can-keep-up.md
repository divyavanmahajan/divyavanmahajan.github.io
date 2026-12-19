---
title: AI Is Moving Faster Than Science Can Keep Up
description: >-
  This episode of The AI Daily Brief, a daily podcast and video about AI news,
  has two parts. A short headlines segment comes first. The main episode then
  covers Claude Conjectures, a new Anthropic program. Anthropic is putting $100
  million in grant...
pubDate: 2026-12-18T00:00:00.000Z
type: episode
tags:
  - ai-for-science
  - ai-safety
  - anthropic
url: 'https://www.patreon.com/posts/178679305'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast and video about AI news, has two parts. A short headlines segment comes first. The main episode then covers **Claude Conjectures**, a new Anthropic program. Anthropic is putting $100 million in grants behind scientists who test biological hypotheses. Claude agents generated those hypotheses, mostly with an internal model that has not been released.

The host says the program matters for three reasons:
- It is one of the first large attempts to point faster AI research at a clear public good: biology and medicine.
- It raises worries about a few frontier labs gaining power over what science gets done.
- It tests whether the fast change already seen in coding and mathematics can happen in fields where real-world verification, not intelligence, is the main limit.

The host is not named in the transcript. Speakers quoted include Anthropic CEO Dario Amodei, Anthropic's head of life sciences (the surname is unclear in the transcript), Wired's Emily Mullin, and Sam Rodriguez of Edison Scientific.

**Source video:** No URL was provided with this transcript.

## Prerequisites

- **Basic molecular biology:** DNA, genes, codons (DNA read in groups of three letters), proteins, RNA, and CRISPR gene editing.
- **The scientific method:** the difference between forming a hypothesis and checking it with experiments ("wet-lab" work).
- **Frontier AI basics:** large language models, AI agents, multi-agent "swarms", and output tokens as a unit of compute and cost.
- **Recursive self-improvement (RSI):** the idea that AI systems speed up AI research itself, and the policy debate over limiting this.
- **Open-weight models:** models whose parameters are published for anyone to download and run.
- **US export controls:** the Commerce Department's entity list and the controls on selling advanced chips to China.

## Main Points

### Headlines: Meta's 2027 roadmap and its enterprise push with Muse
- A memo from Chief Product Officer Chris Cox, obtained by *The Information*, makes **Muse for Enterprise** a priority for the first half of 2027. It would be sold through Meta's new enterprise sales team and through partners Accenture, Deloitte and IBM.
- Whether personal agents can make money is still unclear. In November, SpaceX cut Grokbot usage limits after Elon Musk called its costs "unsustainably high relative to revenue." Meta's $20 tier allows 500 million Muse tokens per week, which looks like a large subsidy.
- Cox wants Meta to "train a model that puts us in the same class as today's leaders." That means more data center capacity, more complex safeguards, and AI devices beyond the Muse charm and smart glasses.

### Headlines: OpenAI's device is delayed and causing internal friction
- OpenAI's donut-shaped personal agent device has slipped from February to March or April at the earliest. The expected price is above $300. Sources blame supply chain complexity.
- Greg Brockman has asked for at least one enterprise use case, in line with OpenAI's wider shift toward enterprise sales.
- Reports describe a rift between the device team and the rest of OpenAI. The causes include overlapping work on generative UI, a slow and closed design process, and disagreements between Sam Altman and Jony Ive. Ive is said to have privately criticised ChatGPT's interface.

### Headlines: Mistral 5 and the Nemotron Coalition
- Mistral 5 comes in two sizes: **Flash** (422B parameters) and **Nano** (95B parameters).
  - Flash scored 40 on the Artificial Analysis Intelligence Index, one point behind DeepSeek v4.1 Flash. Among open models, only Kimi K3.1 (47) scored higher.
  - Nano performs about as well as Claude Haiku 5.5 and fits on a single H100.
- Both models came out of NVIDIA's **Nemotron Coalition** and use a shared pre-training run. This suggests a cheaper approach for Western labs: they share the cost of pre-training, then each applies its own post-training.
- Mistral called itself "#1 in sovereign AI." It released the models through a torrent link posted on X, a statement in favour of "freedom of inference" while Congress discusses identity checks for downloading model weights.

### Headlines: A wave of cyberattacks on government and finance
- The US State Department took systems offline. The Alberta government lost 500 GB of citizens' personal data. Citibank linked a 50-year low in unemployment claims to state websites being down because of attacks.
- Banks suspect a coordinated intelligence-gathering campaign against the US financial system, possibly by Chinese, North Korean or Russian state actors. PNC CEO Bill Demchak said, "I'm scared to death of this stuff." JPMorgan's CFO said the bank would spend whatever it takes on security.
- The Chinese embassy denied that state-sponsored hacking groups exist.

### Headlines: Lutnick's testimony on NVIDIA chip smuggling
- Commerce Secretary Howard Lutnick was questioned about how a chip smuggling ring operated without Commerce acting. Some argue he is more to blame than NVIDIA.
- His commitments included:
  - large fines for NVIDIA if it failed to vet customers;
  - charges "very soon" against a suspected spy, which the Attorney General said he knew nothing about;
  - a rule within weeks requiring location-tracking software on chips that "bricks" them if they reach China.
- He blamed other agencies, including Treasury Secretary Bessent and Ambassador Greer, for trading away a rule that would have closed the remote-access loophole. Further hearings are expected in January in the Senate Banking Committee and the House Judiciary Committee.

### Main episode: Claude Conjectures, the program and what it covers
- Dario Amodei describes biology as a field limited by pattern-spotting across huge datasets. He says AI has reached the point where it "can arrive at genuinely good ideas for scientific research." Claude agents produced tens of thousands of ideas, and the strongest were published as Claude Conjectures.
- Anthropic calls the project an experiment. It does not strongly expect the conjectures to be correct and is unsure the approach is right.
- **Funding:** $100M in total. Each successful applicant receives $120,000 in cash and $100,000 in Claude credits. Assessment starts in the new year.
- **Highlighted conjectures:**
  - organisms that read DNA in groups of 4, 8 or 16 rather than 3;
  - a new family of RNA-guided, CRISPR-like DNA-cutting enzymes;
  - a bacterium that rewrites parts of its own genome from stored templates;
  - a new family of smell receptors that may explain sharks' sense of smell;
  - an overlooked gene that is active in the human brain.
- Anthropic's head of life sciences says credit "belongs to whoever pursues this and turns one of these into something."

### The method: swarms of agents and "genome gazing"
- Swarms of agents worked through raw biological data with a simple, self-directed prompt: find "anything that looks novel, unusual, or unprecedented that would, if true, change our understanding of biology or provide us with a lead for a new tool."
- **Genome gazing:** the agents read raw DNA sequences directly, without specialist software. Recent models can often infer the structure, and sometimes the function, of the proteins a sequence encodes.
- The host argues the bigger story is the "meta-idea": a scalable, systematic way to generate the first step of scientific discovery.
- This responds to earlier criticism that labs focused on maths proofs and breaking cryptography instead of useful problems such as curing cancer.

### Capability scaling: the Model 7 jump
- Anthropic moved from Model 4 to Model 7 for the last four weeks of the project. Top-rated leads per billion output tokens rose about 10×. About 75% of the 270 curated conjectures, including all six highlighted untested discoveries, came after the switch.
- Across six models, top-rated leads per token rose roughly exponentially with capability, by about 50× in total. The yield also grows with the number of agents.
- **Benchmark (page 49 of the paper):** each team had 24 hours to search biological datasets on its own.
  - 1 Model 7 agent beat 100 Opus 5.5 agents.
  - 1 Model 7 agent nearly matched 30 Mythos 5.2 agents.
  - 10 Model 7 agents matched 100 Mythos 5.2 agents.
- Anthropic's head of life sciences says the agents now have "research taste," and that this is "unambiguous." He predicts "a renaissance in the history of science." He says the bottleneck is now experimental follow-through, including in drug development.

### Criticism 1: a funnel that is mostly noise
- **The funnel:**

  | Stage | Count |
  |---|---|
  | AI-generated leads | 2.3M |
  | Flagged as promising | 331K |
  | Sent for human review | 60K |
  | Reviewed by scientists | 2K |
  | Curated conjectures | 270 |
  | With preliminary wet-lab support | 4 |

  One critic called this "a 99.99% noise funnel dressed up as a scientific revolution."
- The host offers another reading. The huge number of possibilities is a new opportunity to design around, and the verification and testing problem is worth solving.

### Criticism 2: labs gaining control over science
- Critics worry that frontier labs' grant programs will distort what scientists work on. They argue for a strong counterweight: open science, open models, free exploration, and humans in control.
- One counterpoint is that scientists have always had to court funders. Critics reply that funders used to be varied, while now funding could concentrate around a few labs.
- **The internal-model gap:** a former Claude Science creator, now at Open Evidence, argued that sending validation out to underfunded labs while keeping Model 7 internal, and after filing patents on the best leads, turns scientists into "a bunch of hands." This echoes a Dwarkesh post arguing that a model too powerful for the public is too powerful for the labs too.
- The host flags a 2027 trend to watch: labs making money from the *outputs* of intelligence, such as patents, not only from the tokens.
- **Talent drain:** one student argued that the labs are now doing basic research and hiring the people top universities would have made professors. In their words, "Academia in its current form is done."

### Criticism 3: no "mathpocalypse" for biology (Sam Rodriguez, Edison Scientific)
- Rodriguez praises the work and says it was announced responsibly. His core argument is that language models remove intelligence as a bottleneck. In maths, intelligence is the *only* bottleneck, which is why decades-old problems are now falling quickly. Maths also offers almost unlimited reinforcement-learning data.
- Biology has **two bottlenecks: intelligence and verification.** More intelligence produces more and better hypotheses but does not speed up verification. "No one needs 500 plausible new drug targets for cancer. The thing we need is better drugs."
- **His predicted sequence:**
  1. Very fast progress in fields suited to computer-based (in silico) work, such as genomics, computational biology and biophysics. He expects most of Anthropic's conjectures to be "right-ish."
  2. Fairly fast progress over the next 2–3 years on non-computational problems that are quick to validate in experiments.
  3. Progress over 10–20 years on slow-to-validate problems, including drug development. This is very fast by historical standards but still takes decades.
- The key need is to **speed up the verification loop**. That involves AI but also hard operational and logistical problems. "Big science warehouses" or biology simulators alone will not solve it.

### Host's synthesis: why the speed of change matters
- The story brings together current debates: the labs' unusual power, set against the argument that curing disease is what counts, however it happens.
- It also raises the question of whether the transformation seen in coding and maths will spread to other fields. Rodriguez's view is that intelligence is the easier half of the problem.
- The host argues that the main question about AI and jobs is **speed**. Many people are more comfortable with society adapting and building new industries over 10–20 years than over 2–5 years. Natural blockers outside maths and coding could keep short-term disruption manageable.

## Key Concepts

- **Claude Conjectures:** Anthropic's catalogue of 270 curated, AI-generated biological hypotheses, backed by a $100M grant program for scientists to test them.
- **Genome gazing:** an agent reading raw DNA sequences directly, without specialist software, to find unusual patterns and infer protein structure or function.
- **Agent swarm:** many AI agents working in parallel on a broad, self-directed exploration task.
- **Model 7:** Anthropic's unreleased internal model. It produced about 10× more top-rated leads per token than its predecessor in this project.
- **Top-rated leads per billion output tokens:** Anthropic's efficiency measure for AI-driven discovery.
- **Research taste:** the ability to judge which ideas are worth pursuing. Anthropic says its newest agents now have it.
- **Verification bottleneck:** the limit that physical experiments place on scientific progress, which more intelligence does not remove.
- **In silico:** research done entirely by computer, such as genomics and computational biology, where AI can speed progress the most.
- **Mathpocalypse:** shorthand for AI suddenly solving many long-open maths problems. Rodriguez argues it will not happen in the same way for biology.
- **Recursive self-improvement (RSI):** AI speeding up its own research and development. Some propose policy "speed limits" on it.
- **Internal-model gap:** the difference between the models labs use internally and the ones they release to the public.
- **Nemotron Coalition:** an NVIDIA-led group of labs that share a pre-training run, with each member doing its own post-training.
- **Sovereign AI:** AI capability that a nation or region controls itself rather than depending on foreign providers. Mistral used this as its positioning.
- **Muse for Enterprise:** Meta's planned agent product for large companies.
- **Entity list:** the US Commerce Department's list of foreign organisations subject to export restrictions.

## Summary

Anthropic's Claude Conjectures program is a significant shift. AI is starting to produce credible, testable scientific hypotheses at a scale no human team could reach, and its output rises sharply with each model generation: one internal Model 7 agent beat 100 Opus 5.5 agents. The episode also makes clear that generating ideas is the easy part. Critics see a noisy funnel in which only four of 2.3 million leads have wet-lab support. They also worry that a few labs, holding back their best models and patenting the most promising leads, will decide what science gets done and pull talent away from universities. Sam Rodriguez argues that because biology is limited by verification as well as intelligence, there will be no sudden "mathpocalypse." Instead, progress will come in waves: fast in in silico fields such as genomics, slower for problems that are quick to test, and over decades for drug development. The host closes on speed of change as the central question about AI's impact. Natural verification bottlenecks outside coding and maths may stretch timelines to 10–20 years, which could give society time to adapt and keep disruption manageable.
