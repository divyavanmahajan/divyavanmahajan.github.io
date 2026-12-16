---
title: The Next Big Shift in How We Use AI
description: >-
  This episode of The AI Daily Brief, a daily podcast and video about AI news,
  looks at how people's interaction with AI and agents is changing. The main
  story is OpenAI's newly released Skydive, a fast computer-use interface that
  you control by voi...
pubDate: 2026-12-15T00:00:00.000Z
type: episode
tags:
  - agents
  - ai-safety
  - openai
url: 'https://www.patreon.com/posts/178371256'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast and video about AI news, looks at how people's interaction with AI and agents is changing. The main story is OpenAI's newly released **Skydive**, a fast computer-use interface that you control by voice or text. Some people call it the closest thing yet to Jarvis, Tony Stark's AI assistant in *Iron Man*. Others say average users will never care about this kind of computer use. The host places Skydive inside a wider 2026 trend: knowledge workers are moving from doing tasks themselves to directing agents that do the tasks for them. The interfaces for directing agents are still taking shape. The episode also covers other personal-agent launches, such as Google's Gemini Agent, and a competition dispute between Meta and the agent startup Instinct.

A headlines segment comes first. It covers Dario Amodei being named *Time* Person of the Year, new AI-generated mathematical proofs from OpenAI and Anthropic, cloud outages and cyberattacks linked to AI-driven patching pressure, and SpaceX's plan to build a sound wall around a data center.

The host is not named in the transcript. The transcript has no source video link.

## Prerequisites

- **AI agents:** AI systems that carry out multi-step tasks for a user, as opposed to only answering questions.
- **Computer use:** an AI model that operates a computer through its normal graphical interface (clicking, typing, scrolling) instead of through APIs.
- **APIs and MCP (Model Context Protocol) servers:** structured ways for AI models to reach software services without going through the visual interface.
- **Frontier model releases in 2026:** the episode assumes you know OpenAI's GPT-6.3 Astra launch and its "persistence mode," covered in an earlier episode.
- **The "SaaSpocalypse" narrative:** the investor worry that AI will make much of today's software-as-a-service industry obsolete.
- **Basic cybersecurity terms:** patches, zero-day vulnerabilities and patch cadence.

## Main Points

### Headline: Dario Amodei named *Time* Person of the Year
- *Time* chose Anthropic CEO Dario Amodei. The pick reflects how Claude, Anthropic and the AI safety narrative shaped the discussion in 2026.
- The profile called him a paradox: a "reluctant businessman" running one of the fastest-growing companies, a tech mogul who dislikes tech moguls, and a scientist who warns that AI could cause human extinction. It also said he is "remaking the world without public consent."
- Former AI czar David Sacks claimed the choice was influenced by the effective altruism donor network. Follow-up interviews caused more controversy than the pick itself. Amodei said he did not know how many militaries outside the US Anthropic sells Claude to. He floated merging all AI companies into one as a regulatory measure, while admitting it might not be a great idea. He also said leaders such as Jensen Huang and Mark Zuckerberg underestimate AI safety and wrongly treat it as "just an engineering problem."
- The host concludes that the AI safety debate is getting more intense and that Amodei is one of the most influential people in the world.

### Headline: AI-generated mathematics accelerates
- OpenAI added 12 new proofs to its math repository. One is an extended Riemann hypothesis proof that is said to apply to every number field. It builds on a general Riemann hypothesis proof published last month by Anthropic researcher Levent Alpoge.
- Alpoge's proofs are now fully public. He said Claude helped him find the "right definition," and described the experience as like "being able to meet the integers for the first time."
- Professor Abhishek Saha (Queen Mary University of London) called Alpoge's proof a "superhuman tour" that is still "recognizably human." He said OpenAI's proof "reads like a psychedelic dream" and builds an "alien" mathematical theory.
- That theory, **tensor geometry**, appears across OpenAI's proofs this year. Mathematicians including Harry Stoltz (NYU) and Steven Strogatz (Cornell) describe it as elegant and possibly a grand unifying synthesis of number theory, matrix theory and quantum mechanics.
- Anders Sandberg called it the first time AI has escaped the "convex hull" of human mathematics. Bartosz Nesreki (University of Poznań) warned that we may soon have proofs no human fully understands.

