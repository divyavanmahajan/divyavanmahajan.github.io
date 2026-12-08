---
title: AI Reignites the Fight Over Who Controls Encryption
description: >-
  This episode of The AI Daily Brief (a daily AI news podcast and video series;
  the host is not named in the transcript) covers a renewed fight over who
  controls encryption. AI models are making attacks on cryptographic systems
  cheaper to run. That ...
pubDate: 2026-12-07T00:00:00.000Z
type: episode
tags:
  - infrastructure-and-chips
  - open-weight-models
  - nvidia
  - openai
  - anthropic
url: 'https://www.patreon.com/posts/177552244'
draft: false
---
## Overview

This episode of **The AI Daily Brief** (a daily AI news podcast and video series; the host is not named in the transcript) covers a renewed fight over who controls encryption. AI models are making attacks on cryptographic systems cheaper to run. That has prompted the U.S. Government, and the NSA in particular, to try to restrict AI-driven cryptographic research. The host frames this as an echo of the post-World War II period and the 1990s "crypto wars," when governments tried to keep strong encryption out of private hands. The question now is whether encryption is a government tool of war and intelligence or a technology for everyone.

A "Headlines" segment comes before the main topic. It covers Google's Gemini 4 Neon momentum, OpenAI's shift to a revenue focus, federal deadlines for AI safety auditors, and NVIDIA's growing governance and national-security scandal.

**Source video:** No URL was provided with this transcript.

## Prerequisites

- **Public-key cryptography basics:** modern encryption depends on math problems that can be solved in principle but cost far too much computation to attack in practice.
- **Elliptic curve cryptography (ECC):** the family of schemes used by Bitcoin and much of the internet.
- **Post-quantum cryptography (PQC):** NIST's newer standards, built to resist quantum attacks. The labs say these are unaffected by the new findings.
- **Frontier AI labs and open-weights models:** the difference between closed models from OpenAI, Anthropic and Google and publicly released open-source or open-weights models.
- **U.S. Constitutional concepts:** the First Amendment, the state action doctrine and legal standing.
- **Corporate finance terms:** the SEC 10-Q filing and "material weakness" in internal controls.
- **Context from earlier episodes:** the NSA's warning from the previous week about AI and cryptography, and the ongoing Jensen Huang / Megaspeed hearings.

## Main Points

### Headlines: Google's resurgence with Gemini 4 Neon

- *The Information* reports booming business adoption of Gemini 4 Neon, with Replit and Rippling building it into internal workflows.
- Neon is not the largest model in the lineup. It is cited as Google's first proof that it can train a frontier coding model, and it costs a fraction of what larger models cost.
- Replit president Michele Catasta made Neon the default across finance, marketing and sales, calling it a "Swiss army knife."
- Sundar Pichai's reported metrics:
  - Neon crossed 100 trillion cumulative API tokens, 50% faster than any prior Google model.
  - Antigravity daily active users are up more than 60%.
  - Google AI Ultra paid subscriptions have more than doubled.
  - Gemini app usage is at an all-time high.
- David Heinemeier Hansson valued his $200/month Gemini Ultra subscription at "at least a million dollars." He said Neon gets more done in a month than four or five programmers in a year.

### Headlines: OpenAI pivots to revenue ahead of an IPO

- A memo from President Greg Brockman tells staff to prioritise near-term revenue growth over user growth.
- The background is a Wall Street Journal report that revenue has been roughly flat at a ~$50B annual run rate for two months.
- The new "North Star" is **time-discounted revenue**, meaning the present value of future revenue. In practice this favours customers with high lifetime value.
- Proxy metrics such as weekly active users are being dropped because they "require a second step to turn into revenue."
- The host links this to the idea that OpenAI's roughly one billion free users have become a cost problem, because agentic models are expensive to serve. Observers are watching for a next frontier model (speculatively "GPT-6.3").

### Headlines: Federal AI safety auditor deadlines

- The six labs that signed the White House accord agreed with the administration's AI task force to:
  - hire external auditors by **December 31**;
  - stand up internal safety-monitoring teams by year-end;
  - publish technical safety roadmaps (cybersecurity, bio-risk) by year-end;
  - hold internal board safety committee meetings by **January 31**.
- The process works by agreement rather than formal rulemaking. There is no deadline for publishing audit reports.
- Only Anthropic and OpenAI have announced auditor contracts.
- Apollo Research's Alex Meinke said OpenAI limited the assessment to "one part of one model's training." OpenAI's Rune replied that this part is the entire RL training lineage of the frontier model.
- The host's read: there are few qualified auditors, so those who exist have the leverage to push labs for more access, which he sees as probably a good thing.

