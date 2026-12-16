---
title: How GPT-6.3 Astra Changes What You Can Build With AI
description: >-
  This episode of The AI Daily Brief, a daily podcast and video series on AI
  news, gives first impressions of GPT-6.3 Astra, OpenAI's newest flagship
  model. The host doesn't give their name in the transcript. The model had a lot
  to prove: GPT-6.2 As...
pubDate: 2026-12-14T00:00:00.000Z
type: episode
tags:
  - models-and-benchmarks
  - openai
url: 'https://www.patreon.com/posts/178256394'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast and video series on AI news, gives first impressions of **GPT-6.3 Astra**, OpenAI's newest flagship model. The host doesn't give their name in the transcript. The model had a lot to prove: GPT-6.2 Astra was poorly received, Anthropic's models compared well against it, and Google's Gemini 4 Neon had put Google back among the leading AI labs. The host argues that what GPT-6.3 Astra changes comes down to two things:

1. **Cost.** It is much cheaper per task at frontier-level capability.
2. **Native audio and video understanding.** The model processes sound and moving images directly instead of through transcripts and still frames.

The episode covers the architectural changes, the new persistent mode, the benchmarks OpenAI chose to highlight, early reviews from practitioners, and the argument over demos built with the model. It closes with what the release means for 3D, game and video creation.

**Source video:** No URL was provided with this transcript.

## Prerequisites

- **Frontier model landscape (late 2026):** Know the competing flagship models mentioned: OpenAI's GPT-6.2 / 6.3 Astra, Anthropic's Opus 5.5 and Fable 5.2, and Google's Gemini 4 Neon.
- **Multimodal LLMs:** Know how language models handle non-text inputs, for example by tokenizing images or relying on transcripts and sampled frames.
- **Reasoning effort settings:** Know that many models let users pick effort levels (medium, high, extra-high, max), trading cost and latency for quality.
- **Benchmarking basics:** Know what benchmarks measure, what saturation means, and how cost-per-task and Pareto frontiers (score plotted against cost) are used to compare models.
- **API pricing:** Know that API use is billed per million input and output tokens, and that subscription tiers (Plus, Pro, Business) carry usage limits.
- **Agentic coding tools:** Be familiar with OpenAI's Codex, the Responses API, and looping or goal-driven agent setups such as `/goal` commands and agent swarms.
- **3D and game tooling:** Know what Blender, Three.js and browser-based games are; many early demos use them.

## Main Points

### 1. Context: OpenAI had to win back users
- GPT-6.2 Astra was poorly received. Meanwhile Anthropic's models and Google's Gemini 4 Neon had strengthened their positions, so OpenAI was "battling to catch up on two fronts."
- Sam Altman openly acknowledged the criticism: "Please forgive us for the last model. We are so back." He said the model made its own launch video.
- Altman told The Information that users liked 6.2's "spiky brilliance" but wanted it to be easier to work with, to write more clearly and to understand intent better.
- Thibaut of OpenAI described it as the "first model where it all clicks." He named native video and audio understanding and affordability "on a task-to-cost basis" as its main features.

### 2. Architecture change: native audio and video
- Earlier OpenAI models understood audio through transcripts and video through a series of still images.
- GPT-6.3 Astra **tokenizes audio directly**. This lets it pick up things a transcript misses, such as background noise and tone of voice.
- For video, it **processes multiple frames together**, which makes video analysis cheaper. It can also re-examine important sections in more detail when needed.
- **Demo:** Given a tennis rally filmed from one camera angle, the model detected each racket hit, ball bounce and shoe squeak. It estimated the ball's 3D path and recreated the video plus two new camera angles, all synced to the audio.
- **LVBench** (question answering over an hour-long video): accuracy rose slightly from 89.5% to 90.6%, while cost per answer fell from **$5.11 to $0.26**.

