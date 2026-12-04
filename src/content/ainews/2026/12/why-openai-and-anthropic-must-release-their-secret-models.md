---
title: Why OpenAI and Anthropic Must Release Their Secret Models
description: >-
  This episode of The AI Daily Brief, a daily podcast and video about AI news,
  opens with a headlines segment. The main episode covers a policy proposal from
  Dwarkesh Patel of the Dwarkesh Podcast: frontier AI labs should not use their
  most powerful...
pubDate: 2026-12-03T00:00:00.000Z
type: episode
tags:
  - policy-and-regulation
  - ai-safety
  - anthropic
  - openai
url: 'https://www.patreon.com/posts/177176499'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast and video about AI news, opens with a headlines segment. The main episode covers a policy proposal from Dwarkesh Patel of the Dwarkesh Podcast: **frontier AI labs should not use their most powerful models for recursive self-improvement (RSI) unless those models are also deployed to the public.** In short, if a model is too dangerous to release, it is also too dangerous to help build its successor.

The host argues that some version of the proposal should become policy. Its value, they say, is that it draws support from people across the AI spectrum, from safety advocates to accelerationists. The context is a week of vague, alarming cryptography disclosures from frontier labs and the NSA. Those disclosures showed how far internal models may have moved ahead of public ones, and how badly that gap is being communicated.

- **Speaker:** Host of The AI Daily Brief (not named in the transcript)
- **Source:** No video URL was provided with this transcript.

## Prerequisites

- **Frontier AI labs and the model landscape:** OpenAI, Anthropic, Google DeepMind and xAI/SpaceX, and how they sell model access through APIs, subscriptions and routers.
- **Recursive self-improvement (RSI):** the idea that AI models are used to speed up the research and development of their own successors.
- **Internal vs. external models:** labs often run models internally (for research, testing or competitive advantage) that the public cannot use.
- **Basic public-key cryptography:** RSA, elliptic-curve cryptography, lattice-based cryptography, and post-quantum cryptography (PQC) migration.
- **AI safety vs. accelerationism:** the two broad camps in AI policy. One stresses catastrophic risk. The other stresses fast progress and fears concentrated power.
- **Iterative deployment:** OpenAI's charter principle of releasing systems step by step so society and researchers can learn from real-world use.

## Main Points

### Headlines: OpenAI models return to Grok Build (formerly Cursor)
- Sam Altman and Elon Musk have been fighting publicly and in court. In August, when the Cursor deal closed, OpenAI said it would cut off access, citing past distillation-related contract breaches by SpaceX. Cursor never got access to the Astra models.
- On December 2, OpenAI and SpaceX announced that the full GPT-6 family, including Astra and Sol 6.2, will be available in Grok Build.
- Subscription terms changed. Bundled usage now covers only SpaceX models, so users must bring their own token or buy extra usage. The host calls the complaints "screaming into the void" and sees the deal as business winning out over personal feuds.

### Headlines: OpenAI's personal agent "Dots" expands
- Dots is now available on the Plus tier ($20/month) and above. It used to require the $100/month Pro tier.
- It is now available across Europe. That is an advantage over Meta's Muse, which is still not offered there.
- Users report big product improvements. One user calls it a "perfect ChatGPT killer."
- OpenAI has reportedly held acquisition talks with Cowboy Labs, an agent marketplace that runs hired agents in isolated per-user sandboxes. The host questions whether agent marketplaces still matter now that general agents can do most tasks given the right data.

### Headlines: AWS AI Factories and enterprise data sovereignty
- AWS will install and operate OpenAI and Anthropic models on private hardware (NVIDIA GPUs or Trainium) in data centres the customer provides. Neither Amazon nor the labs will see customer data or prompts.
- Together with Amazon's open-source model Ergo, this sets Amazon up to win whether enterprises pick proprietary or open models.
- The host suggests this looks less like a bet and more like an attempt at a self-fulfilling prophecy that enterprises will keep more control over their AI.

### Headlines: Jeff Dean's Discovery Loop raises $1.2B
- Jeff Dean, Google employee #30 since 1999 and former chief scientist, left in August to found Discovery Loop. The company aims to automate the experiments that lead to scientific and engineering breakthroughs.
- It reports more than 5,000 automated improvement loops already running, and it is sharing early results with a small group of companies.

