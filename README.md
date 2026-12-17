<h1 align="center">
  <a href="https://amesh.dev"><img src="public/assets/logo.png" alt="A.ME" width="56" valign="middle" /></a>&nbsp; A.ME
</h1>

<p align="center">
  <a href="https://github.com/wp3xpp/A.ME"><img src="https://img.shields.io/github/stars/wp3xpp/A.ME?style=flat&amp;label=%E2%98%85&amp;color=F43F5E" alt="GitHub stars" /></a>
  <a href="https://github.com/wp3xpp/A.ME/releases"><img src="https://img.shields.io/github/v/release/wp3xpp/A.ME?style=flat&amp;color=6366F1" alt="Latest release" /></a>
  <a href="https://amesh.dev"><img src="https://img.shields.io/badge/website-amesh.dev-111827?style=flat" alt="Website: amesh.dev" /></a>
  <img src="https://img.shields.io/badge/macOS%20%7C%20Linux%20%7C%20Windows-10B981?style=flat" alt="Supported platforms: macOS, Linux, Windows" />
</p>

<p align="center">
  <sub><strong>English</strong> · <a href="README.zh-CN.md">简体中文</a></sub>
</p>

<h2 align="center">Orchestrate across machines. Command from anywhere.</h2>

<p align="center">
  Local-first AI coding agent control plane uniting <strong>Antigravity</strong>, <strong>Codex</strong>, and <strong>Claude Code</strong> across your MacBook, Mac mini, Linux servers, and end-to-end encrypted <strong>Mobile 2.0</strong> — reusing your existing subscriptions with zero API markup and zero VPN.
</p>

<h3 align="center">
  <a href="https://amesh.dev"><ins>Download A.ME</ins></a>
  &nbsp;·&nbsp;
  <a href="https://amesh.dev/guide"><ins>Quickstart &amp; Migration →</ins></a>
  &nbsp;·&nbsp;
  <a href="https://amesh.dev/changelog"><ins>Changelog</ins></a>
</h3>

<p align="center">
  <img src="public/assets/art/showcase-swarm.webp" alt="A.ME Neural Swarm Graph coordinating parallel AI coding agents across Mac mini, MacBook, and Linux in isolated Git worktrees" width="960" />
</p>

---

## Why A.ME

<table>
<tr>
<td width="48%" valign="middle">

### Live Neural Swarm &amp; Isolated Worktrees

Give a complex task to a coordinator bot. It splits work across parallel workers in isolated Git worktrees, tracks live A2A signals, verifies diffs, and funnels deploys through a single serialized Release Gatekeeper — zero branch collisions, zero stale overwrite rollbacks.