### 3. Persistent mode: long-running, self-improving work
- Persistent mode is new in Codex and the Responses API. It lets the model work continuously for **up to 24 hours**, challenging and improving its own outputs.
- OpenAI's examples: building a custom renderer and tuning the lighting for an animation, or simulating thousands of playthroughs to smooth out difficulty spikes in a game.
- Results on OpenAI's internal benchmarks:

  | Benchmark | Max effort (~45 min) | Persistent mode | Persistent runtime |
  |---|---|---|---|
  | Open math problems | 67.3% | 78.5% | ~13 hours |
  | Custom AI-hardware kernels | 60.8% | 76.5% | ~19 hours |

- The host compares persistent mode to an "ultra-max effort setting." It builds into the product the looping patterns people previously set up themselves with `/goal` and similar tools. That lowers the barrier to entry and gives OpenAI a reason to keep improving the feature.
- Users can set a **custom time budget** in plain language, for example "I need this in two minutes" or "take 20 minutes, I prefer it polished." The host finds this more natural than tuning effort settings.

### 4. Benchmarks: what OpenAI chose to emphasize
- The host makes three general points about benchmarks:
  - which benchmarks matter keeps changing as old ones saturate;
  - real-world experience often differs from benchmark results;
  - the benchmarks a lab chooses to highlight show how it wants to position the model.
- OpenAI left out most abstract capability benchmarks and focused on **real-world professional tasks**:
  - **Vals Index** (knowledge work): 71.7%, 1–3 points ahead of Opus 5.5, Fable 5.2 and Gemini 4 Neon.
  - It also led on Terminal Bench Science, Harvey's Legal Agent Benchmark and Julius Deep Finance.
  - On the legal agent benchmark it scored 17.5%, more than twice Fable's score.
- **Cost per task was shown under every score.** The message: capability is roughly on par with Fable, at far lower cost.
  - **Terminal Bench 4.1:** about 1.5 points ahead of Fable, at under one-tenth of the cost.
  - **Frontier Code:** about 0.4 points behind Fable, at roughly one-fifth of the cost.
  - It was slightly cheaper than Gemini 4 Neon on both coding benchmarks.

### 5. Independent index results and the cost-efficiency story
- **Artificial Analysis Intelligence Index:** Astra scored 64 to Fable 5.2's 65. That is 2 points more than GPT-6.2 and 2 points ahead of Gemini 4 Neon, now third.
- **Cost to run the index:** Astra $6.13, Gemini 4 Neon $6.44, Fable 5.2 $26.54.
- Artificial Analysis attributed the gains to the model itself rather than more effort. Astra used only about 4,000 more tokens per task than its predecessor. Fable 5.2 used about 230,000 more tokens per task to reach its one-point lead.
- On the AA **Coding Index**, Astra set OpenAI's best score but stayed behind Gemini 4 Neon and the top three Claude models. Some observers think this score understates its real coding ability.
- **Pricing and access:**
  - Usage limits tripled for Plus, Pro and Business subscriptions.
  - API pricing is unchanged at $8 per million input tokens and $40 per million output tokens.
  - The model runs about 25% faster in both standard and fast modes.
- **Choosing the effort setting:** max effort is usually not worth the extra tokens.
  - Extra-high effort scored 62 on the AA index, equal to Gemini 4 Neon and 2 points below max.
  - Medium effort scored 57, matching GPT-6.2 at its top setting.
  - OpenAI highlighted medium-effort comparisons: at the setting people commonly use for daily work, Astra had the highest scores and lowest cost per task.

### 6. Early reviews: Every (Dan Shipper and team)
- Verdict: good, and it fixes much of what people disliked about 6.2. With Anthropic and Google pushing so hard, though, it wasn't enough to make most of the Every team switch back.
- It is fast, concise, cheap and action-oriented. The team also found it *too* fast, concise and action-oriented at times.
- It is a much better coder than 6.2. Staff writer Katie Parrott said she enjoyed writing with it again.
- Persistent mode looks promising, but it isn't yet clear how to tune it. It sometimes *lowered* scores on their benchmark.
- Their main criticism was "low on creativity and wow moments": it tends to do the same thing from run to run. That consistency has value but costs something.
- They were impressed by how quickly OpenAI corrected course after 6.2.