### Headlines: Google's market-share comeback
- OpenRouter data for a single day (last Sunday) showed Google models overtaking Anthropic in user spend for the first time in 2026. Because Google's models are cheaper, that implies very high usage.
- Vercel AI Gateway data:
  - In the first week after Gemini 4 Carbon launched, 38% of Google spend came from teams new to the gateway.
  - Since Neon launched, 53% of Google spend has come from "Claude-first" teams, and a decent share from OpenAI-first teams.
- Ramp data, from a broader and less developer-heavy group of early adopters, still shows Anthropic at 61% and OpenAI at 35%, with Google a rounding error. Ramp economist Eric Karazian pointed to the friction of switching providers.
- T3 Code data, from AI coding power users, shows Gemini gaining 15% usage share since Neon, almost entirely at Anthropic's expense. OpenAI's 20% share fell by only one point.

### Headlines: Bernie Sanders declares AI a national emergency
- In a Senate speech, Sanders warned that AI "could potentially wipe out all of humanity" and is being deployed without basic safeguards.
- His current bill would ban superintelligent AI and impose jail terms on anyone who develops it. The host contrasts this with the alternative proposal covered in the main episode.

### Context: the NSA post-quantum cryptography advisory
- On December 2, the NSA advised moving to post-quantum cryptography immediately. It said frontier companies had "responsibly disclose[d] recent discoveries that impact the security of some cryptographic systems currently in use."
- This came after Anthropic's earlier disclosure. The rumour was an economical attack on RSA. In fact it was an attack on lattice cryptography that needs a quantum computer that does not yet exist, and Anthropic said it had no practical consequences today.
- Experts disagreed about what the advisory means:
  - Google cryptography engineer Filippo Valsorda said this was "not business as usual." He guessed that several 256-bit elliptic curves are now vulnerable but RSA is not.
  - Cryptographer Nadeem Kobiasi called that analysis a "breathless draft." He noted those curves were dropped from NIST recommendations a decade ago.
- Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle issued a joint statement backing the guidance. Cloudflare CEO Matthew Prince added: "Do not ignore this… Yes, we were briefed on something. Yes, it's a big deal."

### Criticism of how the disclosures were handled
- David Marcus (Lightspark) called the rollout "ridiculously irresponsible." Investor Bobby Goodlot said it seemed "maximally designed to cause panic and uncertainty."
- Vitalik Buterin argued for open-science publication. If results are too dangerous to publish, labs should at least say which algorithms are affected and by how much. He said the current approach turns cryptography into "a toxic social game" of climbing the "leak chain."
- The host strongly agrees. They describe a harmful incentive loop: insiders hold secret, doom-flavoured information, and social-media posters chase scraps of it for clout. They credit OpenAI's Rune for trying to calm things down ("Everything is going to be fine… People will patch the planet continuously").

### Dwarkesh Patel's concern: the internal-model power gap
- Dwarkesh noted that within a few months, AI went from solving some open math problems to internal-only models that have apparently broken RSA and elliptic-curve cryptography.
- He worries that by 2027 the best internal model could produce something like a powerful weapon while public models are only beginning to score on materials-science benchmarks. He says we "should just avoid ever being put in such a situation" of relying on the leading lab not to abuse that asymmetric power.
- The host separates two problems:
  - a **public-discourse problem**: panic driven by information asymmetry;
  - a **substantive power problem**: exclusive access to the most advanced models gives labs a power advantage that should no longer be tolerated.

### The proposal: deploy publicly before using a model for RSI
- It builds on Dario Amodei's essay on pacing. Amodei proposed a waiting period, perhaps 60–90 days at first, during which a lab cannot use a model to help develop a more capable one.
- Dwarkesh's amendment is that **the model must be publicly deployed during that waiting period**: "No model can be used to build its successor until it has been publicly deployed to users for at least 90 days."
- He summarises: Anthropic and OpenAI should commit to publicly deploy any new model before using it for RSI. He argues this would:
  - support a sane public conversation;
  - allow iteration on alignment;
  - prevent extreme concentration of power;
  - break the "Faustian race dynamic" in which coming second means being locked out of superintelligence.

