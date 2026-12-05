---
title: What the NSA’s Warning About AI and Encryption Actually Means
description: >-
  This episode of The AI Daily Brief, a daily podcast and video on AI news,
  covers two follow-up stories. The first is what is now known about the NSA's 2
  December advisory on post-quantum cryptography. The second is what came out of
  NVIDIA CEO Jens...
pubDate: 2026-12-04T00:00:00.000Z
type: episode
tags:
  - us-china
  - ai-coding
  - infrastructure-and-chips
  - nvidia
url: 'https://www.patreon.com/posts/177280508'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast and video on AI news, covers two follow-up stories. The first is what is now known about the NSA's 2 December advisory on post-quantum cryptography. The second is what came out of NVIDIA CEO Jensen Huang's hearing before the Senate Banking Committee. The host's main argument is that the cryptography warning calls for faster action but is not an emergency. The host also argues that the Huang hearing was mostly "outrage theater" that answered few of the important questions. A headlines section first covers DeepSeek's new safety framework, Cognition's funding round, reports of an OpenAI revenue slump, the stalled Tesla–SpaceX merger and warmer relations between Meta and Apple.

The host is not named in the transcript.

**Source video:** No URL was provided with the transcript. (Episode ID: `2026-12-04-what-the-nsas-warning-about-ai-and-encryption-actually-means`)

## Prerequisites

- **Public-key cryptography basics:** how RSA and elliptic-curve cryptography (ECC) secure websites, banking, email and crypto wallets.
- **Post-quantum cryptography (PQC):** the push to replace RSA and ECC with algorithms that resist quantum attacks, and now attacks found with AI's help.
- **How Bitcoin wallets work:** a wallet's public key is revealed when it sends a transaction.
- **Project Glasswing:** Anthropic's earlier effort to get organisations to fix vulnerabilities before releasing models with strong cyber capabilities.
- **The NVIDIA export scandal:** claims that restricted NVIDIA chips reached China through intermediaries such as Megaspeed, and Huang's relationship with Alice Wong.
- **US export controls and congressional oversight:** the roles of the Commerce Department and Senate committees.
- **Open-weight vs. hosted models:** releasing a model's weights publicly versus offering it only through an API or managed service.

## Main Points

### 1. DeepSeek may hold back open-weight releases for safety reasons
- DeepSeek published a 14-page systemic risk-management policy. It tests models against four risks: cyber offense, chemical or biological risk, harmful manipulation (propaganda) and loss of control.
- Models that perform near the frontier will go through a "red line analysis". An open-weight release may not go ahead unless that analysis records a margin of safety. Models that fail would be offered only as managed services through DeepSeek's web app and API.
- The report sets out the case for open weights: academic research, economic innovation, transparency, data staying under local governance, and less dependence on any single point of failure. It also calls capabilities like cyber operations "dual use" on purpose.
- The host says this would hurt DeepSeek in the market, because most US enterprises distrust services hosted by Chinese labs. It also suggests that Chinese labs are thinking carefully about safety.

### 2. Cognition raises funding at a $78B valuation
- Cognition raised $3B at a $78B valuation, its third round this year, roughly tripling its valuation.
- Its revenue run rate grew from $900M in September to $1.4B this month.
- About 20% of Devin sessions now involve security work, and Devin security scans have grown 5x in two months. Cognition says Citi cut tech vendor spend by 30%, a 20x return on its investment.
- Context: SpaceX valued Cursor at $60B. There were reports, which were denied, that Cognition turned down a SpaceX acquisition offer. Investor Andrew Sugru (Avenir) calls coding the largest and fastest-growing AI market.

### 3. Reports that OpenAI is missing revenue targets
- The Wall Street Journal reports that OpenAI's annualized revenue has been stuck at about $50B since late September. That is about 20% below its Q4 internal target, and sources blame a "lackluster" GPT-6.2 launch.
- A WSJ chart, based on OpenRouter data, shows OpenAI's share of business customers peaking at 50% after GPT-6 Astra and then falling to 30–35%. The host warns that OpenRouter covers only a small, coding-heavy slice of spending.
- The host describes a seesaw between OpenAI and Anthropic, with customers switching to whichever lab has the newest model. In the host's view, the bad press sets up a comeback story, as it did for Google with Gemini 4 Neon.

