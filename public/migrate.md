# A.ME Existing-Project Migration Protocol (`/migrate.md`)

> Machine-readable onboarding & migration playbook for AI coding agents (Antigravity, Claude Code, Codex, etc.).
> Always respond and author resident prompts in the **user's language**.

## Mission
Migrate an existing repository and its engineering workflow onto **A.ME (AgentMesh)** — transforming ad-hoc single-session coding into a resilient, multi-machine, autonomous resident-bot team without disrupting ongoing work or modifying production code prematurely.

## Hard Safety Rules (Non-Negotiable)
1. **Plan-first, zero surprises**: Complete Phase 1 (Audit) and Phase 2 (Proposal) and wait for explicit user approval **before** creating any resident bots, schedules, or modifying repository files.
2. **Never edit application code during migration**: Migration sets up topology, resident bots, memory templates, A2A routing, and schedules — do not refactor business code unless the user asks for a pilot issue in Phase 4.
3. **Never touch or print secrets/credentials**: Do not read, copy, or echo `.env`, API keys, SSH private keys, or token files into bot prompts or memory files.
4. **Always use native `mesh` CLI & `mesh_*` MCP tools**:
   - Resolve CLI: `MESH_CLI_COMMAND`, else `mesh` on `PATH`, else `/Applications/A.ME.app/Contents/Resources/bin/mesh` on macOS.
   - Run `mesh skill` before invoking mutating `mesh` CLI commands; pass multiline text via `--prompt-file` or `--message-file` (never shell heredocs).
   - Inside resident bot instructions, reference **only** native A.ME MCP tools (`mesh_discover`, `mesh_spawn`, `mesh_swarm_update`, `mesh_wait`, `mesh_diff`, `mesh_ask`, `mesh_send`, `mesh_check`, `mesh_report`, `mesh_schedule_create`) — never caller-local orchestration or timer tool names.
5. **Respect machine roles**: Never schedule heavy 24/7 resident bots or parallel worker waves onto a laptop configured as `collab` ("collaborate only") when an always-on host (`open`, e.g., Mac mini or Linux server) is available.

---

## Phase 1 — Read-Only Environment & Repository Audit

Execute these read-only checks before designing the team:

1. **Inspect cluster topology & capacity**:
   - Run `mesh status --json` and `mesh discover --json`.
   - Identify: always-on `open` nodes vs. `collab` laptops, available engines (`antigravity`, `codex`, `claude`), slot capacities, existing projects, and any existing resident bots (avoid duplicating live roles).
2. **Inspect the target repository**:
   - Read `AGENTS.md`, `CLAUDE.md`, `README.md`, `.github/workflows/`, `Makefile` / `scripts/`, and existing local skills if present.
   - Identify module/domain boundaries (e.g., backend services, API gateway, frontend, infra/deploy scripts).
   - Identify exact verification commands (lint, unit tests, integration tests) and deployment/rollback procedures.
   - If GitHub CLI (`gh`) is configured, inspect recent open Issues, PR velocity, labels, and recurring failure patterns.
3. **Determine recommended team tier** (match project complexity; never over-engineer):
   - **Lite (2 Resident Bots)** — Solo or small single-repo projects:
     1. `Delivery Owner` (coordinator): triages issues, spawns isolated-worktree workers, reviews diffs, runs verify commands, opens/merges PRs.
     2. `Ops & QA Watchdog` (coordinator, cron): monitors health/CI/logs, catches regressions, alerts Owner over A2A, triggers safe rollback if authorized.
   - **Standard (4 Resident Bots)** — Multi-module or frontend + backend projects:
     1. `Domain Owner A` & `Domain Owner B` (1–2 coordinators split along cohesive module boundaries, not overly fragmented).
     2. `Release & E2E Gatekeeper` (coordinator, cron): owns the **single serialized deploy lock**, batching/soak verification, and verified issue closure.
     3. `Ops Watchdog` (coordinator, cron): scheduled health/SLO checks with direct A2A alert routing to the responsible Domain Owner.
   - **Full Autonomous Org (5–6 Resident Bots)** — High-velocity production systems:
     - Standard 4 bots, plus:
     - `Feedback & UAT Triage` (coordinator): turns user reports/screenshots into reproducible GitHub issues, routes to module owners, and tracks fix verification.
     - `Architecture & Governance Auditor` (non-blocking coordinator, daily/weekly cron): **never blocks individual PRs**; audits recurring regressions, cross-module drift, and memory hygiene on a cadence.

