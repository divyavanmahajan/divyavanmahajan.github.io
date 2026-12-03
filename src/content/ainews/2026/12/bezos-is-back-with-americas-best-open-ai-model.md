---
title: Bezos Is Back With America’s Best Open AI Model
description: >-
  This episode of The AI Daily Brief, a daily podcast and video on AI news,
  covers Amazon's release of Ergo, an open-weights large language model. Jeff
  Bezos announced it himself, rather than Amazon CEO Andy Jassy or AWS CEO Matt
  Garman. The host ar...
pubDate: 2026-12-02T00:00:00.000Z
type: episode
tags:
  - open-weight-models
  - us-china
  - training-and-rl
  - nvidia
  - amazon
  - openai
url: 'https://www.patreon.com/posts/177065315'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast and video on AI news, covers Amazon's release of **Ergo**, an open-weights large language model. Jeff Bezos announced it himself, rather than Amazon CEO Andy Jassy or AWS CEO Matt Garman. The host argues that Ergo matters less for its raw performance than for what it says about enterprise demand. Enterprises increasingly want to fine-tune open base models so they can control cost and keep their data private. Ergo is now the strongest US open model, and it positions Amazon (alongside Microsoft) as a supplier for that demand.

Before the main story, an "extended headlines" section covers:
- the launch of Meta's Muse Charm AI device
- OpenAI's cash burn and fundraising troubles
- Google's plan to turn Search into a personal agent
- Jensen Huang's closed-door congressional testimony

The host is not named in the transcript. The transcript gives no source video URL, so no link is available.

## Prerequisites

- **Large language models (LLMs)** and the difference between **proprietary (closed) models** and **open-weights models**.
- **Mixture of experts (MoE)** design: total parameters versus parameters active per token.
- **Fine-tuning**: adapting a base model with an organisation's own data.
- **Hyperscalers and cloud business models**, especially AWS and its managed model service, Bedrock.
- **AI benchmarks**, such as the Artificial Analysis Intelligence Index and Terminal Bench, and cost-per-task comparisons.
- **AI accelerators**: GPUs, Google TPUs, Amazon Trainium, Cerebras.
- **US export controls** on advanced chips to China.

## Main Points

### 1. Meta's Muse Charm: the first big-tech standalone AI device
- Meta's Muse Charm is a small, Tamagotchi-like device. Mark Zuckerberg showed it as a prototype in September. Pre-orders are now open, and it is expected in stores by the end of the week.
- Hardware: a small screen, two cameras and a microphone for talking to Muse agents. It ships with 12 months of free Verizon coverage, so it works without a phone. The price is $299, and for now the only way to order it is to ask Muse to buy it.
- It is the first test of a standalone AI device from a major tech company. Many startups have launched such devices, but none outlasted the initial hype.
- Early reviews are mostly positive:
  - Bloomberg's Mark Gurman used it to order food, shop, book a haircut, handle email and more.
  - iJustine called it "everything Siri should have been."
- Doubts:
  - Investor Dan Guerin questions the $299 price and whether a device tied to personal Meta accounts can be expensed by business users.
  - Simon Smith expects sales to be better than critics assume.
- Commentators also asked why OpenAI's hardware project with Jony Ive, started about 18 months ago, has not appeared.

### 2. OpenAI's finances and fundraising pressure
- According to The Information, OpenAI told investors it expects to burn **$45B this year**, up from a $25B forecast, and lose another **$40B next year**. It expects about **$35B in revenue** this year and forecasts revenue will triple next year.
- A viral post by Shirley Lin argued that OpenAI's free users are now its biggest cost. The argument: Claude has won the paying customers, and Google can outlast everyone on compute. The host notes this debate dates back to fall 2025. Whether the user base is a burden or an asset depends on how well OpenAI can monetise it through ads and commerce.
- What is new is that funding appears to be drying up. The Financial Times reports:
  - OpenAI is raising **$20B at a $1.25T valuation**. The round was cut from a $30B target and the valuation trimmed from $1.4T.
  - The round is still struggling to close. One investor said Anthropic's IPO hurt OpenAI most.
  - A financial advisor reported zero client interest and "lots of arm twisting" of existing investors.
