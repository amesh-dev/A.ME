# Frequently Asked Questions (FAQ)

## General & Positioning

### How is A.ME different from single-machine tools like Orca, Claude Squad, Conductor, or tmux wrappers?

Single-machine tools are great when you run parallel Git worktrees on one laptop. A.ME solves the **next bottleneck** once you run real multi-agent workflows daily:

1. **Multi-machine pooling**: Combine your MacBook, always-on Mac mini, and Linux boxes into one cluster.
2. **Quota-aware routing across machines**: When one machine or subscription approaches a 5-hour rate limit, A.ME routes new child workers to nodes with available headroom across **Antigravity**, **Codex**, and **Claude Code** — reusing your existing subscriptions with zero API markup.
3. **Zero-VPN E2EE Mobile 2.0**: Monitor the live Neural Swarm Graph, send encrypted voice prompts, and tap-approve blockers from your phone on 5G via your own Cloudflare Free Plan Durable Objects relay.
4. **24/7 Resident Bots & 1-click shift handoff**: Close your laptop at the end of the day and hand active sessions, cron schedules, and hot memory (`SOUL.md` + `memory/`) to an always-on host without interruption.

### Is A.ME free? Is there any token markup?

**Yes, A.ME is free for personal and team local-first use, with zero API proxy and zero token markup.** A.ME directly runs the `claude`, `codex`, and `antigravity` CLIs you already subscribe to on your own hardware.

### Is A.ME open source?

The core desktop app and Rust daemon (`mesh`) are currently **source-closed free local-first software**, while the website, edge update proxy, installer script (`install.sh`), machine-readable agent protocols (`/migrate.md`, `/relay.md`), and the BYO Cloudflare relay worker exported by `mesh relay export` are fully inspectable. See [`SECURITY.md`](SECURITY.md) for our complete local-first privacy and E2EE architecture.

---

## Installation & Platforms

### Which platforms are supported?

- **Desktop App (`A.ME`)**: macOS Apple Silicon (`brew install --cask --no-quarantine amesh-dev/tap/ame` or `.dmg`) and Linux `x86_64` (`.AppImage` &amp; `.deb` on [GitHub Releases](https://github.com/amesh-dev/A.ME/releases/latest)); Intel macOS and Windows are tracked on [Roadmap Issue #2](https://github.com/amesh-dev/A.ME/issues/2).
- **Headless Compute Nodes (`mesh node`)**: macOS (`arm64`) and Linux (`x64` &amp; `arm64`) servers (`curl -fsSL https://amesh.dev/install.sh | sh`).
- **Mobile 2.0**: iOS &amp; Android via E2EE Web PWA (scan QR code in Desktop — no App Store install or VPN required).

### Why does macOS Gatekeeper show a warning on first launch?

Until Apple Developer ID notarization is enabled on CI releases, macOS quarantines binaries downloaded from the browser. After dragging `A.ME.app` into `/Applications`, run:

```bash
xattr -dr com.apple.quarantine /Applications/A.ME.app
```

You can also verify the exact SHA-256 digest against [`https://amesh.dev/updates/latest.json`](https://amesh.dev/updates/latest.json).

---

## Mobile 2.0 & Private Relay

### Do I need Tailscale, WireGuard, or a paid VPS for remote mobile access?

**No.** At the office or home LAN, A.ME connects directly at millisecond latency with mDNS IP auto-healing. When you leave LAN (5G / coffee shop), it roams seamlessly through a **private Cloudflare Durable Objects relay** deployed on your own **Cloudflare Free Plan** (`mesh relay deploy --cluster-id <c-32hex>`).

### Can the relay or Cloudflare read my prompts or code?

**No.** All Mobile 2.0 ↔ Cluster payloads (chat, diffs, approvals, voice messages) are end-to-end encrypted using **X25519 + Ed25519** before leaving your device. The Cloudflare relay only routes opaque ciphertext locked to your `cluster_id`.

### Do I have to configure Google/GitHub OAuth manually for my private relay?

**No.** The official static shell (`relay.amesh.dev/app/pair?c=...&r=<your-byo-relay>`) handles zero-config OAuth sign-in while 100% of your E2EE WebSocket/HTTP traffic connects directly to your private Cloudflare relay origin.

---

## Agent-First Setup

### How do I migrate an existing project to A.ME without reading 20 pages of docs?

Hand **[`https://amesh.dev/migrate.md`](https://amesh.dev/migrate.md)** straight to **Claude Code**, **Codex**, or **Antigravity**. Your agent will read-only audit your repository (`AGENTS.md`, CI, scripts, open issues), propose a Lite / Standard / Full resident bot team for your approval, and provision bots, A2A routes, and cron schedules automatically.