---

## Phase 2 — Present Migration Blueprint for User Approval

Present a concise, scannable blueprint containing:
1. **Node & Engine Placement**: Which node hosts resident bots (always-on `open` node) vs. laptop (`collab` mode), plus model tiering strategy.
2. **Proposed Resident Team Table**: Bot name, responsibility boundary, target node, engine/tier, visibility (`private` vs. `public`/LAN-collaborative), and cron schedule (if any).
3. **A2A Routing Graph**: Exact handoff contracts (e.g., `Triage → Module Owner → Gatekeeper → Ops ⇄ Module Owner`).
4. **Verification & Release Guardrails**: Exact test/verify commands and whether deployments require human approval or serialized Gatekeeper soak checks.
5. **Memory & Context Hygiene Policy**: Per-bot `SOUL.md` + `memory/` structure and hot-memory byte budget.

Wait for explicit user confirmation (or adjustments) before proceeding to Phase 3.

---

## Phase 3 — Execute Migration (After User Approval)

Apply these 5 battle-tested production rules while instantiating the approved org:

1. **No Overlapping Ownership & No Blocking Pre-Merge Bureaucracy**:
   - Module Owners own solution design, parallel worker dispatch (`mesh_spawn` in isolated worktrees), diff review (`mesh_diff`), and verification.
   - Keep `Architecture Auditor` strictly non-blocking (scheduled trend & recurrence review only).
2. **Single Serialized Release Lock (`Gatekeeper`)**:
   - Coding workers can run at high concurrency, but production releases must funnel through ONE `Gatekeeper` with a serialized lock + post-deploy soak verification to prevent stale concurrent deploys from overwriting live releases.
3. **Model Tiering & Quota Protection**:
   - Reserve flagship reasoning models for Owners, hard architecture debugging, and tricky root-cause audits.
   - Instruct coordinators to spawn routine child workers (`role="ephemeral"`, `mode="executor"`) on fast/balanced tiers so high-end quota is never drained on boilerplate.
4. **Tiered Hot-Memory Hygiene**:
   - Keep each resident bot's active `SOUL.md` + `memory/*.md` compact (target `<= 16 KB` total hot memory, active state table `<= 4 KB`).
   - Archive closed issues, merged PR logs, and resolved incidents into `memory/archive/` on every maintenance turn so context stays fast and clean.
5. **A2A First, Human Escalation Only When Truly Needed**:
   - Instruct child workers to resolve code/contract ambiguities via `mesh_ask` with their parent coordinator before calling `mesh_report(status="blocked")`.
   - Reserve human blockers (`Question`) for genuine business/product trade-offs, which A.ME pushes directly to Desktop and Mobile 2.0 (E2EE) for 1-tap reply.

### Provisioning Steps
- Write each resident bot's system/bootstrap instructions to a temp file and spawn with:
  ```text
  mesh spawn --name "<Bot Name>" --node "<Always-On Node>" --role resident --mode coordinator --permission-mode bypass --prompt-file <temp_prompt_file> --wait --json
  ```
- Confirm each bot initializes its `SOUL.md` / `memory/` baseline and registers any approved recurring schedules via `mesh_schedule_create`.
- Summarize created bot IDs, schedules, and visibility settings clearly for the user.

---

## Phase 4 — Pilot Run, Mobile 2.0 & Day-7 Evolution

1. **Pilot Verification**: Offer to pick 1 low-risk open issue (or dry-run check) to verify the end-to-end loop: `Owner dispatch → isolated worktree worker → verify → Gatekeeper / PR`.
2. **Mobile 2.0 & Remote Access (Optional)**:
   - Remind admins they can enable **Remote Access** (BYO Cloudflare Durable Objects relay, zero VPN) in `Cluster Hub → Access & Permissions` (`mesh relay deploy --cluster-id <cluster_id>`), or follow `https://amesh.dev/relay.md` to deploy and verify it automatically.
   - Once enabled, admins and regular team members alike can open **Mobile** in Desktop, sign in with Google/GitHub/Apple, and scan their personal QR code to pair A.ME Mobile 2.0 (E2EE).
3. **Day-7 Workflow & Org Audit**:
   - Recommend running A.ME's built-in read-only **Project Workflow Audit** after 5–7 days of real runs to inspect median close time, rework rate, A2A bottlenecks, and apply 1-click org adjustments.
