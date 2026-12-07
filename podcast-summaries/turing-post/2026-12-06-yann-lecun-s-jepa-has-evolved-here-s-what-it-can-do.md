---
title: "Yann LeCun's JEPA Has Evolved. Here's What It Can Do."
date: 2026-12-06
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/yann_lecun_s_jepa_has_evolved_here_s_what_it_can_do"
youtube: "https://www.youtube.com/watch?v=YPP_qApESg0"
duration_min: 13
hosts: ["Ksenia Se"]
guests: []
description: "Three JEPA papers show how world models can plan hierarchically, spend extra computation where predictions are hard, and scale predictors to improve real robot control."
tags: ["jepa", "world-models", "robotics", "planning", "adaptive-computation"]
source_transcript: "turing-post/episodes/2026/12/2026-12-06-yann-lecun-s-jepa-has-evolved-here-s-what-it-can-do.md"
draft: false
---

## Thesis

Ksenia Se uses three recent JEPA papers to ask how a machine can turn predictions about the world into choices about what to do next. She separates the world model, which predicts outcomes in embedding space, from the planner, which compares those predictions against a goal. Each paper then addresses a different planning problem: abstraction, where to spend computation, and scale.

## Key points

- **JEPA recap.** An encoder turns a camera image into an embedding, a predictor estimates how that embedding changes given an action, and a planner compares candidate actions. Se ties the gap between predicted and actual embeddings to the energy score from the show's earlier episode on energy-based models.
- **H-JEPA and hierarchy.** Higher levels predict longer horizons and set intermediate targets for lower levels. Se links this to ABSTRIPS from the early 1970s at Stanford Research Institute. In a simulated ant maze, higher levels keep position and drop leg configuration. A three-level hierarchy raised success from about 18% to 73% while using less planning computation than flat JEPA.
- **DeepJEPA and adaptive passes.** The model learns when to rerun part of the network to refine a prediction, and it concentrates extra passes around contact between objects. Across five visual control settings it matched or beat the best fixed-pass planner while averaging about 1 to 1.3 passes per imagined step.
- **RoboJEPA and scale.** Meta FAIR and collaborators trained predictors from 22 million to 8 billion parameters on data from 12 robot embodiments, keeping a V-JEPA 2.1 encoder frozen. "Imagination error" fell predictably with training compute and tracked planning success. Se says this lets researchers screen models on recorded data before running slow real-robot trials such as grasping and pick-and-place.
- **Open combination.** Se notes the papers do not demonstrate a unified system. She would like to see future work combine hierarchical routes, fine-grained movement, and extra computation at contact.

## Quotes

> "And that's the point of JEPA: to learn to predict what matters without having to recreate every pixel of the next image." — Ksenia Se

> "Giving every prediction more passes didn't reliably help, but what helped was learning where that extra work was useful." — Ksenia Se