- The usual backers are constrained:
  - NVIDIA is caught up in scandal.
  - SoftBank warned that a $10B loan could be forced into early repayment because OpenAI's preferred shares have lost fair value.
  - Lenders discussed high-teens interest rates with SB Energy for a data-center deal involving OpenAI's "jalapeño" chips.

### 3. Google's roadmap to turn Search into a "personal knowledge agent"
- Business Insider reports that search chief Liz Reid shared a multi-year roadmap in October. It would turn Search into a proactive agent that combines a search engine, a chatbot and a personal agent, shifting from "primarily finding to also doing."
- The agent would need deep access to users' apps, data and preferences. Google sees this personal context, rather than search itself, as its main competitive advantage (moat).
- Context: Google missed on search revenue last quarter, and search volume fell at a 40% annualised pace in October. A new "Preferred Sources" feature for publishers does little if users' preferred source becomes an AI agent.
- The host's view: rebuilding the core product risks a backlash, but Google disrupting itself may be necessary to stay competitive.

### 4. Jensen Huang's congressional testimony
- **The session:** a 12-hour, closed-door interview with the House Foreign Affairs and China Select Committees.
- **Huang's prepared remarks:**
  - America must win the AI competition and should export the US AI stack as a global standard.
  - Export controls could give Huawei a protected home market.
  - Open models are an important pillar of US strategy, because "the freedom to build with AI should be broadly shared."
- **On the allegations:**
  - Huang denied knowingly selling restricted chips to customers that divert them, and denied sharing sensitive information with Alice Huang.
  - Reporter Ashley Gold called the statement "heavily lawyered."
- **Lawmakers' accounts:**
  - Huang had eight lawyers with him and often answered "I don't know" or "I don't remember."
  - Brian Mast called it "willful blindness."
  - Gregory Meeks said Huang now acknowledges under oath that some chips were diverted to China.
  - Ro Khanna said Vice President Vance urged NVIDIA's board to reinstate Huang. Khanna also said an administration official asked for a $25M contribution to Trump's ballroom shortly before the H200 export approval.
  - Huang talks with President Trump once or twice a quarter and has deleted messages from him, a practice he pledged to change.
- **Blame:** Huang pointed to General Counsel Tim Teeter as responsible for export compliance. Teeter testifies next.
- **Reactions:**
  - President Trump defended Huang.
  - Marco Rubio said possible chip smuggling is being investigated.
  - Commerce Secretary Lutnick withdrew from a Senate Banking hearing. Chair Tim Scott ordered Commerce to retain all records and added Undersecretary Jeffrey Kessler to the witness list.
  - The WSJ editorial board criticised government stakes in companies as "state capitalism." It also pointed out that Cantor Fitzgerald, now run by Lutnick's son, earns fees as banker to companies the government invests in.
- **More reporting:** The New York Times reports $800M in chip shipments to Megaspeed after it was added to NVIDIA's exclusion list. Huang's schedule listed a meeting with Alice Huang, described as Megaspeed chairwoman.
- **Next:** Huang returns Thursday for a public Senate Banking hearing.

### 5. Ergo: Amazon's surprise open model, announced by Bezos
- Bezos's announcement:
  - A **1.1-trillion-parameter mixture-of-experts model** with **55B active parameters per token**.
  - Users can fine-tune it, modify it and build it into commercial products.
  - It runs on users' own hardware or on Bedrock.
  - It ranks first or second among open models on benchmarks.
