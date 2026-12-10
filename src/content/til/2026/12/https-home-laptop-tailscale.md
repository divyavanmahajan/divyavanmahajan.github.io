---
title: "HTTPS for a Laptop at Home Without Trusting a Self-Signed Certificate"
description: "Three ways to get HTTPS for a local dev server (mkcert, your own domain with Let's Encrypt, Tailscale), which ones avoid installing a root certificate on every device and which still work away from home, and the four commands I used with Tailscale."
pubDate: 2026-12-10
tags: ["https", "tailscale", "lets-encrypt", "local-development", "astro", "networking"]
draft: false
---

Today I learned that you can't make a certificate yourself and have other devices trust it without installing something. A browser trusts a certificate only when it chains to a root the device already knows. So for HTTPS on my home network with no warnings, the certificate has to come from a public authority like Let's Encrypt. Tailscale makes that a one-line job.

I wanted HTTPS for the preview server of this blog (Astro on port 4321) so I could check pages on my phone, at home and away.

## The three options

1. **mkcert.** It creates a local certificate authority and signs certificates for `localhost` or your LAN IP. It needs no domain and works offline. But you must install its root certificate on every phone and laptop, which is the step I wanted to avoid. Treat that root key like a password: anyone who has it can sign certificates your devices trust.
2. **Your own domain with Let's Encrypt.** Point a name such as `home.example.com` at the laptop's LAN address and get a real certificate through a DNS check (DNS-01), so the laptop never has to be reachable from the internet. Caddy or `certbot` with a DNS plugin can renew it automatically. Every device trusts it. But the name points to a home-only address, so it doesn't work away from home. Some routers also block public DNS answers that point to private addresses (DNS rebinding protection).
3. **Tailscale HTTPS.** Every machine on a tailnet gets a name like `laptop.tailnet-name.ts.net`, and Tailscale can get a Let's Encrypt certificate for it. The name works wherever the device is, over Tailscale's encrypted network, and nothing is opened to the internet. The catch: each device you browse from needs the Tailscale app.

I picked Tailscale, because it was the only option that works at home and away with nothing exposed.

## Setup

1. **Install Tailscale and log in** on the laptop and on your phone. On macOS, turn on *Launch at login* in the Tailscale menu so it reconnects after a restart.
2. **Enable HTTPS for the tailnet.** In the admin console, under DNS, MagicDNS must be on. Then click *Enable HTTPS*. This publishes your machine names in the public Certificate Transparency logs, so don't name machines after anything secret.
3. **Put HTTPS in front of the local server:**

   ```sh
   tailscale serve --bg 4321
   ```

   Tailscale gets the certificate, renews it, listens on port 443 of the tailnet address and proxies to `http://127.0.0.1:4321`. The `--bg` setting survives restarts. `tailscale serve status` shows it; `tailscale serve --https=443 off` removes it.
4. **Let the dev server accept the new host name.** Vite rejects unknown hosts with a 403 ("Blocked request. This host ... is not allowed"). In `astro.config.mjs`:

   ```js
   vite: {
     server: {
       allowedHosts: ['.ts.net', 'localhost', '127.0.0.1'],
     },
   },
   ```

## Check it

```sh
curl -s -o /dev/null -w "%{http_code} %{ssl_verify_result}\n" https://laptop.tailnet-name.ts.net/
echo | openssl s_client -connect laptop.tailnet-name.ts.net:443 2>/dev/null | openssl x509 -noout -issuer -enddate
```

I got `200 0` (0 means the certificate verified) and an issuer of Let's Encrypt, valid for three months and renewed by Tailscale.

## Things to know

- **`serve` is private; `funnel` is public.** `tailscale serve` is reachable only from devices on your tailnet. `tailscale funnel` would put the same site on the internet. Don't mix them up.
- **The dev server still has to run.** Tailscale proxies to it; it doesn't start it.
- **Plain IP addresses don't get certificates** this way. Use the `ts.net` name.
- **If you want your own name**, combine options 2 and 3: point `dev.example.com` at the laptop's Tailscale address (100.x.y.z) and get a Let's Encrypt certificate through DNS-01. It works anywhere, but you manage renewals yourself.

## References

- Tailscale, "[Enabling HTTPS](https://tailscale.com/kb/1153/enabling-https)" and "[tailscale serve](https://tailscale.com/kb/1312/serve)".
- [mkcert](https://github.com/FiloSottile/mkcert) on GitHub.
- Let's Encrypt, "[Challenge types](https://letsencrypt.org/docs/challenge-types/)" (DNS-01).
- Vite, "[server.allowedHosts](https://vite.dev/config/server-options#server-allowedhosts)".