### "Too dangerous for the public, too dangerous for RSI"
- The proposal does not require labs to release every model as soon as it is trained. It only says that a model withheld from the public cannot be used to build the next generation.
- Dwarkesh argues that the data centre where a successor is being built is "by far the most dangerous place in the world" to run possibly untrustworthy agent swarms.
- The safety problems that must be solved for public release are a **subset** of those that must be solved before trusting a model to build its successor. For example, monitors that cannot catch a model helping someone make a bioweapon cannot be trusted to detect rogue agent swarms that poison training data or leave backdoors in sandboxes.
- The host stresses that you do not have to share Dwarkesh's estimate of how likely misaligned behaviour is to accept the logic. The same risk that disqualifies public release should also disqualify internal RSI use.

### Why the internal/external gap is likely to widen
- Dwarkesh expects the costs of deploying frontier models (government and public reaction) to rise and the benefits to fall, pushing labs to keep their best models internal.
- The host adds a market-based reason. Competition is commoditising intelligence, which threatens labs' pricing power. One likely response is to sell **outputs instead of inputs**. For example, a lab could discover and patent drugs itself rather than sell its models to Pfizer. The host notes Anthropic has already started a wet lab.
- In that scenario, the most powerful models become a core competitive advantage, which gives labs even more reason to keep them internal.

### Real-world deployment as the only real alignment test
- Dwarkesh argues "the real world is the only alignment eval we have." Iterative deployment, a principle in the OpenAI Charter, cannot work if intermediate systems are never deployed.
- Only long, varied real-world use shows whether models are dishonest, score-seeking, or unevenly ("jaggedly") incompetent at fuzzy tasks.
- "The public can't wake up to models it never sees." No amount of lab explanation can replace direct experience when it comes to informing policy decisions.
- Labs should look more like **public utilities** than "everything companies" built on superintelligence that no one else can use.
- Dwarkesh warns that Congress, which is now drafting laws to slow full-speed RSI, may default to blocking deployment of powerful models. He argues that would be counterproductive, because external deployment is not the main danger and is essential for assessing safety and sharing value broadly.

### Support from across the spectrum
- **Garry Tan** (Y Combinator, accelerationist): keeping frontier models from the public is "self-preferencing." RSI speeds up a future monopoly on superintelligence.
- **Max Tegmark** (AI safety): "I agree."
- **Nathan Lambert** (open-model researcher): endorsed. He says it helps with other safety issues too, with RSI as the clearest case.
- **Amjad Masad** (Replit CEO): the best safety proposals "harness the competitive dynamics of the industry rather than fight them."
- **Rafael Salazar:** voluntary self-policing by profit-driven labs is "a losing bet," and power "harnessed from the hard work of humankind" should not stay with a few labs.
- **Tim Hua:** real-world incidents are far more convincing alignment evidence than lab research, especially to the public.
- **Jonah Weinbaum:** an unregulated race is the likeliest path to concentrated power, regulatory capture and monopoly by one "everything company."

### Critiques and open questions
- **Gabe (AI safety):** releasing models first lets people extract more capability, speeds up competition and enables distillation attacks. "The best way to ban RSI is… to ban RSI."
- **Dave Banerjee:** the main downside is easier distillation by China, which would shrink the U.S. lead.
- **Sebastian Raschka:** the debate wrongly assumes reaching RSI means "game over" for other labs. RSI only helps if it beats AI-assisted human engineers, and it is limited by compute. A lab with more compute and strong engineers could outpace an RSI lab.
- **Jess Rydell:** what stops labs from "deploying" at prohibitive prices or with heavy restrictions? If the real test is passing some evaluation ("Eval X"), the proposal may reduce to "don't use for RSI until it passes Eval X."
  - Dwarkesh's tentative reply: internal serving compute for a model may not exceed external serving compute. For example, a lab could not spend 10% of its compute serving a model internally and only 2% serving it externally.
- **Tim Hua:** if public APIs have safeguards that internal deployments lack, a scheming model could misbehave only where safeguards would not catch it, so public behaviour would not reflect internal behaviour.
- The host notes these are arguments about details, not about the principle.