### Headlines: NVIDIA's missed SEC filing and the Jensen Huang hearings

- NVIDIA missed its 10-Q deadline. It cited **material weaknesses** in internal controls over financial reporting, tied to the independent investigation into Jensen Huang and Megaspeed and to a failure to "set an appropriate tone at the top."
- NVIDIA says no misstatement has occurred. It concedes that one would not have been detected, and says the controls section of its 2025 annual report should no longer be relied on. The stock fell 7.8%.
- The released transcript of Huang's closed-door hearing:
  - contains "I do not recall" 138 times and "I don't know" 122 times;
  - confirms Huang held an active security clearance during his contacts with Alice Huang;
  - discloses that the President personally negotiated a revenue-share on H200 sales to China (Trump asked for 50%, Huang countered with 15%, they settled at 25%), structured as an export-license fee.
- Further hearings are scheduled: a classified House Intelligence session, and an open hearing for Commerce Secretary Howard Lutnick.
  - Senator Tim Scott questioned whether Huang should remain CEO.
  - Attorney General Todd Blanche called NVIDIA a "cooperative partner" and said the DOJ has no evidence that NVIDIA itself broke criminal law.

### Historical framing: Government control of encryption

- After World War II, governments including the U.S. and Britain tried to keep advanced encryption a state tool for war and intelligence.
- That fight became public in the 1990s around Phil Zimmermann's PGP and the "crypto wars." Legal and market pressure eventually moved encryption into the private sector.
- The host hears echoes of that era in how intelligence agencies are responding now. An upcoming *How We Got Here* episode will cover this history.

### Three camps after the latest cryptography announcements

1. **The chaos-thrivers:** people stoking fear.
2. **The big labs:** trying to correct and calm the message.
3. **The government and NSA:** either taking responsible charge of the situation, or using it to reclaim power, or both.

### The OpenAI–Anthropic joint statement

- Both labs "separately found weaknesses in some of the cryptography that protects the internet" while testing unreleased models, and disclosed them to the government.
- The weaknesses "are in the underlying mathematics and have always existed." They do not affect NIST's post-quantum standards and are not an immediate public threat.
- The host's explanation: what changed is not that an unsolvable problem became solvable. It is that **the cost to solve** these problems has dropped quickly.
- The labs endorse the NSA's call to speed up post-quantum migration. They are moving their own migrations from several years out to **H1 2027**, with critical systems finishing earlier.
- The disclosure is unrelated to Anthropic's recent paper on a quantum vulnerability in lattice cryptography.
- The labs argue that testing should continue: "Systems earn trust by surviving repeated attempts to break them."

### Shafi Goldwasser's case for continuing research

- The Turing Award-winning cryptographer argued that slowing research does not make anyone safer, because adversaries will not stop.
- "Confidence in cryptography must not rest on the absence of attacks, but on the ability of cryptographic systems to withstand rigorous scrutiny."
- She urged a distinction between being careful about **disclosing** discoveries and slowing **discovery itself**. The host notes this distinction could get lost in the current climate of fear.

### The government moves to take control

- **Sam Altman** (on the a16z podcast) expects the government to decide where and how the work is done, and "who sees what when." He called this a decision the government "correctly" gets to make.
- **Axios** reported:
  - Anthropic, OpenAI and, to a lesser extent, Google told the NSA and the Center for AI Standards and Innovation (CAISI) that progress on the relevant math was much faster than expected.
  - They have not broken encryption, but believe they plausibly could with enough compute.
  - The administration asked the labs to pause this work; it is unclear whether all of them did.
  - The NSA rushed out its warning for fear that China could steal the attacks.
  - The NSA quietly scrutinises, and sometimes slows, unreleased models. Axios called this "like a secret regulatory regime," and several models have been rejected or pulled back.
- **Reuters** reported that the NSA is considering:
  - security clearances for sensitive research;
  - mandatory review of significant findings;
  - limits on distributing capable models.
  - Clearance requirements could shut out the labs' many foreign-national researchers.

### Criticism: Secret regulation and the open-weights argument

- Mackenzie Arnold (LawAI): "I personally prefer my regulatory regimes unsecret."
- Peter Van Valkenburgh (Coin Center):
  - Secret regulation is "naked power" rather than law.
  - Researchers found their AI tools suddenly stopped working for certain tasks.
  - When the government acts through private companies, the **state action doctrine** and **standing** requirements make First Amendment challenges harder. He compares this to political debanking.
  - Open-weights models keep the direct relationship between the individual and the Constitution intact.

