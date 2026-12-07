---
title: 15 Ways to Do More With AI Right Now
description: >-
  This episode of The AI Daily Brief, a daily podcast and video about AI news,
  is a weekend "Long Reads" / "operator's cut" episode. The transcript does not
  name the host or give an affiliation. The host lists 15 practical ways people
  can get more o...
pubDate: 2026-12-06T00:00:00.000Z
type: episode
tags:
  - ai-coding
  - generative-media
  - anthropic
url: 'https://www.patreon.com/posts/177422801'
draft: false
---
## Overview

This episode of **The AI Daily Brief**, a daily podcast and video about AI news, is a weekend "Long Reads" / "operator's cut" episode. The transcript does not name the host or give an affiliation. The host lists 15 practical ways people can get more out of today's AI tools, mostly for work. The point is that recent weeks have been full of policy, security and big-picture debate, but the reason to work through those issues is what the tools can do. The host thinks most people could be getting much more from them right now. The tips cover mindset (seeing yourself as director and editor), interfaces (Claude Code, Codex, the "monothread"), context hygiene, model and agent tests, team practices, and planning for 2027.

**Source video:** No URL was given with the transcript.

## Prerequisites

- Familiarity with the major AI assistants: ChatGPT, Claude (including Cowork), Gemini.
- A basic idea of **agentic AI**: a main "coordinator" agent that starts up sub-agents to do parts of a task.
- Awareness of coding-agent tools such as **Claude Code** and **OpenAI Codex**. You do not need to be able to code.
- A general idea of how AI tools keep **context** (memory, project files, conversation history) and how it can be lost through **compaction**.
- Optional: knowledge of common developer services (GitHub, Vercel) and generative image and video models.

## Main Points

### Honorable mention: use voice more
- For every tip, the host recommends talking to AI by voice more often, either through a dictation tool such as Whisper or the built-in voice modes in apps like ChatGPT.
- Writing is still useful for organizing your thoughts, but for fast, back-and-forth AI work, voice is much quicker.
- The host notes that older generations (boomers, Gen X, elder millennials) may find this awkward at first.

### 1. Retry things that used to fail
- Many people have written off use cases because earlier models could not handle them.
- After two or three model releases, those abilities may now work. The host points to Opus 4.5 and Opus 5.5 as models whose quiet capability jumps opened up new uses.
- People only find these gains by trying again, so it is worth listing the tasks you once hoped AI could do.
- Example: an article from Every on getting AI to write in your own voice. The host is not yet convinced but admits this may be their own bias.

### 2. See yourself as director and, even more, as editor
- **Director:** with agent harnesses, you set goals, limits and guardrails, review first drafts and give feedback. You manage a team of AI workers instead of doing the work yourself.
- **Editor:** the harder adjustment. For the host's new podcast *How We Got Here*, AI drafts a 5,000–6,000-word companion essay from the episode transcript. Editing it took so long that the host built a custom CMS to edit it line by line.
- The host's conclusion: editing is not a distraction from the real work. It *is* the real work, because the essay could not exist at all without AI.
- Refusing to accept these new and sometimes painful tasks is how we end up in "a world of slop."
- A light example: an image made with GPT Image 2.6 still showed a woman with three arms, which careful editing would catch.

### 3. Move ordinary work into Claude Code or Codex
- Chat interfaces and coding interfaces are blending together, but the labs try out new features and interaction ideas in Claude Code and Codex first.
- One example is **Claude Code projects**, where the monothread approach lives.
- Even non-coders should try running ordinary work there, such as an ongoing brainstorm or a marketing campaign, to see how the experience differs.

### 4. Replace a traditional deliverable with a website
- This builds on an earlier episode: instead of a slide deck, spreadsheet or report, build an HTML site as the final product.
- Where this beats the old format can only be found by experimenting, and it won't be everywhere.
- Suggested starting point: an end-of-year report done as a website.
- A website lets different readers follow their own interests (for example finances, campaign examples, or the overall story) in a way a click-through presentation cannot.

### 5. Build one small personal tool
- For people already making websites in place of PowerPoints: build one narrow tool for a specific need that off-the-shelf software doesn't meet, or that would cost too much to buy.
- The most common example from the previous week's personal-software episode was the **personal CRM**.
- The host's own example is a custom CMS for the *How We Got Here* site instead of something like Substack.
- Benefits: you learn how far the build tools go, and you get practice connecting services such as Vercel, GitHub, and image or video model APIs.

### 6. Get practice with the monothread
- The host compares it to the shift from organizing files in folders to finding them with search (Spotlight). Where a file sits matters less, but folders still have uses.
- **Old Claude projects** (still under the same name) work like folders: separate sessions grouped together with shared context and files.
- **New projects** have one main thread with a coordinator agent. It creates and maintains subthreads, which fold away into a right-side panel and can be opened to see their full history.
- Applied to AI Daily Brief: instead of separate projects for social clips, episode ideas, custom software and sponsors, one monothread handles everything.
- Some people will find this messy or intimidating. The host finds it fits how they work, expects the labs to keep offering both styles, and recommends practicing with the new one.

### 7. Run a context audit
- Ask Claude, Codex, Gemini or whatever you use to review everything it can access about you, your work and your projects.
- You may find that context you assumed it had was never there, or was lost to compaction, moves between tools, or differences between models and harnesses.
- Better-organized context almost always improves results. The host says this is especially worth doing heading into the new year.

