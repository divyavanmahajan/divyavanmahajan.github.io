---
title: "Yann LeCun's JEPA Just Hit the Limit of Offline AI (Here's What Comes Next)"
date: 2026-12-17
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/yann_lecun_s_jepa_just_hit_the_limit_of_offline_ai_here_s_what_comes_next"
youtube: "https://www.youtube.com/watch?v=oaIgPi4OLcU"
duration_min: 21
hosts: ["Ksenia Se"]
description: "Two new JEPA papers show latent cognitive maps and cheap counterfactual reasoning, but also prove offline data cannot support counterfactuals for touch and contact without online learning."
tags: ["jepa", "world-models", "counterfactual-reasoning", "robotics", "online-learning"]
source_transcript: "turing-post/episodes/2026/12/2026-12-17-yann-lecun-s-jepa-just-hit-the-limit-of-offline-ai-here-s-what-comes-n.md"
draft: false
---

## Thesis

Ksenia Se walks through two November 18 JEPA papers from Yann LeCun and collaborators at AMI Labs, NYU and Brown. One shows how to build smooth latent maps without losing objects. The other shows how a frozen JEPA can answer "what if" questions. Both papers point to a provable limit: for contact-rich physics, offline data is not enough, and world models may need to learn online.

## Key points

- **Content versus geometry.** Standard JEPA training with stop gradient keeps objects but produces tangled latent maps. SVReg gives smooth maps but in three of six runs lost track of a cube's height. Slow SVReg adds slow channels and a gated residual predictor and ranks first on five planning benchmarks. On PushT it reaches 87% success, compared with 44% for stop gradient and 60% for a Gaussian regularizer. A street-loop map emerges from first-person city video, which Se compares to Tolman's 1948 cognitive maps.
- **Offline counterfactuals are provably limited.** The Counterfactual World Models paper by Balestriero, LeCun and Varaku proves that no model trained only on offline data can answer individual "what if" questions in general. The authors call the cause action-dependent gauge freedom.
- **Residual reuse.** When action and disturbance act as separate smooth forces, the method subtracts the predicted outcome from the actual one and adds that residual to the prediction for an alternative action. With frozen encoders, explained counterfactual variation rises from 38–46% to 86–96%. In hindsight planning it finds a winning action 35–69% of the time, compared with 14–24% for an oracle simulator.
- **Where it breaks.** The method fails when disturbances multiply commands, as with a faulty motor, and for touch, friction and contact. Balestriero argues this may require online learning or deployed robots. Se links this to Held and Hein's 1963 kitten carousel experiment.
- **Online JEPAs.** AdaJEPA updates its predictor inside the planning loop. JEPA-TTT cuts prediction error by 83% after 500 test-time episodes. OpTTA adds optimism about untried actions, which raises AdaJEPA's gain from 6.9 to 13.5 percentage points.
- **Caveats.** Se notes that all counterfactual environments are simulated and that the top numbers rely on a labeled readout.

## Quotes

> "So if we want human level counterfactual reasoning for those behaviors, it might mean that we need online learning or deploying robots. Offline data won't be enough." — Randall Balestriero (note read by host)

> "Watching the world without touching it was not enough to understand physical contact." — Ksenia Se
