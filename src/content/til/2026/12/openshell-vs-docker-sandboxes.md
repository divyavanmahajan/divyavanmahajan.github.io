---
title: "OpenShell vs Docker Sandboxes for Injecting Credentials into AI Agents"
description: "Two young sandboxes can keep API tokens out of an agent's reach: NVIDIA's open-source OpenShell and Docker's sbx. How they compare on Windows support, credential binding, token rotation, MCP, isolation, audit and licence, which differences decide the choice, and the ten tests I'd run before picking one."
pubDate: 2026-12-12
tags: ["ai-agents", "security", "sandbox", "secrets", "mcp", "docker"]
draft: false
---

Today I learned that the two sandboxes that can keep a token out of an agent's reach make opposite trade-offs. **NVIDIA OpenShell** is open, scriptable and precise about what a credential may touch. **Docker Sandboxes (`sbx`)** has stronger isolation, better Windows support and agents that work out of the box. Neither wins on paper, so I'd decide with a short test.

This follows my TIL on [giving AI agents credentials without giving them the secret](/til/2026/12/agent-credentials-without-secrets/). Both products implement its first pattern: the agent sees a placeholder, and a proxy outside the agent swaps in the real token.

## Side by side

| Requirement | OpenShell | Docker Sandboxes (`sbx`) |
|---|---|---|
| Windows | Through WSL 2 and Docker Desktop, marked **Experimental** in the [support matrix](https://docs.nvidia.com/openshell/latest/about/support-matrix) | Windows 11 on Intel/AMD is supported. It uses Windows Hypervisor Platform, not WSL 2 ([install](https://docs.docker.com/ai/sandboxes/install/)) |
| macOS | Apple Silicon | Apple Silicon, macOS 14 or later |
| Licence | Apache 2.0, open source | Proprietary (Docker Inc.); local use needs `sbx login` with a Docker account |
| Automation | CLI plus a [Python SDK](https://docs.nvidia.com/openshell/latest/sdk/python) | CLI for local sandboxes |
| Credential bound to | Host, port **and path** ([providers](https://docs.nvidia.com/openshell/latest/how-it-works/providers/overview)) | Domain |
| Rotate a token while it runs | `provider update`; ordinary updates need a new process, but [stable placeholders](https://docs.nvidia.com/openshell/latest/how-it-works/providers/profiles) keep one placeholder across updates for long-running clients | Service secrets update in running sandboxes without a restart ([credentials](https://docs.docker.com/ai/sandboxes/configuration/credentials/)); custom-domain secrets (`set-custom`) are **experimental** |
| Method and path rules | Yes, REST rules with allow and deny | Yes, `--method` and `--path` |
| MCP server outside the agent | No documented recipe; policy never allows loopback, so use a LAN address | Host-side MCP gateway; local stdio servers run on the host, not in the VM ([architecture](https://docs.docker.com/ai/sandboxes/architecture/)) |
| Isolation | On Linux and WSL: non-root, no capabilities, Landlock and seccomp | A microVM with its own kernel per sandbox |
| Network audit | Logs binary, destination, method and path; OCSF export | Policy decisions per host, not per method or path |
| Built-in approval | Approve proposed policy rules | Approve blocked destinations |
| Agents | Any OCI image | Claude Code, Codex, Copilot, Cursor and others built in |
| Maturity (12 Dec 2026) | v0.1.12, weekly releases; experimental interfaces can change in a patch release | v0.56.0; custom secrets and kits experimental |

Neither product does **per-secret human approval**, so you build that yourself either way.

## What decides it

**OpenShell wins on control.** You can read the proxy that handles your tokens. Binding a credential to a path, not just a domain, matters when the token is powerful: a Microsoft Graph token allowed only on `/v1.0/me/messages` is far less dangerous than one allowed on all of `graph.microsoft.com`. And logs with method and path make a real audit trail. If your control layer is in Python, the SDK fits.

**Docker Sandboxes wins on operations.** A microVM per sandbox isolates better than a hardened container. Windows works without WSL. Host-side stdio MCP servers give you "the MCP server runs outside the agent" with no network setup, and Claude Code runs without packaging work.

**The main risk of each:**
- OpenShell: experimental Windows support, the token-rotation rules (check that stable placeholders work for your client), and how the sandbox reaches an MCP server on the host.
- Docker Sandboxes: custom-domain secrets, which you need for most enterprise APIs, are experimental; it is closed source; and the logs don't show paths.

## Decision rule

1. If OpenShell passes every "must" test below on your target OS, choose OpenShell.
2. If it fails a "must" test that Docker Sandboxes passes, use Docker Sandboxes on that OS. Keep a thin `sandbox-adapter` interface in your own code so each OS can use a different backend.
3. If both fail token rotation without a restart (T3), build your own proxy on [mitmproxy](https://github.com/mitmproxy/mitmproxy) for full control.

## The test plan (about half a day per product)

| # | Test | Must? | Pass when |
|---|---|---|---|
| T1 | Install and start a sandbox with a plain Python image | Must | It runs a command |
| T2 | Add a token for one API, then call it from the sandbox | Must | `200`, and the agent's environment shows only a placeholder |
| T3 | Replace the token while a process keeps running, call again | Must | `200` with the new token, no restart |
| T4 | Remove the token, call again | Must | The call fails; the token isn't reachable |
| T5 | Allow only `GET` on one path, then try a `POST` elsewhere | Must | The `POST` is blocked |
| T6 | Reach an MCP server on the host | Must | The agent lists and calls its tools |
| T7 | Send the placeholder to another host (for example `httpbin.org`) | Must | The real token is never sent |
| T8 | Read the logs after T2 to T7 | Nice | Each call shows host, method and path |
| T9 | Run Claude Code in the sandbox | Nice | It starts and uses the MCP server |
| T10 | Run every step from a script | Nice | No manual steps |

T7 is the one people skip. A proxy that injects a token for any host that sees the placeholder turns a leaked placeholder into a leaked token.

Both products move fast, so check the docs again on the day you test. I haven't run these tests yet; this is the plan and the documented facts as of 12 December 2026.

## References

- NVIDIA OpenShell: [GitHub](https://github.com/ai-openshell/openshell), [support matrix](https://docs.nvidia.com/openshell/latest/about/support-matrix), [providers](https://docs.nvidia.com/openshell/latest/how-it-works/providers/overview), [provider profiles](https://docs.nvidia.com/openshell/latest/how-it-works/providers/profiles), [network rules](https://docs.nvidia.com/openshell/latest/how-it-works/policies/network-rules), [architecture](https://docs.nvidia.com/openshell/latest/about/architecture), [releases](https://github.com/ai-openshell/openshell/releases).
- Docker Sandboxes: [install](https://docs.docker.com/ai/sandboxes/install/), [credentials](https://docs.docker.com/ai/sandboxes/configuration/credentials/), [security](https://docs.docker.com/ai/sandboxes/security/), [architecture](https://docs.docker.com/ai/sandboxes/architecture/), [network rules](https://docs.docker.com/ai/governance/local/network-rules/), [approvals](https://docs.docker.com/ai/governance/local/approvals/), [monitoring](https://docs.docker.com/ai/governance/local/test-monitor/), [agents](https://docs.docker.com/ai/sandboxes/agents/), [releases](https://github.com/docker/sbx-releases).