### 4. No Tesla–SpaceX merger at the shareholder meeting
- Board chair Robin Denham said the two companies are "making progress" but have no agreement and cannot guarantee one. There are reports that Tesla shareholders may need a 20% premium to approve it.
- The meeting focused on Project Crystal Sun, which aims for 100 GW a year of solar production, and the Optimus robot. Musk is targeting full production in Q4 next year and predicts robots could make up 80% of revenue.
- Missing this meeting suggests the boards' goal of closing the deal by Christmas may be optimistic.

### 5. Meta–Apple relations improve
- Meta CTO Andrew Bosworth says the feud is "thawing day by day". He calls it "a bit of a one-sided rivalry" and says "We love Apple."
- Meta made sure Muse Spark Open runs well on Apple's new Mac Studios. Apple's AI troubles (Siri is still disappointing) make a partnership more likely.
- Bosworth would "consider" a phone-like device. He describes Meta's hardware plan as a "constellation" of devices with Muse at the center.

### 6. The NSA cryptography warning, in context
- On 2 December, the NSA told organisations to move to post-quantum cryptography as soon as possible. It cited disclosures from several AI labs that affect "some cryptographic systems currently in use."
- The Financial Times, citing two sources, reports that **RSA-2048 was not compromised** and that the advisory had nothing to do with Anthropic's Monday announcement. Tech companies are asking the government to clarify the threat.
- Cloudflare CEO Matthew Prince was criticised for alarming late-night posts, some since deleted, including a claim that things were "worse than breaking RSA 2048." Cloudflare's actual response was to move its PQC timeline up from 2029 to 2027: PQ authentication by Q2 2027 and full internal migration by the end of 2027. Its post also pitched Cloudflare Tunnel, Cloudflare One, Cloudflare Access and a new certificate authority launching in Q1 2027. Alex Fatif called it a zero-trust onboarding brochure. Cloudflare stock rose 13%.
- Google (VP of Security Heather Atkins) says it has pushed for this transition since 2015 and has a 2029 timeline. Chrome will stop trusting **256-bit elliptic-curve keys in three months**, which strongly hints at which scheme is affected.
- The host sees this as a continuation of Project Glasswing: newer models push organisations beyond patching bugs toward changing how they secure systems at a basic level. A three-year migration plan should perhaps become a one-year plan. It is a call to act, not a reason to panic.

### 7. The cryptocurrency industry's response
- Crypto holders worry most, because a working attack could wipe out their wealth. Some prominent holders sold Bitcoin because of the uncertainty.
- Bitcoin security developer Justin Drake says ECC wallet keys are no longer "unconditionally safe". He reads the warning as meaning attacks are *cheaper*, not trivial. Holders of less than about $10M are unlikely to be worth attacking. Custodians should move funds to addresses that have never sent a transaction, because their public keys have not been revealed.
- Coinbase CEO Brian Armstrong says there is no immediate threat. Coinbase's custody is already quantum-resistant because it does not reveal public keys. He called a short-term "code red" that makes quantum hardening the top priority, with full access to resources.
- Binance says there is no public evidence that blockchain cryptography is broken and customers need to do nothing. It is reviewing its cryptographic dependencies and coordinating with other projects. It warns about phishing and says it will never ask customers to move to a "quantum-safe wallet."
- The host says crypto companies have the strongest incentive to move fast, so their work could become a model for other industries.

