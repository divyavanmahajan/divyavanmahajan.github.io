---
title: "ServiceNow's Craft Sharing Protocol (CSP): Sharing What Agents Learn, and How to Run a CSP Store"
description: "What ServiceNow's open Craft Sharing Protocol does, how it fits next to MCP, A2A and Agent Skills, and step-by-step instructions to install the CSP CLI, run a local file-backed CSP store server, and publish and search your first craft."
pubDate: 2026-12-10
tags: ["csp", "servicenow", "ai-agents", "enterprise-context", "mcp", "open-standards"]
draft: false
---

Today I learned that the next open agent protocol is not about tools or other agents. It is about **what a person and their agent figured out together**. ServiceNow released the [Craft Sharing Protocol (CSP)](https://craftsharingprotocol.org/) on 9 December 2026: an open format and protocol for saving a solved problem as a "craft" that a colleague's agent can find and reuse.

(I first heard it called the "Context Sharing Protocol". The official name is Craft Sharing Protocol.)

## What it is

The [press release](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-releases-open-source-Craft-Sharing-Protocol-that-enables-enterprises-to-get-smarter-as-their-people-and-AI-agents-solve-problems/default.aspx) puts the problem simply. People teach their agents the step that makes the work succeed, such as the real cause of a bug. Then the session ends, and the next person starts from scratch. Memory features help one agent in one setup. Nothing passes that knowledge to colleagues.

The pieces:

- **Craft:** one learning record. A `CRAFT.md` file says what worked, why, and when it applies (and when not), with provenance and optional supporting files. Each published version is an immutable revision with a SHA-256 digest that clients verify before use.
- **Store:** a shared library of crafts with a sharing scope, hosted where you choose. The reference backends serve stores from a local folder or a GitHub repository.
- **Protocol:** a small set of JSON-RPC 2.0 methods (`stores/resolve`, `crafts/search`, `crafts/fetch`, `crafts/publish`, `crafts/update` and a few more), described in OpenRPC.
- **Reports** (reviews and warnings about a craft) are announced for the next release.

The [GitHub repo](https://github.com/craftsharingprotocol/craftsharingprotocol) holds the spec (version 0.19.0), a CLI, the two reference backends, a Python SDK, a browser inspector and a Claude Code plugin. Apache 2.0. Sebastien Paquet and Jordan Prince Tremblay of ServiceNow AI Research co-invented it.

## How it differs from MCP, A2A and skills

ServiceNow positions it next to the others: MCP connects agents to tools and data, A2A connects agents to each other, and CSP carries know-how. The [developer blog](https://www.servicenow.com/community/developer-blog/introducing-the-craft-sharing-protocol-an-open-protocol-for/ba-p/3628415) draws the line with Agent Skills well. A skill is written in advance by someone who sets out to teach a task. A craft is distilled from work that already happened.

Two design choices stand out:

- **A person approves every step:** creating, sharing, importing and updating. The CLI enforces it: a craft is cleaned for a destination, audited, and published only with the digest of the revision the person approved.
- **You own the storage.** A store is a folder or repository you control, with access enforced by the file system or GitHub.

## Status: early

- 29 launch partners, including Accenture, Box, Deloitte, E.ON, EY, Google Cloud, IBM and Replit, are piloting it for 60 days. That is not the same as their products supporting it.
- ServiceNow's own [announcement](https://www.servicenow.com/workflow/news/announcing-craft-sharing-protocol-csp.html) is candid: today it works with one AI tool (the only plugin shipped is for Claude Code), agents don't yet check for a craft every time they should, and reuse across teams is not yet proven.
- It is not one of the Linux Foundation's Agentic AI Foundation projects, where MCP, A2A and Agent Skills now live. Retiring stale crafts is an open question ([The New Stack](https://thenewstack.io/servicenow-craft-sharing-protocol/)).

## Set up CSP with Claude Code

If you use Claude Code, the plugin installs the CLI and creates a workspace (needs [uv](https://docs.astral.sh/uv/), and the GitHub CLI for GitHub stores):

```sh
claude plugin marketplace add craftsharingprotocol/craftsharingprotocol --sparse .claude-plugin
claude plugin install csp@craft-sharing-protocol
```

Then, inside Claude Code: `/csp:setup` creates the workspace in `~/.csp`, `/csp:capture` saves a lesson as a draft, `/csp:share` publishes it after your approval, and `/csp:discover` searches your stores.

## Set up the CLI and your own CSP store server

I tested this on macOS with the CLI version 0.19.0. A "server" in CSP is a **backend**: a process the client starts over stdio and talks to with JSON-RPC. The file backend serves stores from a local folder, so you need no network service.

**1. Install the CLI** (it installs the file and GitHub backends too):

```sh
git clone https://github.com/craftsharingprotocol/craftsharingprotocol
cd craftsharingprotocol
bash implementations/plugins/csp/scripts/install_csp_cli.sh
csp --version
```

**2. Create a workspace** (drafts, settings and store connections; `~/.csp` by default, or set `CSP_WORKSPACE`):

```sh
csp init workspace
csp init workspace --check      # "CSP setup is ready."
```

**3. Register a file backend.** `--root` is the folder it may serve; `--user-uri` is the identity recorded on writes (omit it for read-only):

```sh
mkdir -p ~/crafts && chmod 700 ~/crafts
csp servers add file --root ~/crafts --user-uri example.com/me
```

The backend refuses a store that anyone outside the owner and group can read. Use `0700` for yourself or `0770` with a group for a team share.

**4. Create a store** from a metadata file:

```sh
cat > store.json <<EOF
{"csp_spec": "0.19.0",
 "uri": "csp+file://$HOME/crafts/team",
 "name": "team",
 "description": "Team crafts for build and deploy fixes.",
 "guidelines": "Publish verified fixes with the steps and how you checked them.",
 "tags": ["build"],
 "curator": {"uri": "example.com/me"}}
EOF
csp store create "csp+file://$HOME/crafts/team" --metadata store.json
```

This writes `~/crafts/team/.csp_store/` with `csp_store.json`, a README and a `crafts/` folder.

**5. Use it as a search source and a publishing destination:**

```sh
csp store sources add "csp+file://$HOME/crafts/team" --alias team
csp store destinations add team
csp store destinations set-default team
```

**6. Write and draft a craft.** The frontmatter needs a name, description, kinds and contexts; the CLI adds the ID and provenance:

```sh
mkdir -p my-craft && cat > my-craft/CRAFT.md <<'EOF'
---
name: astro-build-stale-content
description: Fix an Astro build that misses new content files
kinds: [procedure]
applicability_contexts: [Astro static site build]
---
If `astro build` finishes but a new Markdown file is missing from `dist/`,
run the build again while no `astro dev` server is running, then check that
the page exists in `dist/` before you deploy.
EOF
csp craft create my-craft      # returns a draft craft URI
```

**7. Clean, audit and publish.** `clean` prepares a copy for the destination and returns its path and revision digest. Publishing needs that digest as your approval:

```sh
csp --output json craft clean "<draft craft URI>" --store team   # note craft_path and revision
csp craft audit "<craft_path>"
csp craft publish "<craft_path>" --approved-revision "<revision>" --store team
```

**8. Search:**

```sh
csp craft search "astro build missing content"
```

In my test, the search found the craft in the team store. To share with a team, put the store on a shared drive with group permissions, or use the GitHub backend instead: `csp servers add github`, then a `csp+https://github.com/<org>/<repo>` store, with access controlled by repository permissions. I didn't test the GitHub path.

To browse stores in a browser, the repo includes the CSP Inspector (`tools/inspector`).

## Why it matters

In my posts on [enterprise context](/posts/2026/12/enterprise-context-layers-compared/) and [Interoperable Context](/posts/2026/12/interoperable-context/), the open question was who owns the knowledge agents build up. CSP gives one answer for the most valuable and most perishable kind: fixes learned on the job, kept in a store you control and portable across agents. Its weak spots are the ones every knowledge base has. Someone has to curate crafts, retire stale ones, and prove they get reused. I'd pilot it on one team's recurring incidents before betting on it.

## References

- ServiceNow, "[ServiceNow releases open-source Craft Sharing Protocol...](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-releases-open-source-Craft-Sharing-Protocol-that-enables-enterprises-to-get-smarter-as-their-people-and-AI-agents-solve-problems/default.aspx)", press release, 9 December 2026.
- Miku Jha, "[Announcing the Craft Sharing Protocol (CSP)](https://www.servicenow.com/workflow/news/announcing-craft-sharing-protocol-csp.html)", ServiceNow Workflow, 9 December 2026.
- ServiceNow AI Research, "[Introducing the Craft Sharing Protocol](https://www.servicenow.com/community/developer-blog/introducing-the-craft-sharing-protocol-an-open-protocol-for/ba-p/3628415)", ServiceNow Community developer blog.
- [craftsharingprotocol/craftsharingprotocol](https://github.com/craftsharingprotocol/craftsharingprotocol) on GitHub and [craftsharingprotocol.org](https://craftsharingprotocol.org/).
- "[ServiceNow launches an open protocol for sharing AI agent lessons](https://thenewstack.io/servicenow-craft-sharing-protocol/)", The New Stack, December 2026.