- Why it was a surprise:
  - Amazon's previous models, two generations of Nova, made little impact.
  - Amazon closed its AGI lab over the summer and laid off most of its AI researchers.
  - Most assumed Amazon would focus on infrastructure and get frontier exposure through its OpenAI and Anthropic investments.
- VP Peter DeSantis: Amazon spent the past year "reinventing our model building pipeline," and Ergo is the first result.
- Bezos's role is notable in itself. Earlier this year he returned to raise money for Project Prometheus, which applies AI to manufacturing.

### 6. Technical milestone and benchmark position
- Ergo is the first open model from a US developer to exceed **one trillion parameters**. For comparison:
  - US open models: Inkling (Thinking Machines Lab) has 952B, and Meta's Muse Spark Open has 816B.
  - Most open models have 500–600B. Exceptions are Kimi 3.1 Pro (2.8T) and Mimo V2.6 Pro (1T).
  - Pre-training at this scale needs a cluster larger than most labs have.
- **Artificial Analysis Intelligence Index: 38.**
  - 7 points ahead of Inkling 2 Small, the previous best US open model.
  - 24 ahead of NVIDIA's Nemotron 3.5.
  - 9 behind Kimi 3.1 Pro.
  - 6 ahead of DeepSeek V4.1 Flash and GLM 5.3.
- Top proprietary models score above 60. Ergo is roughly comparable to a six-month-old proprietary model such as GPT-5.6 Sol.
- Other results: **Terminal Bench 49%**, which is solid for an open model. It was decent but not stellar on AA Briefcase, a benchmark for automated white-collar work.
- **Cost per task: $1.67.** That compares with $3.68 for Kimi K3.1 Pro and $5.01 for GLM 5.3. However, GPT-6.2 Sol scores higher at $1.01 per task, so neither cost nor performance is likely to pull users away from proprietary models.

### 7. Early tester impressions
- The release was a surprise with no wide pre-testing, so the reviews are preliminary.
- Justin Schroeder (Standard Agents): reminiscent of models from 15 months ago, with low attention to detail on a Zen Garden game demo. It cost only 41 cents. His summary: "state of the art for US open models, but the bar is very low."
- Steve, an AI entrepreneur: a PCB design was comparable to Fable 5.2's at one-tenth the cost. "Super legit."
- Victor M. (Hugging Face): the model has no vision, and it tried hard to work around that by downloading an image-captioning model. Still "excellent and very refreshing."
- The host's read: early impressions suggest the benchmarks fairly reflect real-world behaviour.

### 8. Strategic meaning: Amazon as champion of US open source
- The point is not state-of-the-art performance. The US now has another competent open-weights model from a lab that may keep releasing them.
- Commentator views:
  - Ravish (Gamma): "your margin is my opportunity." If Amazon accepts thin inference margins, the rest of the stack loses margin.
  - Tomislav Marinovich: sovereign AI is accelerating, and NVIDIA released new models the same day.
  - Ryan Orhan: Bezos treats intelligence as a commodity.
  - Brian Jacobson contrasts Anthropic's and OpenAI's "AI is dangerous, pace the frontier" stance with Amazon's "go build whatever you want."
  - Nathan Lambert: the most reasonable path for US open weights is hyperscalers releasing strong models to support their cloud businesses.
  - Langarius: "Free model, paid compute. Old AWS playbook."

### 9. Hugging Face's State of Open Source (Fall 2026)
- Over **3 million open-weights models** and over **1 million datasets** are on Hugging Face.
- Open models trail the frontier by about **2–5 months** and cost much less. For example, GLM 5.2 costs about one-tenth of Fable 5.
- Open models are near the frontier on coding and agentic work; Kimi K3 is close to Fable 5 and GPT-5.6 Sol there. The gap is wider for newer capabilities such as advanced scientific research.
- Robotics datasets grew **15×** in a year and are now the second most common dataset type, after text generation and ahead of vision-language.