### 7. The "Aftershock" debate: what is economically possible?
- Matt Shumer, a developer and investor, had called 6.2 "utterly unusable." He said 6.3 "absolutely blew his mind."
- His main demo was **Aftershock**, an open-world game with fully destructible environments and near-AAA visuals, including a physics engine that can level a city block.
- Criticism followed:
  - His "one-shot" claim depended on heavy priming and Agent Swarm workflows.
  - A community note said he used over 300 billion tokens in three days, worth millions of dollars.
  - Broader concern: giving early testers effectively unlimited tokens hides what a normal user can actually do.
- Shumer's defense:
  - Most of the tokens went into planning multi-agent strategies.
  - Astra estimated the game itself at about $4,000 in API costs with caching, which fits within a $200/month Codex plan.
  - His advice: "Be ambitious."
- **Replication by Mark Kern ("Grummz")**, a veteran Blizzard game developer:
  - He rebuilt the game with a cyberpunk twist in about 4.5 hours.
  - It used 16% of his Pro subscription usage.
  - He concluded the attacks on Shumer were unfair, and that "you can definitely solo dev now."
- The host's view: earlier ultra-large models such as GPT-6 Astra, Fable 5.2 and Opus 5.5 had already changed what is **technically possible**. This release makes it **economically viable**, and democratizing creation depends on cost as much as capability.

### 8. Enthusiastic early tests: games and 3D
- **Theo (T3):** called it "the best model ever made" and said it should have been named GPT-7.
  - His recurring test game, *Fish Slop*, was a small submarine demo with earlier models.
  - With Astra it became about two hours of gameplay with missions and a large map, built from a vague description.
  - He renamed it *Slopwater* and made it publicly playable.
- **Blender and 3D demos:**
  - A reconstruction of San Francisco's Sutro Baths from historical blueprints and archival photos.
  - A 20-hour run that rebuilt the 144-year construction of the Sagrada Família as a cinematic time-lapse, using archives, blueprints and satellite imagery.
  - Remarks that it "feels like you're working with an actual 3D artist" and "might be 3D AGI."
- **Token Gremlin:** a full 3D world running in the browser, in a single HTML file under 15 MB with no external assets, built in 1 hour 11 minutes.
- The host recommends watching the video version because the visual comparisons with models from six months earlier are hard to describe in audio.

### 9. The backlash: hype and "Blender slop"
- Critic Dazem called OpenAI's campaign misleading. The model is strong in places, but it cannot one-shot an exceptional game or build a professional-quality game in 26 minutes. Dazem warned this would leave $200 subscribers frustrated and blaming themselves.
- Others were tired of the demo genre:
  - Sam Elliott complained the timeline becomes "absolute Blender slop for a week."
  - Martin Casado (a16z) joked about needing "more half-baked Blender and Three.js demos."
- The host has made this criticism before: judging a model by 3D renders is a poor guide for people who don't use it that way. This case is different, they argue, because native audio and video understanding is one of the model's two defining features.

### 10. Video understanding as the real unlock
- Riley Brown, who focuses on AI video creation, said he was "in shock." He explained that the model can:
  - process motion and sound together over time and revisit moments at a higher frame rate;
  - judge animation–sound sync, sarcastic versus serious tone, abrupt transitions, whether narration matches the picture, and whether camera movement is too fast to read.
- He thinks it may beat Gemini models at this; Claude can't do it.
- **Workflow:** an edit → render → watch → re-edit loop. The model records itself using an app or Blender scene, watches the recording, and finds improvements, including subtle ones in sound and pacing.
- His verdict: "without a doubt, the model of the year." The host notes that video is the use case Riley cares most about.
- The host's comparison to coding:
  - A year ago, people who don't code should still have paid attention to AI coding. The same applies to video now.
  - Coding is a "universal unlock" because its output becomes the input for many other things. Video is mainly an output.
  - Even so, the host expects many people who don't work with video today to be using it in their daily work within a year.