[Quickstart Guide →](https://amesh.dev/guide)

</td>
<td width="52%">
  <img src="public/assets/art/showcase-workspace.webp" alt="A.ME workspace with inline Mermaid architecture diagrams, verified test badges, and integrated mesh CLI terminal" width="100%" />
</td>
</tr>
<tr>
<td width="48%" valign="middle">

### Quota-Aware &amp; Model-Tiered Routing

Stop hitting 5-hour rate limits on one machine while another sits idle. A.ME monitors live model-group headroom across every connected node, reserves flagship reasoning for Owners and hard debugging, routes routine child workers to fast balanced tiers, and shields turns with built-in stall watchdogs.

[How Scheduling Works →](https://amesh.dev/guide#rules)

</td>
<td width="52%">
  <img src="public/assets/art/showcase-quota.webp" alt="A.ME Cluster Hub showing live Antigravity, Codex, and Claude Code quota headroom across Mac mini, MacBook Pro, and Linux" width="100%" />
</td>
</tr>
<tr>
<td width="48%" valign="middle">

### 24/7 Resident Bots &amp; Detached Sidecar

Run autonomous Domain Owners, Release Gatekeepers, and Ops Watchdogs on an always-on Mac mini or Linux host with cron schedules and plain-Markdown hot memory (`SOUL.md` &amp; `memory/`). Update or close `A.ME.app` anytime — detached local nodes keep every running agent uninterrupted.

[Agent Migration Protocol →](https://amesh.dev/migrate.md)

</td>
<td width="52%">
  <img src="public/assets/art/card-sidecar.webp" alt="24/7 Resident Bots with cron schedules and detached sidecar protection during desktop updates" width="100%" />
</td>
</tr>
<tr>
<td width="48%" valign="middle">

### 1-Click Shift Handoff &amp; Native A2A Everywhere

Leaving your desk? Transfer any live session — context, memory, and cron schedules intact — from your laptop to an always-on host in one click. Or call `$agentmesh` right inside Antigravity, Claude Code, or Codex to offload work over native A2A.

[Daily Rhythm →](https://amesh.dev/guide#daily)

</td>
<td width="52%">
  <img src="public/assets/art/card-handoff.webp" alt="1-click shift handoff between MacBook and Mac mini plus native A2A invocation from Antigravity, Claude Code, and Codex" width="100%" />
</td>
</tr>
<tr>
<td width="48%" valign="middle">

### Dual-Path Roaming &amp; Zero-VPN Mobile 2.0 (E2EE)

Direct millisecond LAN routing at the office with automatic mDNS IP self-healing; seamless failover to your private **Cloudflare Durable Objects** relay (Free Plan supported) on 5G or home Wi-Fi with **X25519 + Ed25519 end-to-end encryption**. Zero VPN, zero OAuth setup — members self-bind Google/GitHub and scan their personal QR code to inspect swarms, send encrypted voice prompts, and tap-approve blockers.

[Private Relay Protocol →](https://amesh.dev/relay.md)

</td>
<td width="52%">
  <img src="public/assets/art/card-automesh.webp" alt="Zero-config LAN mDNS auto-discovery, Tailscale peering, and encrypted dual-path roaming across devices" width="100%" />
</td>
</tr>
</table>

---

## Agent-First Onboarding (Zero Manual Wiring)

Don't configure teams or Cloudflare workers by hand. A.ME publishes machine-readable protocols you can hand straight to **Antigravity**, **Claude Code**, or **Codex**:

| Goal | Hand this URL to your AI Agent | What it does |
| :--- | :--- | :--- |
| **Migrate an existing repo** | **[`https://amesh.dev/migrate.md`](https://amesh.dev/migrate.md)** | Audits your repo (`AGENTS.md`, CI, scripts, issues) read-only, proposes a Lite / Standard / Full resident team for your approval, then provisions bots, A2A routes &amp; crons. |
| **Deploy private Cloudflare Relay** | **[`https://amesh.dev/relay.md`](https://amesh.dev/relay.md)** | Checks `wrangler`, deploys a locked SQLite Durable Object relay on your Cloudflare Free Plan (`*.workers.dev` or custom domain), verifies `/health` &amp; `/c/<cluster_id>/health`, and hands back your HTTPS origin (zero OAuth config needed). |
| **LLM / Tool Discovery** | **[`https://amesh.dev/llms.txt`](https://amesh.dev/llms.txt)** | Canonical index of A.ME protocols, CLI installer, and release feeds. |

---

## Also in the Box

- **7-Day Read-Only Project Workflow Audit**: Analyzes real GitHub PR velocity, rework loops, A2A bottlenecks, and prompt bloat — prefers minimal invariants and applies 1-click org improvements only when evidence justifies it.
- **Per-Bot Visibility &amp; Member Isolation**: Switch any bot between `Private` and `LAN Visible` anytime; teammates get isolated workspaces while shared bots collaborate natively over A2A.
- **Built-in Browser &amp; Computer Control**: Ships bundled `cua-driver` MCP (background desktop &amp; isolated Chromium CDP without stealing cursor focus) plus optional headless **Playwright `browser` MCP** (`--browser`) for DOM/hover checks, console errors, network capture, and screenshots on both macOS and headless Linux.
- **Side Chat (Non-Blocking Progress Check)**: Ask a running agent about its live progress or inspect its memory files without interrupting its active turn.
- **Self-Service Mobile 2.0 Pairing**: Both admins and regular members sign in directly in Desktop and generate their own single-use 5-minute E2EE QR codes — no admin hand-holding.
- **Hot-Memory Hygiene**: Structured `SOUL.md` + `memory/` rotation keeps resident bots lean (`<= 16 KB`) and automatically archives closed tickets.

---

## Supported Engines

Reuses your existing local CLI subscriptions — no proxy keys, no token markup.

<p>
  <kbd>Antigravity (Gemini / Claude / GPT)</kbd> &nbsp;
  <kbd>OpenAI Codex CLI</kbd> &nbsp;
  <kbd>Claude Code</kbd>
</p>

---

## Install

### Desktop — macOS (Apple Silicon &amp; Intel)

- Download from **[amesh.dev](https://amesh.dev)** or **[GitHub Releases](https://github.com/wp3xpp/A.ME/releases/latest)**
- First launch auto-bootstraps your local node, syncs the `mesh` CLI, and installs the `$agentmesh` skill.

### Headless Compute Node — Linux &amp; macOS

One-line installer (automatically installs `mesh` + SHA-256 verified `cua-driver`):

```bash
curl -fsSL https://amesh.dev/install.sh | sh
```

Start a headless node with optional computer-use &amp; isolated headless Playwright browser QA:

```bash
mesh node \
  --control ws://<host>:7878/ws/node \
  --token <join-token> \
  --name "gpu-box" \
  --computer-use \
  --browser
```

### Private Zero-VPN Relay (Cloudflare Free Plan)

```bash
mesh relay deploy --cluster-id <c-32hex>
```

Or click **"Copy for Agent"** inside **A.ME Desktop → Cluster Hub → Access &amp; Permissions → Remote Access** and let your agent deploy and verify it automatically via [`/relay.md`](https://amesh.dev/relay.md).

---

## Update &amp; Release Endpoints

This repository hosts the official website (`amesh.dev`), agent protocols (`/migrate.md`, `/relay.md`, `/llms.txt`), Cloudflare edge update proxy, and signed release downloads:

- Website &amp; Quickstart: **[https://amesh.dev](https://amesh.dev)** · **[https://amesh.dev/guide](https://amesh.dev/guide)**
- Stable manifest: `https://amesh.dev/updates/latest.json`
- Beta manifest: `https://amesh.dev/updates/latest-beta.json`
- Release history: `https://amesh.dev/updates/releases.json`
- Edge download proxy: `https://amesh.dev/updates/download/<tag>/<filename>`
- Issues &amp; feedback: **[GitHub Issues](https://github.com/wp3xpp/A.ME/issues)**
