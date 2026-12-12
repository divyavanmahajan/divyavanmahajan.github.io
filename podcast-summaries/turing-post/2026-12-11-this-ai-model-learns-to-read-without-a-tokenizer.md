---
title: "This AI Model Learns to Read Without a Tokenizer"
date: 2026-12-11
show: turing-post
url: "https://www.turingpost.com/podcast/s/turing_post/this_ai_model_learns_to_read_without_a_tokenizer"
youtube: "https://www.youtube.com/watch?v=Q9mGVb_T_Tk"
duration_min: 14
hosts: ["Ksenia Se"]
guests: []
description: "Cartesia's H-Net learns its own input chunking from raw bytes, which may make training more efficient, though the headline 10x data savings comes with significant caveats."
tags: ["tokenization", "byte-level-models", "hierarchical-networks", "training-efficiency", "cartesia"]
source_transcript: "turing-post/episodes/2026/12/2026-12-11-this-ai-model-learns-to-read-without-a-tokenizer.md"
draft: false
---

## Thesis

Ksenia Se examines Cartesia's hierarchical networks (H-Nets). These models learn how to group raw bytes inside the model instead of relying on a fixed tokenizer. She argues that how input is divided may shape what a model can learn for a given training budget. She also cautions that Cartesia's headline efficiency claim rests on a narrow comparison.

## Key points

- **Where tokenizers come from.** Se traces byte pair encoding from Philip Gage's 1994 compression method to Sennrich, Haddow and Birch's 2016 adaptation for machine translation. She notes that fixed vocabularies and pre-tokenizer rules handle code, numbers and underrepresented languages poorly. This inflates token counts, context use and per-token costs.
- **How H-Net works.** A small encoder reads bytes, and a learned module splits them into dynamic chunks for a main transformer. A decoder then predicts the next byte, and a bypass carries fine detail around the transformer. The chunk boundaries are trained end to end with backpropagation.
- **In-context tokenization.** A made-up word was split into fewer chunks each time it reappeared, without any retraining. Se notes that Benjamin Minixhofer said Meta's Byte Latent Transformer had already shown context-dependent grouping, and Albert Gu agreed.
- **The SmolLM3 comparison.** Cartesia says its H-Net matched SmolLM3's average across six benchmarks after roughly 1 trillion tokens' worth of text, against about 11 trillion. Se lists the caveats:
  - The H-Net is larger, at 3.67 billion parameters versus 3.08 billion.
  - Cartesia replicated only the first phase of SmolLM3's training recipe.
  - Controlled comparisons showed about 22% less compute for the same loss, well short of 10x.
- **Compression is not everything.** In Cartesia's experiments, a tokenizer that compressed text more aggressively performed worse than one guided by pre-tokenization rules. This echoes the 2024 paper "Tokenization Is More Than Compression."
- **DNA and beyond.** Cartesia trained an H-Net only on bacterial and archaeal genomes. On a human gene, many of its chunk boundaries in the protein-coding region aligned with codon starts. Se calls this a single visualization, not proof. She links the work to Gu's framing via Sutton's bitter lesson and notes that the full new model has not been released.

## Quotes

> "So when researchers say tokenizer-free, they don't mean the model processes text without structure. It still breaks data into units." — Ksenia Se

> "A short sequence saves compute, but how you divide the information determines what the model is able to learn from that." — Ksenia Se