### Headline: Outages and cyberattacks
- A Microsoft Azure outage hit Western Europe and South Asia. Microsoft blamed DNS. Indigo, an Indian airline, cancelled hundreds of flights.
- The host's alternative explanation is the faster pace of patching. Last week's Microsoft patch covered more than 1,500 critical vulnerabilities, including four zero-days. The December 2025 patch covered 57.
- In the past, organisations could leave systems unpatched for weeks or wait for off-hours. Now AI lets attackers scan for unpatched systems at massive scale, so patching has become a race against time.
- Woolworths, Australia's largest supermarket chain, was hit by a cyberattack. It disrupted supply chains, exposed data on 14 million customers and cost about $180 million in lost revenue.
- Before Prime Minister Albanese met AI leaders ahead of the G20, OpenAI said Chinese models are "significantly more compliant" and more likely to be used in cyberattacks. OpenAI pledged its frontier cyber models for defensive work in Australia. The host expects much more debate about open models in 2027.

### Headline: SpaceX's 64-foot data center wall
- SpaceX plans a 64-foot (about six-storey) sound wall around its Mississippi data center campus. That campus houses Colossus and Colossus 2.
- For comparison, the tallest section of the US–Mexico border wall is 30 feet and the Great Wall of China reaches 46 feet. The local mayor expects the wall to work by the end of January.
- Residents have complained about noise from on-site gas generators. SpaceX says the generators need no permits because they are "portable," which is still being litigated. One plaintiff called the noise "torture."

### 2026 was the year agents became real
- Many early promises of AI became real in 2026, above all agents.
- Knowledge workers are moving from doing work themselves to directing agents that do it for them.
- The interfaces for this new kind of direction are still emerging. Some see Skydive as the fullest expression of the new paradigm so far.

### What Skydive is and how it works
- Skydive combines OpenAI's recent work into one interface built on "true" computer use: the model clicks and types in the normal interface instead of using APIs or MCP servers. Users give instructions by voice or text.
- It delivers on the vision in OpenAI's September GPT-6 Astra launch video, where users talked to a computer projected on a wall and the AI carried out the tasks.
- Speed is the main change. OpenAI reports it is up to 17× faster than earlier computer-use modes, or 26× in fast mode, with a top speed of 210 clicks per second. For comparison, the StarCraft actions-per-minute world record is about 1,000 APM, or about 16 clicks per second.
- **Architecture change:**
  - *Before:* take a screenshot, send it to the model, receive an action, repeat about a dozen times per second.
  - *Skydive:* stream live video of the desktop to the model (new video understanding), which allows continuous actions and much lower latency. It also streams the user's voice (native audio understanding from GPT-6.3 Astra), which cuts response delay.
- **Caveats:**
  - It is still limited by slow websites and apps.
  - Video and audio are not retained, but safety systems keep transcripts.
  - Pro subscribers only.
  - It uses a lot of tokens.
  - Mac only at launch.

### Enthusiastic reactions
- Aidan Bai (Million.dev) called it "10x more exciting" than the GPT-6.3 Astra launch and asked whether synchronous computer use is finally solved.
- Others compared it directly to Jarvis. One analyst said it "basically killed typing." Their examples: it highlighted key areas of a sell-side chart in real time, traced an unsourced screenshot back to its original post, and checked a live earnings call against the previous quarter's call.
- Nicholas Bustamante (Microsoft) asked Skydive to clone Apple Notes using Claude Code. In 50 minutes with no supervision, it explored the app, wrote a spec, directed Claude Code, and tested and iterated until the clone could not be told apart from the original. He asked what this means for software engineers, and suggested that a "great rewrite" of all human-written software may be coming.

### Human-in-the-loop instead of full autonomy
- Dan Shipper (Every) noted that OpenAI is improving the *human-in-the-loop* experience rather than long asynchronous runs. Combined with GPT-6.3 Astra's persistence mode, OpenAI now has a "dual threat": a real-time collaborative agent plus a frontier model that can work alone for long periods.
- OpenAI president Greg Brockman called Skydive "a human-first way of working with technology."
- The host argues that designing for a human who directs the work differs from designing for a fully autonomous agent. Some work with long iteration cycles will stay autonomous. For most knowledge work, though, the host thinks instructing the agent in real time ("pacing around excitedly while talking") is the better fit. The aim is to "make everyone a Tony Stark."

### Skeptical reactions
- Critics mocked voice commands such as "scroll down" and "click that link" as worse than using a mouse.
- Signal suggested computer use may matter only for legacy systems and that lower latency is not a big deal.
- Ben DeFrancesco predicted that voice interfaces will go the way of VR headsets: exciting to enthusiasts, a flop with mainstream users.
- Analyst Max Weinbach struggled to find practical uses that were not already better served by an MCP server or a ChatGPT conversation. He found it somewhat easier for tedious tasks such as changing settings or design tweaks in a CMS.
- **Cost:** one user calculated that running it at demo speed would use up a $500 subscription's weekly allowance in 2.7 hours. After that, credits cost $1,200 per hour, or about $2.33 million a year at 40 hours a week. Creator Riley Brown said it "burns so many tokens."
- Analyst Zephyr expects this to be temporary. Within a year it could reach $20/month plans, probably through a smaller model and mobile versions.

