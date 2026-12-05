---
title: "How Do We Decide Without All the Facts? Lessons from Ataraxos"
date: 2026-12-04
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/how_do_we_decide_without_all_the_facts_lessons_from_ataraxos"
youtube: "https://www.youtube.com/watch?v=-y3kS08sW1o"
duration_min: 13
hosts: ["Ksenia Se"]
guests: []
description: "Ataraxos plays Stratego by testing each move against many plausible guesses about hidden pieces, a habit Ksenia Se argues people could borrow to check their own intuition."
tags: ["game-ai", "imperfect-information", "self-play", "decision-making", "reinforcement-learning"]
source_transcript: "turing-post/episodes/2026/12/2026-12-04-how-do-we-decide-without-all-the-facts-lessons-from-ataraxos.md"
draft: false
---

## Thesis

Ksenia Se uses Ataraxos, the Stratego AI that beat four-time world champion Pim Niemeijer (15 wins, 1 loss, 4 draws), to show how a system can plan when it cannot see what its opponent holds. Its core move is to sample plausible versions of the hidden board and check whether a candidate move still holds up across them. She argues the same discipline could help people test their own intuitions before acting.

## Key points

- **Why Stratego is harder.** Se contrasts chess (about 10^120 possible games) and Go (10^360), where the board is visible, with Stratego at roughly 10^535 sequences and 40 hidden pieces per player. Poker methods (DeepStack and Libratus in 2017, ReBeL in 2020) handled hidden information but scale poorly to games of hundreds of moves.
- **DeepNash skipped search.** She notes DeepMind's DeepNash (2022) reached an all-time top-three ranking on Gravon using self-play and game theory without game-tree search, because DeepMind considered search too hard to scale; Ataraxos brings search back.
- **Dynamically damped self-play.** Separate networks learn piece setup and movement. Two coordinated controls keep the strategy from narrowing too fast and limit how much each update changes it: large exploratory changes early, smaller ones later, to avoid unstable bluff-and-counter cycles.
- **Belief network plus test-time search.** A belief network, trained against the true piece identities, estimates what the opponent might be hiding. Ataraxos samples boards from it, plays candidate moves forward a few steps, and averages the value estimates. Through "update equivalence", the same update rule used in training adjusts move probabilities for that one decision without changing the network. Se flags the weakness: an unusual opponent can mislead the belief network.
- **Cooperative and team games.** The Nature paper (30 September 2026) adds wins against several world champions in Barrage Stratego, new state-of-the-art AI scores in Hanabi, and wins over the leading bots in Dou Di Zhu. Se finds Hanabi most interesting because the missing information belongs to a teammate, not an opponent.
- **AI as an intuition check.** Se would like an assistant that records which clues supported a belief, offers other explanations that fit, and asks whether the decision would change under them, so people can tell good judgment from luck.

## Quotes

> "Averaging those estimates helps answer a very human question: does this move still make sense if my guess about the opponent is wrong?" — Ksenia Se

> "When a decision works out, we tend to trust the thinking that led to it. But were we right about the situation, or did we get just lucky?" — Ksenia Se