### Game theory: Frontier acceleration vs. an open-source crackdown

- Andrew Curran's scenario: open source is roughly **6–12 months behind** the frontier. A well-resourced nation-state could already be ahead of the labs.
- He sees two options for protecting financial systems:
  1. **Accelerate the frontier**, possibly with defense or government funding, to build hardened systems before open source catches up.
  2. **A coordinated global crackdown on open source**, freezing it at roughly Q3 2026 frontier capability. This would need cooperation from other countries, including China.
- His view is that the outcome must tip one way or the other by **summer 2027**.
- Rep. Thomas Massie's view: AI has surfaced government backdoors he tried to ban 11 years ago, and stopping disclosure is "just buying time."
- The host's position: two things can be true at once. The government may be genuinely concerned and also not mind that it is reclaiming power over encryption.

### Bitcoin under pressure

- Bitcoin uses an elliptic-curve scheme that was rumoured to be vulnerable.
- Bitcoin has no central committee, so upgrades need consensus from holders. Past efforts ranged "from herding cats to herding rabid feral cats."
- Bitcoin fell to about **$40,000** early Saturday.
- If the crypto industry can speed up its post-quantum migration, it could give other industries a template to follow.

### Classical AI-accelerated hacking remains a live threat

- An FBI bulletin warns of AI-driven cyberattacks on critical infrastructure, government and law enforcement since October. The attacks run at superhuman speed and appear fully automated.
- The New York Times reported China-affiliated intrusions at the CIA, FBI and Agriculture Department. They hit information-sharing databases, not classified systems, and their significance is unclear. China denies involvement.

## Key Concepts

- **Gemini 4 Neon:** Google's cost-efficient frontier model, credited with Google's comeback in coding and business adoption.
- **Time-discounted revenue:** the present value of future revenue; OpenAI's new primary business metric.
- **External AI auditors:** independent third parties (e.g. Apollo Research) placed inside frontier labs to assess model safety under the White House accord.
- **Material weakness:** a deficiency in internal financial controls that creates a reasonable possibility that material misstatements go undetected.
- **10-Q:** the quarterly financial report U.S. public companies file with the SEC.
- **Computational hardness assumption:** the principle that encryption is secure because attacks are too expensive to run, not because they are impossible.
- **Post-quantum cryptography (PQC):** NIST-standardised algorithms designed to resist quantum attacks, reportedly unaffected by the AI-discovered weaknesses.
- **Elliptic curve cryptography (ECC):** a public-key scheme used by Bitcoin and much of the internet, rumoured to be among the vulnerable systems.
- **Crypto wars:** the 1990s public fight, centred on PGP, over government control of strong encryption.
- **PGP (Pretty Good Privacy):** Phil Zimmermann's encryption software that brought strong cryptography to the public.
- **CAISI (Center for AI Standards and Innovation):** the U.S. body that, along with the NSA, received the labs' disclosures.
- **Secret regulatory regime:** Axios's term for the NSA's undisclosed review and slowing of unreleased models.
- **State action doctrine:** the legal principle that constitutional protections apply to government action, which makes it harder to challenge government pressure exercised through private companies.
- **Open-weights models:** publicly released models whose weights anyone can run, framed as protection against censorship through corporate intermediaries.
- **Attacker–defender asymmetry:** the gap between how easily AI can find weaknesses and how quickly defenders can harden systems.
- **Disclosure caution vs. slowing discovery:** Goldwasser's distinction between responsibly managing what gets published and halting the research itself.

## Summary

The episode argues that AI has reopened a long-settled fight over who controls encryption. OpenAI, Anthropic and Google have reported much faster than expected progress on the math underlying widely used cryptography. The labs stress that these weaknesses have always existed in principle and that AI has lowered the cost of exploiting them. They also say post-quantum standards are unaffected, and they are speeding up their own migrations to H1 2027. The government's response has gone further. The NSA reportedly asked the labs to pause the research, has quietly reviewed and held back models, and is considering security clearances, mandatory reviews and distribution limits. Critics call this secret regulation that avoids constitutional limits by acting through private companies, and they argue it raises the stakes for open-weights models. Some see the coming months as a choice between accelerating the frontier and cracking down on open source. The host does not pick a side. He suggests the government can be both sincerely worried and glad to regain power it lost over decades, while Bitcoin's fragile governance and ongoing AI-driven hacking show the practical pressure. The underlying question is whether encryption returns to being a state weapon or stays a tool for everyone.