### 10. Trainium: Amazon's silicon story
- Ergo runs at **2,200 output tokens/sec** in turbo mode and **400 tokens/sec** in regular mode on Trainium 3. For comparison:
  - GPT-6.2 Sol fast mode on Cerebras: 750 tokens/sec.
  - Gemini 4 Neon at its highest effort setting: 84 tokens/sec.
- Ergo also shows for the first time that Trainium can train very large models.
- Bezos says Trainium 4 is on track for 10× the compute, 5× the memory bandwidth and 2× the memory capacity of Trainium 3. In his words, "People are a little sleeping on our silicon business."
- AWS CEO Matt Garman expects Trainium 4 servers to ship in the second half of next year.

### 11. Enterprise demand: fine-tuning, privacy and cost control
- Palantir's Alex Karp and Microsoft's Satya Nadella previously argued that companies should not trust the frontier labs. Enterprises are now acting on that.
- The WSJ CIO report describes companies training specialised models on their own data to improve performance and save money.
- So Ergo does not need to be state of the art. It needs to be **the best base model to fine-tune from**.
- AWS Chips VP Ron Diamant says customers want two things: private prompts and controlled costs. AWS believes an open-weights model from the cloud provider meets both.
- The host expects this to be a major battleground in 2027.

## Key Concepts

- **Ergo**: Amazon's new open-weights 1.1T-parameter mixture-of-experts model with 55B active parameters per token. It runs on Bedrock or the user's own hardware.
- **Open-weights model**: a model whose trained parameters are published, so anyone can download, fine-tune, modify and deploy it.
- **Mixture of experts (MoE)**: a design that activates only part of the model's parameters for each token, so a very large model can run with less compute.
- **Active parameters**: the subset of an MoE model's parameters used to process each token.
- **Fine-tuning**: further training a base model on an organisation's own data to specialise it, gain control and cut costs.
- **Data sovereignty / sovereign AI**: organisations or nations owning and controlling their AI models and data instead of relying on outside labs.
- **Artificial Analysis Intelligence Index**: a composite benchmark score used to compare models' general capability.
- **Terminal Bench**: a benchmark of model performance on command-line and terminal tasks.
- **AA Briefcase**: a benchmark measuring automated white-collar work.
- **Amazon Bedrock**: AWS's managed service for hosting and serving foundation models.
- **Trainium (3 / 4)**: Amazon's custom AI chips, now shown to handle both very large-model training and fast inference.
- **Muse Charm**: Meta's $299 standalone AI device with cellular connectivity for using Muse agents without a phone.
- **Personal knowledge agent**: Google's planned future for Search, a proactive agent that uses the user's apps and data to act for them.
- **Preferred Sources**: a Google feature that lets users choose news outlets to see more prominently.
- **Export controls / chip diversion**: US limits on advanced chip sales to China, and the alleged rerouting of NVIDIA chips around them via Megaspeed.
- **"Free model, paid compute"**: the strategy of giving models away to drive demand for a provider's cloud infrastructure.

## Summary

The host argues that Amazon's surprise release of Ergo, announced by Jeff Bezos, is significant less for raw capability than for strategy. Ergo is the first US open model over a trillion parameters and the strongest US open model by a clear margin. It is competitive with leading Chinese open models but still roughly six months behind the best proprietary systems on benchmarks and cost-effectiveness. Its real importance is that it fits a growing enterprise shift. Worried about token costs and about sending proprietary data to model labs, companies are fine-tuning open base models they can control. For that use, Ergo needs to be the best starting point, not the frontier leader. It also showcases Amazon's Trainium chips for both training and very fast inference, and follows the classic AWS approach of commoditising the model and selling the compute. The episode places this against a turbulent backdrop: Meta's first big-tech AI device, OpenAI's mounting losses and difficult fundraising, Google's plan to reinvent Search as a personal agent, and Jensen Huang's congressional scrutiny over chip diversion. The host closes by saying open models for enterprise will be a major battleground in 2027.
