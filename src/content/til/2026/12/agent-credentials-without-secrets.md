---
title: "Giving AI Agents Credentials Without Giving Them the Secret"
description: "AI agents need short-lived tokens to call APIs, but anything in an agent's context can leak. The generic problem, five patterns that solve it (placeholders and an injection proxy, a broker behind MCP, OS token brokers, human approval per request, signed and encrypted delivery through an untrusted queue), and the open-source projects that implement parts of it."
pubDate: 2026-12-12
tags: ["ai-agents", "security", "secrets", "mcp", "sandbox", "credentials"]
draft: false
---

Today I learned that the safest way to give an AI agent an API token is to **not give it the token at all**. The agent gets a placeholder, and something outside the agent swaps in the real token on the way out, only for the requests you allow.

## The problem

Agents call APIs, so they need credentials. The usual shortcut is an API key in an environment variable or a config file. With agents that is risky for three reasons:

- **Anything the agent can read, it can repeat.** A prompt injection in a web page, an email or a tool result can ask the agent to print its environment or send a token somewhere.
- **Tokens outlive the task.** A long-lived key that leaks keeps working long after the job is done.
- **Logs show the identity, not the agent.** If many agents share one person's or one service's token, the target system can't tell which agent did what.

What you want instead: short-lived credentials, issued per task, scoped to the exact API calls needed, approved by a person when the risk is high, and audited on your side. Ideally the agent never sees the secret.

## Pattern 1: placeholders and an injection proxy

Run the agent in a sandbox (a container or microVM) whose only way out is an egress proxy. Its environment holds a placeholder such as `ph_9f3k...` instead of a token. The proxy holds the real token, and swaps it into the `Authorization` header only when the request matches an allowed host, method and path.

- The agent can't leak what it never had. If it prints its environment, it prints a placeholder.
- The proxy can refresh tokens on its own, and you can switch a placeholder on for a task and off again afterwards.
- Point clients at a local endpoint where you can. Intercepting TLS works for clients that can't change their base URL, but then limit the proxy's CA with name constraints so it can't sign certificates for anything else.
- The remaining big risk is escaping the sandbox: run rootless, don't mount the Docker socket or host folders, and drop all capabilities.

## Pattern 2: a broker behind MCP

The agent asks for access through a tool, for example an MCP server with a `request_secret` tool, instead of reading a secret. The MCP server runs outside the agent, applies policy, asks for approval if needed, and activates the placeholder. Because it is a real server, it needs real authentication: MCP's Streamable HTTP transport with `Origin` and `Host` checks and [OAuth 2.1](https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization), so another local process can't call it.

## Pattern 3: let the OS hold the refresh token

The broker needs a source of fresh tokens. For Microsoft Entra ID, the cleanest one is [MSAL](https://github.com/AzureAD/microsoft-authentication-library-for-python) with the operating system's broker (WAM on Windows, the SSO extension on macOS). You request exact scopes, and the refresh token stays inside the OS broker. Only short-lived access tokens leave it. The general rule: **refresh tokens, passwords and MFA seeds never leave the trusted side.**

## Pattern 4: a person approves each risky request

For high-risk scopes, ask a person before the token is issued. A messenger bot works well: send the agent name, the scope and the reason, and accept a 👍 for low-risk requests and a typed code for high-risk ones. If the approval channel is down, deny. A few rules make it robust: use a dedicated account for the bot, verify its safety numbers and never trust new keys automatically, identify approvers by a stable ID rather than a phone number, and let a standing approval expire (for example after an hour).

Be clear about what this protects against. An approval checked on the agent's side stops a confused or injected agent. It doesn't stop an attacker who controls the agent's machine. For that, the credential side has to verify the approval itself, for example with a passkey signature.

## Pattern 5: when the broker sits on another machine

Sometimes only a separate, locked-down machine can get the credentials, and policy forbids inbound connections on either side. Then both sides connect outward to a managed queue, and the queue becomes the only meeting point. Treat it as hostile:

- The agent side **signs** each request (ECDSA P-256 works on TPMs, Secure Enclaves and YubiKeys) with a request ID, scope, audience, expiry and nonce, and includes a **fresh public key** for the answer.
- The broker checks size, signature, certificate, deny list, time window, nonce and policy, in that order, then **encrypts** the response to that one-time key ([HPKE, RFC 9180](https://www.rfc-editor.org/rfc/rfc9180)). A new key per request gives forward secrecy.
- Status values (`pending`, `pending_approval`, `complete`, `denied`, `expired`) and polling follow the [device authorization grant (RFC 8628)](https://www.rfc-editor.org/rfc/rfc8628) and [CIBA](https://openid.net/specs/openid-client-initiated-backchannel-authentication-core-1_0.html). Pad secrets to fixed sizes so message length leaks nothing.
- Short queue retention cleans up by itself, and a write-once object store keeps the audit trail.
- Cloud access for the agent side can come from X.509 certificates exchanged for temporary credentials ([IAM Roles Anywhere](https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html)), so no long-lived cloud keys sit next to the agents.

Bank login apps such as Sweden's BankID use the same shape: outbound-only parties, a random order reference, polling, a short lifetime and human approval. The difference is that they trust an active central server. Here the middle is passive and untrusted, and all the security is end to end.

## Open-source building blocks

- [NVIDIA OpenShell](https://github.com/ai-openshell/openshell) (Apache 2.0, version 0.1.x): a sandbox runtime whose providers inject credentials through placeholders bound to host, port and path, and can be attached, updated and detached at runtime ([providers docs](https://docs.nvidia.com/openshell/latest/how-it-works/providers/overview.md)). Windows via WSL2 is experimental.
- [Docker Sandboxes](https://docs.docker.com/ai/sandboxes/): microVMs with a host-side proxy and [credential handling](https://docs.docker.com/ai/sandboxes/configuration/credentials/); custom secrets are experimental.
- [superfly/tokenizer](https://github.com/superfly/tokenizer): a proxy that injects third-party credentials from sealed secrets, a good model for encrypted hand-over.
- [mathematic-inc/earl](https://github.com/mathematic-inc/earl) and [engseclabs/iam-agent-proxy](https://github.com/engseclabs/iam-agent-proxy): templates for allowed operations, and a record mode to build an allow-list from real traffic.
- [smallstep/certificates](https://github.com/smallstep/certificates): a small CA for agent certificates. [signal-cli](https://github.com/AsamK/signal-cli): a scriptable messenger client for approvals.
- Not a fit: [cyberark/secretless-broker](https://github.com/cyberark/secretless-broker) has no client authentication, and file-transfer tools like croc need a relay server.

What I didn't find in one project: a token source for a sandbox proxy, per-request human approval, delivery through a passive store, and a write-once audit on both sides. So the practical plan is a thin control layer (MCP server, policy, approval, token source, audit) on top of an existing sandbox.

## What I'd do

1. Start local: agent in a sandbox, placeholder in its environment, injection proxy with an allow-list of host, method and path.
2. Put the token request behind an authenticated MCP tool, and log every request on your side.
3. Hand out access tokens only, with the shortest lifetime the task allows.
4. Add human approval for the scopes that can do damage.
5. Only then build cross-machine delivery, with signatures and encryption that don't depend on the queue being honest.

This is the control-plane side of the [agent harness](/posts/2026/12/agent-harness-compared/): who may act, with which identity, and how you prove it afterwards.