### 11. Industry reflection: a turning point for 3D and art
- The host suggests 6.3 Astra may be a "capstone moment" for the generation of models that began with Opus 5.5 and includes Gemini 4 Neon.
- **Daniel Vogel (COO, Epic Games):**
  - 3D work is shifting from manually sculpting, pushing vertices and texturing to creativity expressed through sketches, paintings and words, which AI turns into assets. Iteration happens through paintovers, markups and conversation.
  - Many artists are adopting these workflows quietly but avoid saying so publicly because of social pressure.
  - He acknowledges the loss for people whose identity is tied to the hand craft. Many Epic artists care more about realizing their vision, and in a commercial business with limited time, removing manual implementation frees creativity.
  - He expects the biggest change to game art since the move from 2D to 3D tools, possibly a larger one.
- **Claire Vo (How I AI):** said the model made her cry because it helps her "bridge imagination with hard skills" that had felt out of reach.
- **Host's closing caution:** first impressions often misjudge a model in either direction. Some early favourites later disappoint, and some models take time to show their strengths. The host plans to run their own tests.

## Key Concepts

- **GPT-6.3 Astra:** OpenAI's flagship model released in December 2026, positioned on cost efficiency and native multimodal understanding.
- **Native audio tokenization:** Turning audio directly into model tokens instead of transcribing it, which keeps tone and background sound.
- **Multi-frame video encoding:** Processing several video frames together instead of separate stills, making video analysis cheaper and more detailed.
- **Persistent mode:** A Codex and Responses API mode where the model keeps working and refining its output for up to 24 hours.
- **Custom time budget:** Telling the model in plain language how long it may spend on a task, as an alternative to effort settings.
- **Effort settings (medium / extra-high / max):** Levels of reasoning depth that trade token use and cost for quality.
- **Cost per task:** The dollar cost of completing a benchmark task, now shown next to accuracy in OpenAI's benchmark reporting.
- **Pareto frontier:** The set of models offering the best available score for a given cost; Astra is described as pushing it outward.
- **LVBench:** A benchmark of question answering over hour-long videos.
- **Vals Index:** A benchmark covering a range of real-world knowledge-work tasks.
- **Terminal Bench (4.1 / Science):** Benchmarks for agentic work in terminal environments, including coding and scientific tasks.
- **Frontier Code:** A coding benchmark used to compare frontier models.
- **Harvey's Legal Agent Benchmark:** A benchmark measuring agent performance on legal tasks.
- **Julius Deep Finance:** A benchmark of financial analysis tasks.
- **Artificial Analysis (AA) Intelligence / Coding Index:** Independent combined rankings of model intelligence and coding ability, reported with run costs.
- **Agent Swarms:** Many coordinated AI agents working in parallel on one large task, such as building a game.
- **`/goal` and looping systems:** User-built setups that keep an agent iterating toward a goal; persistent mode builds this into the product.
- **Edit–render–watch loop:** A workflow where the model produces media, watches the result and revises it on its own.
- **"Blender slop":** Critics' term for the flood of quick 3D and Three.js demos that follows model launches.
- **Democratization (capability × cost):** The host's framing that wider access to creation depends on affordability as well as capability.

## Summary

The host argues that GPT-6.3 Astra is a real recovery for OpenAI after the poorly received GPT-6.2. Its importance comes from two things rather than raw intelligence. First, cost: it roughly matches the leading models from Anthropic and Google, sometimes leading them, at a fraction of the cost per task, which turns what was technically possible into something economically practical. Second, native audio and video understanding lets the model watch, listen to and critique media directly, which enables self-correcting creative loops for video, 3D and game development. Persistent mode and plain-language time budgets also show AI products moving toward long, autonomous work. Reviews ranged from tempered praise (Every) to excitement (Theo, Riley Brown, Epic Games' Daniel Vogel), and the hype around demos drew justified pushback. The host's overall message is that this release may change who can build ambitious creative work, that video understanding deserves attention even from people who don't work with video, and that first impressions should be held loosely until longer testing shows what the model can really do.