### 8. Try Gemini 4 Neon
- Since Opus 4.5 started the agent era, Google's models have mostly been out of the running, especially for coding.
- The host reports that on OpenRouter and T3Code, Gemini, and Neon in particular, is taking spending away from Anthropic and also OpenAI.
- The host uses Neon as a **different kind of thinking partner** for planning, strategy and content structure. OpenAI and Anthropic models tend to see the world the same way and give similar suggestions, while Gemini thinks differently.
- At the least, it is useful as a second opinion. If you can't add it now, keep an eye on it going into next year.

### 9. Test personal agents
- The personal agents named are Muse, Dots, Duet and Grokbot, and each company is reworking its experience a lot.
- If you can use several, give two to four of them the same task and compare. If you are tied to one ecosystem, still test where a personal agent fits.
- The host prefers **Claude's Duet** because it has no human-like persona, cute name or icon, and because so much of the host's work already runs through Claude.
- Current uses:
  - A running to-do and ideas list, replacing the host's earlier use of Notion and updated from a phone.
  - Connected to the AI Daily Brief email and Google Drive, where it drafts many email replies.
  - Helping maintain next year's sponsor calendar.
- Advice: don't avoid these tools because they are marketed for restaurant bookings or flights. The real value may be elsewhere.

### 10. Experiment with a team agent
- The host predicts a major 2027 theme: once people are comfortable with their personal agents, the next step is agents that sit where one person's work meets another's.
- The labs aren't doing much to support this yet.
- The host plans to turn the personal agents from their content process (especially for *How We Got Here*) into software that manages those agents and sits between people. They admit they have few specific suggestions so far.

### 11. Write an AI tips document for your team
- It can be as short as your three favorite use cases and why they help, or a single best practice, such as a markdown template for passing context between tasks.
- Everyone is new at this. People who look advanced have usually just spent more time on it.
- Many people lack time to experiment, so writing up what you've learned is one of the most useful things you can do.
- Idea: if everyone in a company shared their single most valuable AI use each month, adoption would speed up sharply.

### 12. Make a video
- Following an earlier operator's cut episode: act as director, open Claude Code or Codex, connect it to a service such as fal that gives access to many video-generation models, and pick an idea where video would actually help communicate.
- The host sees this as opening up video for both communication and entertainment.

### 13 & 14. Do a 2027 AI work audit and draft your AI resolutions
- **Work audit:** give your preferred agent as much access as you can and ask what work you should hand to it next year.
- You don't always have to tell AI how it can help. It may suggest ideas that are better than, or at least different from, your own.
- The audit can feed into specific goals for the new year (**AI resolutions**) aimed at making it your best work year yet.

### 15. Just ask the AI how to do it
- Example: a friend who runs a store and several fashion businesses asked whether Claude could be her marketing lead. The host said yes, and that the best way to start is to ask Claude.
- Instead of watching YouTube tutorials on AI video, describe your goals and the assets you have, and let Claude design a process and pipeline.
- Even when the AI doesn't know something, it can research it faster than people can, for example which tools are best for making and integrating animations.
- Caveats: the AI won't always be right, and asking it doesn't mean giving up your role as director. But things change so fast that many "best practices" are best figured out fresh from the newest information.

## Key Concepts

- **Operator's cut:** the host's name for a loosely structured, practical episode about using AI, as opposed to analysis of news or policy.
- **Director mindset:** treating yourself as the manager of AI agents who sets goals, limits and feedback, instead of doing the work.
- **Editor mindset:** accepting that reviewing and refining AI output is now central to the job and is what keeps work from becoming "slop."
- **Slop:** low-quality AI output published without enough human editing.
- **Agent harness:** the environment (such as Claude Code or Codex) in which a coordinator agent creates and manages sub-agents.
- **Claude Code / Codex:** coding-agent tools from Anthropic and OpenAI where the labs first launch new interaction features.
- **Monothread:** a project setup with one main thread and one coordinator agent that creates and maintains collapsible subthreads, replacing separate folder-style sessions.
- **Folder-style projects:** the older Claude project model, which groups separate sessions that share context and files.
- **Context audit:** asking an AI to review all the information it has about you and your work, to find gaps and lost context.
- **Compaction:** the process by which AI tools shorten earlier conversation history, which can lose context.
- **Personal software:** small, custom tools built for a specific personal need, such as a personal CRM or a custom CMS.
- **Gemini 4 Neon:** a Google model the host recommends as a strategic thinking partner that approaches problems differently from OpenAI and Anthropic models.
- **Personal agents (Muse, Dots, Duet, Grokbot):** the labs' general-purpose personal assistant agents. Duet is Claude's.
- **Team agent:** an agent that sits where several people's work connects. The host expects this to be a major theme in 2027.
- **AI tips document:** a short shared write-up of your most valuable AI uses or best practices.
- **AI work audit:** asking an agent with broad access to your work to suggest what it should help with in the coming year.
- **AI resolutions:** specific goals for using AI in the new year.
- **fal:** a platform (transcribed as "Fowl") giving access to many video-generation models, which can be connected to a coding agent.

## Summary

The host argues that today's AI tools could be doing much more for most people than they currently are, and that the gains come from hands-on experimentation, not from waiting for the right instructions. The 15 tips are: retry use cases that once failed; accept a new role as director and especially as editor of AI output; move everyday work into Claude Code or Codex and practice with the monothread; replace traditional deliverables with websites and small personal tools; audit the context your AI has about you; try different models (Gemini 4 Neon) and personal agents (such as Duet) as thinking partners and for routine chores; start exploring team agents; share what you learn through an AI tips document; try making a video; run a 2027 AI work audit and set AI resolutions; and above all, ask the AI how to do whatever you are attempting. The host's main message is that best practices are changing so quickly that the most reliable approach is to keep trying, stay in the director's seat, and use the AI itself to work out the newest way of doing things.
