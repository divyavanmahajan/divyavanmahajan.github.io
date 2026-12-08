---
title: "Robotics for Personal Cell Therapy with batch size = 1 — Fred Parietti, Multiply Labs"
date: 2026-12-07
show: latent-space
url: "https://latent.space/p/multiply"
duration_min: 91
hosts: ["Alessio Fanelli", "swyx"]
guests: ["Fred Parietti"]
description: "Multiply Labs argues that sterile, parallel robotic manufacturing that learns from video demonstrations can make personalized therapies like CAR T affordable at scale without changing the approved biology."
tags: ["robotics", "physical-ai", "biomanufacturing", "imitation-learning", "humanoids"]
source_transcript: "latent-space/episodes/2026/12/2026-12-07-robotics-for-personal-cell-therapy-with-batch-size-1-fred-parietti-mul.md"
draft: false
---

## Thesis

Fred Parietti, co-founder and CEO of Multiply Labs, argues that the bottleneck for personalized therapies is manufacturing, not discovery. Clean rooms staffed by people are costly, slow and the main source of contamination. Robots that copy an already-approved process exactly can scale it through parallelism. In his view, the main obstacle is pharma's institutional inertia, not the FDA.

## Key points

- **Manufacturing, not lab automation.** Parietti says the company automates the fixed, regulated process that follows drug discovery. Because the process cannot change, the team only has to automate the 10 to 20 instruments most used in a field. He says this avoids the long-tail problem that discovery automation faces.
- **Throughput through parallelism.** A CAR T batch can involve 5,000 to 6,000 tasks over two weeks. Parietti says one system runs about 100 patient processes in parallel, with each incubator holding 12 to 18 bioreactors. He estimates one machine could produce 2,000 to 5,000 doses a year, against fewer than 20,000 CAR T doses made worldwide each year.
- **Learning from video.** Parietti calls teleoperation "very 2025" because it distorts how scientists actually work. Multiply instead learns from wearable-camera video. He says the number of examples needed per task has fallen from 100 to 1,000 down to about 1 to 10.
- **Wheeled humanoids for loading.** Humanoids with wheels but no legs load and unload the main system. Parietti says Unitree robots can no longer be deployed or bought, so the company switched to Almond Robotics. He wants US or allied suppliers to offer units for under $50K.
- **Hardware made in Europe.** Parietti says the US lacks a manufacturing ecosystem for this kind of hardware, so Multiply builds in Europe. Its supply chain team comes from Formula 1. The company's $75M Series B is aimed at the supply chain and physical AI talent.
- **Business model and pricing.** Multiply charges a fee per batch and does not sign exclusive deals with pharma companies. Parietti argues that competition between drugmakers is the only way to push prices down. He says cell therapies should cost like a car, around 50K, rather than like a house.

## Quotes

> "So our motto is, never mess with biology." — Fred Parietti

> "Ferraris should be rare. Cell therapy should not be rare." — Fred Parietti