### 8. The Jensen Huang Senate hearing
- The hearing produced no bombshell. The host describes it as a "show trial" and a "clip farming" exercise: senators mispronounced NVIDIA, and Elizabeth Warren said "Ali Abba" for Alibaba. Reporter Kylie Robeson and Steve Howe (Silicon Data) both criticised it.
- Missed opportunity: NVIDIA reported 22% of sales into Singapore in Q2 2025. The next quarter, after Singapore authorities questioned Alice Wong, NVIDIA began reporting by customer headquarters rather than where chips were shipped. The question was framed as a shareholder-disclosure issue, which let Huang call Singapore a billing and procurement hub.
- What was learned: Huang admitted publicly for the first time that chips are being smuggled ("there are sources of leakages"). He said tracking end users several layers down the supply chain is "nearly impossible", but later told Senator McCormick "we are aware of our customers' customers' customers." He said he did not know Wong was a Chinese spy, that legal advice told him he did not need to disclose the relationship, and that he was unsure whether he had a security clearance.
- In closed-door testimony, General Counsel Tim Teeter said Huang had proposed hiring Wong as a liaison to the CCP, which Teeter advised against. Huang's main statement was that NVIDIA did not sell restricted chips to any customer it believed was diverting them, and that he did not believe Megaspeed was diverting chips.
- Senators were frustrated with Huang's answers. Senator Ricketts said "I don't believe a single word that you say." Senator Kennedy asked "Do you think Elvis is still alive?", which made a good clip but added little to the record. Warren pressed Huang on export paperwork filed with the Commerce Department and said he "demonstrably lied to Congress", which is a felony. The host says that if the result is perjury charges rather than export-control charges, the whole process will feel performative.
- Outgoing GOP congressman Thomas Massey dismissed the scandal ("You can't ban math"). He said AI is "more like fire" than nuclear energy and that fear is used to concentrate power.
- Chris McGuire (Council on Foreign Relations) said it was "astounding" that there is still no answer on how many NVIDIA chips went to Megaspeed.

### 9. Next: Commerce Secretary Lutnick to testify
- Some argue the bigger scandal is the Commerce Department's loopholes and weak enforcement, not NVIDIA's conduct.
- Lutnick went back and forth on testifying. He agreed, then pulled out, then reportedly agreed to a closed-door session, then posted "I have nothing to hide. See you on the 17th. LFG!" for an open hearing. Senator Tillis proposed a subpoena vote, which Chair Tim Scott said was unnecessary. Warren becomes chair in January.
- President Trump said the inquiry should end if nothing is found. He also said he wants "the total truth" to come out, and he still backs Huang while reserving the right to withdraw that support.

### 10. Closing takeaway
- Media opportunism and outrage are "turned up to about a 20." There are real problems, and the cryptography issue means real work is needed, but people should approach them more calmly.

## Key Concepts

- **Post-quantum cryptography (PQC):** encryption algorithms designed to resist quantum computers and other new attacks that break RSA and elliptic-curve schemes.
- **RSA-2048:** the widely used public-key standard for websites and banking that, according to FT sources, was *not* compromised by the disclosures.
- **Elliptic-curve cryptography (ECC), 256-bit:** a public-key scheme used in TLS and Bitcoin wallets. Chrome will stop trusting these keys in three months, which suggests it is the affected scheme.
- **Red line analysis:** DeepSeek's check that a near-frontier model has a documented margin of safety before its weights are released.
- **Open-weight release:** publishing a model's trained weights so anyone can run, inspect or modify it.
- **Dual-use capability:** a capability, such as cyber operations or autonomy, that can cause serious harm and also deliver large public benefit.
- **Project Glasswing:** Anthropic's earlier initiative to fix vulnerabilities before releasing models with strong cybersecurity capabilities more widely.
- **Project Quantum Leap:** Cloudflare's accelerated post-quantum migration plan and accompanying product pitch.
- **Never-transacted wallet:** a crypto address whose public key has never been revealed, which protects it from attacks that work out the private key from the public key.
- **Code red (Coinbase):** a short internal sprint that makes quantum hardening the top priority, with full access to resources.
- **Megaspeed:** the intermediary at the center of claims that NVIDIA chips were diverted to China.
- **Outrage theater / clip farming:** the host's terms for congressional questioning aimed at viral social-media moments rather than getting facts on the record.
- **OpenRouter data:** API-routing usage data that the WSJ used for market share. The host warns it is a small, coding-heavy sample.

## Summary

The host argues that both of the week's alarming stories deserve attention but were blown out of proportion. On cryptography, the FT's sources confirm RSA-2048 is not broken, and Chrome's move against 256-bit elliptic-curve keys suggests ECC is the affected scheme. Responses from Google, Cloudflare, Coinbase and Binance show that the right reaction is to speed up post-quantum migration, perhaps from a three-year plan to a one-year plan. Panic is not warranted, and crypto firms may set the example for others. On NVIDIA, the Senate hearing focused on viral moments more than substance. It confirmed that chips are being smuggled and that NVIDIA's compliance was weak, but basic questions remain unanswered, such as how many chips went to Megaspeed. Attention now moves to Commerce Secretary Lutnick's testimony. The host's closing message is that real problems need work, but they should be handled with less media opportunism and outrage.
