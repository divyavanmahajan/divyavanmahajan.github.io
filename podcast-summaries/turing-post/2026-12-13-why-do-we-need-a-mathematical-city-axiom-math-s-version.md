---
title: "Why Do We Need a Mathematical City? Axiom Math’s version"
date: 2026-12-13
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/why_do_we_need_a_mathematical_city_axiom_math_s_version"
youtube: "https://www.youtube.com/watch?v=jMnkncc4-Es"
duration_min: 17
hosts: ["Ksenia Se"]
guests: []
description: "Axiom Math's Lean 4 formalization of the Stacks Project shows how agent fleets can produce kernel-checked, reusable mathematics, but human review still matters."
tags: ["formal-verification", "lean", "ai-for-math", "agents", "axiom-math"]
source_transcript: "turing-post/episodes/2026/12/2026-12-13-why-do-we-need-a-mathematical-city-axiom-math-s-version.md"
draft: false
---

## Thesis

Ksenia Se argues that Axiom Math's formalization of the Stacks Project in Lean turns a decades-old algebraic geometry reference into infrastructure that both humans and AI agents can build on. The kernel lets error-prone models generate guesses while only complete proofs pass. She also stresses a limit: Lean checks logic, not whether the formal statement matches the intended mathematics.

## Key points

- **The release.** On November 4th, Axiom Math released roughly 16 million lines of Lean code covering the Stacks Project. Johan de Jong started the project in 2005 from 70 pages of notes, and it now runs to about 7,500 pages. Its permanent four-character tags link each result to its dependencies.
- **From imitation to proof.** In 2015, Andrej Karpathy and Justin Johnson trained a network that produced text resembling the Stacks Project. Przemek Chojecki proposed ML-assisted formalization in 2016 with DeepAlgebra and says Axiom's release closes that loop.
- **Coordinated agents.** Axiom split its agents by role. Some translated prose into formal statements, some searched Mathlib and drafted proofs, and a separate layer enforced naming and consistency. Humans locked down core definitions first. Then hundreds of agents running Axiom Prover formalized the rest.
- **Explicit gaps and a real error.** At tag 01ZY, a case the text leaves to the reader becomes its own lemma that other proofs can cite. For Lemma 92.13.2 (tag 09CF), Axiom found a counterexample showing a biderivation is not well-defined, which raises the question of what condition repairs it.
- **Two tiers.** StacksCore has been reviewed by people against the source and Mathlib standards. StacksFrontier holds AI-written formalizations that have not yet had that review. Both are kernel-checked. Se values making this distinction visible.
- **Reuse.** Se cites Alex Sandberg, who had formalized Stacks pieces by hand, as saying the library could help people formalize their own work. She also floats a "mathematical city" for school math aimed at kids.

## Quotes

> "The model never grades its own homework, but that sets up a very powerful dynamic." — Ksenia Se

> "Did you prove the statement you wrote down, and did you write down the statement you meant? Lean checks the first." — Ksenia Se