### Reactions from inside the labs
- **Sholto Douglas (Anthropic):** likes the idea but thinks 90 days is too long. He suggests starting at two weeks and using the lag as a "dynamic control rod" the government can adjust. He also says tight ML R&D blocks would matter and minor updates must be allowed while a model is being finalised. "The labs shouldn't become singletons that absorb the entire economy."
- **Tariq (formerly Claude Code, now OpenAI):** beyond pacing RSI, internal models stronger than public ones have "always felt against the spirit of fairness and abundance."
- **Nick Carter** (investor, sceptical): predicts labs will keep the frontier internal and widen the public/private gap.
- **Yosha Veet (OpenAI Foundation):** the arrangement is "within political reach" if opponents of model monopolies rally Silicon Valley and DC. It is fairer, good for the economy, not crippling for labs, and can draw in safety advocates.

### The host's conclusion
- The next phase of AI policy urgently needs overlap between groups with very different beliefs.
- The proposal's appeal is its simple, clear line (the host also calls it "no handoverism"), even though the details are still open.
- It is the first concrete, policy-ready proposal the host has seen win at least partial agreement from every part of the AI safety and accelerationist spectrum. Broad agreement that lab monopolies on the strongest intelligence are bad for everyone is a strong starting point.

## Key Concepts

- **Recursive self-improvement (RSI):** using AI models to speed up the development of more capable successor models.
- **Internal vs. external (public) models:** models a lab uses only in-house versus models released to users. The proposal centres on the gap between them.
- **Deploy-before-RSI rule:** Dwarkesh Patel's proposal that a model must be publicly deployed (e.g., for at least 90 days) before it can be used to build its successor.
- **Pacing / waiting period:** Dario Amodei's idea of a mandatory delay (initially 60–90 days) before a new model can be used to develop the next one.
- **Dynamic control rod:** Sholto Douglas's idea of a deployment lag the government can tune, starting at around two weeks.
- **Compute-parity mechanism:** Dwarkesh's tentative safeguard that internal serving compute for a model may not exceed external serving compute.
- **Iterative deployment:** releasing systems step by step so their real-world behaviour can be observed. It is a principle in the OpenAI Charter.
- **"The real world is the only alignment eval":** the claim that only broad, long-term public use can show how aligned a model really is.
- **Labs as public utilities:** the view that labs should provide broad access to intelligence rather than become "everything companies."
- **Selling outputs vs. inputs:** labs using their models to produce valuable results themselves (e.g., patented drugs) instead of selling model access.
- **Distillation:** training a model on another model's outputs. It is cited both in the OpenAI–SpaceX dispute and as a risk of public deployment.
- **Post-quantum cryptography (PQC):** cryptographic schemes designed to resist quantum attacks, which the NSA now urges everyone to adopt immediately.
- **Lattice cryptography:** a leading family of post-quantum schemes, targeted by Anthropic's (currently impractical) attack.
- **Leak chain:** Vitalik Buterin's term for the social hierarchy of people trying to get privileged access to undisclosed lab findings.
- **AWS AI Factories:** an AWS service that installs and operates proprietary or open models on customer-owned hardware for data sovereignty.
- **Dots:** OpenAI's personal agent, now available on the Plus tier and in Europe.
- **Discovery Loop:** Jeff Dean's startup that uses AI to automate scientific and engineering experiments.

## Summary

The episode argues that frontier labs should not keep their most capable models secret while using them to build the next generation. Recent cryptography disclosures, from Anthropic's lattice-cryptography result to the NSA's urgent post-quantum advisory and the labs' joint statement, showed how far internal models may have moved past public ones and how poorly that gap is being managed. Building on Dario Amodei's pacing idea, Dwarkesh Patel proposes that any model must be publicly deployed for a set period before it can be used for recursive self-improvement. The reasoning is that a model too dangerous for the public is even more dangerous inside the data centre building its successor. The proposal rests on three further claims: real-world deployment is the only meaningful alignment test, the public cannot form good policy about models it never sees, and labs should act like public utilities rather than monopolistic "everything companies." Critics raise distillation risk, possible gaming through high prices or restrictions, compute bottlenecks, and differing safeguards between internal and public use. The host treats these as debates over details. Their closing message is that the proposal has drawn rare agreement from safety advocates, accelerationists and lab insiders alike, which makes it a promising foundation for the next phase of AI policy.