### Power users vs. "normies"
- The host asks whether it matters if Skydive serves only power users. The AI gap between individuals and organisations is becoming a chasm. If some super-users produce the output of 100 or 1,000 people, building for them alone may be enough.
- Several people argued Apple should have built this. The host teased a 2027 prediction: a possible Apple–OpenAI merger.
- The host reads the wide split in opinion as a sign that Skydive may be significant. A real paradigm shift would not be understood by everyone at once.

### Google Gemini Agent
- Gemini Agent is by some counts Google's third attempt at a personal agent. Earlier attempts struggled because users were not ready, models were not good enough and token costs were too high.
- It completes tasks across Google's suite with native connectors. It can triage email, shop online and make calls for the user. It runs in its own virtual machine and is proactive, sending reminders and alerts.
- A week earlier, Google released **Gemini Agent Minis**: narrow, repeatable task agents, for example a morning calendar summary or a project status check.
- **Possible differentiators:**
  - Native Google Workspace context, especially if Google limits competitors' access.
  - Enterprise deployment under Google's existing governance and security tools.
- The labs are betting that the future is a core agent that spins other agents up and down. That model will eventually reach the enterprise, where Google's existing relationships with IT departments could help.
- Google's Josh Woodward described Gemini Agent as "one continuous thread," like texting a trusted assistant. This matches the host's "monothread" advocacy.

### Meta vs. Instinct: platform access as a competitive weapon
- Instinct, an early personal-agent startup known for working over iMessage, later added Signal, Telegram and WhatsApp. It launched an Android app on the same day Meta shut off WhatsApp messaging through its API.
- The UK competition watchdog opened an investigation and quickly ordered Meta to let rival agent companies access WhatsApp. It is still deciding whether competition law was broken and whether to fine Meta.
- Outside the UK, the WhatsApp restriction is still in effect.

### Conclusion: the UX experimentation stage
- Personal agents are in a user-experience experimentation stage. All the labs are betting on a core main-agent interaction and are now working out what to build around it.
- With Skydive, OpenAI uses its recent technical advances to offer something different while keeping the user firmly in control.

## Key Concepts

- **Skydive:** OpenAI's fast computer-use interface. It lets AI operate a Mac by clicking and typing in the normal interface, directed by the user's voice or text.
- **Computer use:** an AI model operating software through the graphical interface instead of through APIs or integrations.
- **Synchronous computer use:** real-time computer use where the human works alongside the AI as it acts, instead of handing off a task and waiting.
- **Screenshot loop vs. video streaming:** the old method sent repeated screenshots to the model for each action. Skydive streams live desktop video and audio for continuous, low-latency control.
- **Human-in-the-loop:** a design approach where the human actively directs and supervises the agent instead of the agent working fully on its own.
- **Persistence mode:** a GPT-6.3 Astra feature (covered in an earlier episode) that lets a persistent agent work alongside the user.
- **MCP (Model Context Protocol) server:** a structured integration that gives AI models direct access to a service. Skeptics see it as often better than visual computer use.
- **Personal agent:** a core AI assistant that handles tasks across a user's apps and services and can manage other agents.
- **Monothread:** an interaction model where all agent communication happens in one continuous conversation thread.
- **Gemini Agent / Gemini Agent Minis:** Google's general personal agent with native Workspace connectors, and its narrow, repeatable-task companions.
- **Tensor geometry:** a new mathematical theory produced by OpenAI's models across its 2026 proofs, described as "alien" but profound.
- **SaaSpocalypse:** the investor narrative that AI will make large parts of the software industry obsolete.
- **Patch cadence:** how often security patches are released and applied. It has risen sharply as AI speeds up vulnerability discovery and exploitation.

## Summary

The episode argues that 2026 is the year agents became real and that knowledge work is shifting from doing to directing. The open question is what the interface for that directing should look like. OpenAI's Skydive is one bold answer. It rebuilds computer use around live video and streaming audio so the AI can operate a computer up to 26 times faster than before, with the user giving instructions in real time. Unlike long-running autonomous agents, it focuses on keeping the human in control, making the user a "Tony Stark" with a Jarvis. Reactions are sharply split. Enthusiasts call it a new way to use computers. Skeptics see it as a power-user novelty that costs too much, adds little over API integrations, and holds no appeal for mainstream users. The host suggests that this split, together with the growing gap between AI power users and everyone else, hints that Skydive may matter. The host places it among other personal-agent moves, Google's Gemini Agent and Meta's attempt to restrict WhatsApp access, and concludes that the labs agree on a core-agent model and are now competing over the user experience built around it.
