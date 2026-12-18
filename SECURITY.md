# Security, Privacy & Trust Model

A.ME (`AgentMesh`) is designed from the ground up as a **local-first, zero-telemetry, zero-API-markup** control plane for your AI coding agents. Because A.ME coordinates tools that access your local repositories and developer sessions, this document explains exactly where your code, credentials, and traffic live.

---

## Core Security Guarantees

| Area | Guarantee |
| :--- | :--- |
| **Source Code & Git Repos** | **100% local.** Your repositories stay on your own machines (MacBook, Mac mini, Linux hosts). A.ME never uploads your source code to any A.ME-hosted server. |
| **LLM Subscriptions & API Keys** | **Zero proxy, zero token markup.** A.ME invokes the `claude`, `codex`, and `antigravity` CLIs already authenticated on your own machines. We never intercept, resell, or store your LLM billing credentials. |
| **LAN Communication** | Control plane and worker nodes communicate directly over your local network (`127.0.0.1` / LAN WebSocket with token authentication and mDNS auto-discovery). |
| **Remote Mobile 2.0 Traffic (E2EE)** | Protected by **X25519 key agreement + Ed25519 identity verification + authenticated end-to-end encryption** between your cluster and your paired devices. |
| **Private Relay Ownership (BYO Cloudflare)** | You deploy the Cloudflare Durable Objects relay directly to **your own Cloudflare account** (Free Plan supported) using `mesh relay deploy --cluster-id <c-32hex>`. You can inspect the exact Worker source code exported locally via `mesh relay export` before deploying. The relay only forwards opaque encrypted frames and cannot decrypt prompts, diffs, or voice messages. |
| **Member & Workspace Isolation** | Multi-member clusters isolate per-member workspaces, sessions, Git/`gh` identity bindings, and `Private` vs. `LAN Visible` bot permissions. Mobile pairing QR codes are single-use and expire after 5 minutes. |
| **Verifiable Artifacts** | Every release publishes SHA-256 digests in [`latest.json`](https://amesh.dev/updates/latest.json), and [`install.sh`](https://amesh.dev/install.sh) verifies the SHA-256 checksum of `cua-driver` before installing. |

---

## What Is Inspectable vs. Binary-Distributed

To be completely transparent with the developer community:

- **Publicly inspectable in this repository & on `amesh.dev`**:
  - Official website, Cloudflare edge update proxy (`functions/updates/`), and release manifests
  - Headless node installer script ([`public/install.sh`](public/install.sh))
  - Machine-readable agent onboarding protocols ([`public/migrate.md`](public/migrate.md), [`public/relay.md`](public/relay.md), [`public/llms.txt`](public/llms.txt))
  - BYO Cloudflare Durable Objects relay Worker source (exported on-demand by `mesh relay export` before you deploy it)
- **Distributed as free local binaries**:
  - `A.ME.app` desktop client and `mesh` Rust CLI/control/node/MCP binary are currently distributed free of charge as prebuilt local-first binaries via GitHub Releases.

---

## Verifying Downloads

Verify your downloaded archive against the published SHA-256 hash in `latest.json`:

```bash
curl -fsSL https://amesh.dev/updates/latest.json
shasum -a 256 A.ME-*.zip
```

---

## Reporting a Vulnerability

If you discover a security vulnerability in A.ME, the mobile E2EE protocol, or the relay architecture:

1. **Please do not open a public GitHub Issue** with exploit details.
2. Use **[GitHub Private Vulnerability Reporting](../../security/advisories/new)** on this repository.
3. Include reproduction steps, affected version (`mesh --version` or desktop version), and impact assessment.

We aim to acknowledge security reports within **48 hours** and publish patched binaries with advisory notes promptly.
