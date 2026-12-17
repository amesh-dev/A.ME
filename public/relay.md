# A.ME Private Cloudflare Relay Deployment Protocol (`/relay.md`)

> Machine-readable deployment playbook for AI coding agents (Antigravity, Claude Code, Codex, etc.).
> Always respond in the **user's language**.

## Mission
Deploy a private, zero-VPN **A.ME Cloudflare Durable Objects Relay Worker** (`amesh-relay`) under the user's own Cloudflare account (Cloudflare Workers **Free Plan** supported), verify cluster isolation, and hand back the verified HTTPS origin so the user can activate Remote Access and Mobile 2.0 (X25519 + Ed25519 E2EE) in seconds.

## Hard Safety Rules (Non-Negotiable)
1. **Never leak or fabricate credentials**: Never search for, read, echo, or commit `CLOUDFLARE_API_TOKEN`, A.ME admin tokens, device tokens, or `.env` files. If Cloudflare CLI is not logged in, pause and ask the user to authenticate.
2. **Always lock `--cluster-id`**: Never deploy an open relay without locking `ALLOWED_CLUSTER_IDS` to the user's exact `cluster_id` (`c-<32 lowercase hex chars>`). Never guess or invent a `cluster_id`.
3. **Preserve SQLite Durable Object migrations**: `mesh relay deploy` generates `wrangler.jsonc` with `new_sqlite_classes: ["ClusterRelayDO"]` so **Cloudflare Free Plan** works out of the box. Do **not** rewrite it to legacy non-SQLite Durable Objects (which require a paid plan).
4. **Never modify the user's business repository**: Export and deploy exclusively inside `~/.agentmesh/relay-worker` (or the path specified via `--dir`).
5. **Confirm before mutating**: Present the Phase 1 check summary + deployment mode (default `*.workers.dev` vs. custom domain) and confirm any missing input (`cluster_id` or custom domain) before deploying.

---

## Phase 1 — Read-Only Pre-Flight Audit

Run these read-only checks first:

1. **Locate the `mesh` CLI**:
   - Check `MESH_CLI_COMMAND`, then `command -v mesh`, then `/Applications/A.ME.app/Contents/Resources/bin/mesh` (macOS).
   - Verify relay subcommand support with `<mesh> relay deploy --help`.
   - Confirm exact supported flags:
     ```text
     mesh relay deploy --cluster-id <c-32hex> [--name <worker-name>] [--dir <path>] [--export-only] [--relay-only]
     ```
     (Default `--name`: `amesh-relay`; default `--dir`: `~/.agentmesh/relay-worker`.)
2. **Verify `cluster_id`**:
   - Pattern: `^c-[0-9a-f]{32}$`.
   - If the user already passed `cluster_id` in the prompt (e.g., copied from A.ME Desktop), validate the format.
   - If missing, pause and ask the user to copy it from **A.ME Desktop → Cluster Hub → Access & Permissions → Remote Access** (it appears inside the displayed `mesh relay deploy --cluster-id c-...` command). Do not read desktop config secret files to extract tokens.
3. **Check Node / Wrangler & Cloudflare login**:
   - Check `node -v` and `npx --yes wrangler@4 whoami`.
   - **If logged in**: note the Cloudflare account name/email and continue.
   - **If NOT logged in**: pause and ask the user to choose one:
     - **Option A (Interactive browser login — easiest)**: Run `npx --yes wrangler@4 login` in their terminal and complete browser OAuth, then reply to continue.
     - **Option B (Scoped API Token)**: Export `CLOUDFLARE_API_TOKEN` in the shell (Cloudflare permission template: *Edit Cloudflare Workers*, plus *Zone DNS Edit* only if binding a custom domain). Never paste the token into chat.
4. **Ask deployment mode (if not already stated by the user)**:
   - **Fast Free (`*.workers.dev`)** — Zero domain needed, works immediately on Cloudflare Free Plan.
   - **Custom Domain (e.g. `relay.example.com`)** — Recommended for mainland China / restricted networks and clean Mobile 2.0 PWA URLs. Requires the root domain's DNS to already be managed on the same Cloudflare account.

---

## Phase 2 — Export & Deploy Locked Relay Worker

By default, `mesh relay deploy` bundles:
- `src/index.ts` — X25519/Ed25519 zero-plaintext relay + `ClusterRelayDO` SQLite Durable Object.
- `wrangler.jsonc` — locked `vars.ALLOWED_CLUSTER_IDS = "<CLUSTER_ID>"` and `new_sqlite_classes: ["ClusterRelayDO"]`.
- `public/` — unified **A.ME Mobile 2.0 E2EE Web PWA** (`/` redirects browser HTML requests to `/app/`), unless `--relay-only` is passed.

### Path A — Fast Free (`*.workers.dev`)
Run directly:
```bash
<mesh> relay deploy --cluster-id <CLUSTER_ID>
```
(Optionally pass `--name <worker-name>` if `amesh-relay` is already taken on the user's account, or `--relay-only` if they do not want the Mobile 2.0 Web PWA hosted on this Worker.)

### Path B — Custom Domain (`relay.yourdomain.com`)
1. Export without deploying yet:
   ```bash
   <mesh> relay deploy --cluster-id <CLUSTER_ID> --export-only
   ```
2. Open `~/.agentmesh/relay-worker/wrangler.jsonc` and verify:
   - `vars.ALLOWED_CLUSTER_IDS` equals `<CLUSTER_ID>`.
   - `migrations` keeps `new_sqlite_classes: ["ClusterRelayDO"]`.
   - Add the custom domain route at top level (keep existing `assets` and `durable_objects` intact):
     ```jsonc
     "routes": [
       { "pattern": "<CUSTOM_DOMAIN>", "custom_domain": true }
     ],
     ```
3. Deploy from the exported directory:
   ```bash
   cd ~/.agentmesh/relay-worker && npx --yes wrangler@4 deploy
   ```
   Cloudflare automatically provisions the DNS record and TLS certificate for `<CUSTOM_DOMAIN>` (usually ready in 10–60 seconds).

### Known Pitfalls & Deterministic Fixes
- **First-time `workers.dev` onboarding prompt**: If Wrangler says no `workers.dev` subdomain is registered yet, pause and guide the user to Cloudflare Dashboard → *Workers & Pages* to claim their free subdomain once, then rerun deploy.
- **Network timeout / TLS error behind local proxy**: Retry with the user's proxy env vars (e.g. `HTTPS_PROXY` / `ALL_PROXY`). Note: A.ME's `mesh-control` already honors macOS/Linux system proxies automatically.
- **Custom domain DNS conflict (`10010` / record exists)**: Inform the user to remove any conflicting manual `A` / `AAAA` / `CNAME` record for `<CUSTOM_DOMAIN>` in Cloudflare DNS so Cloudflare Custom Domains can manage it cleanly.
- **Updating an existing relay later**: Re-running `<mesh> relay deploy --cluster-id <CLUSTER_ID> --export-only` overwrites exported files — if the user uses a custom domain, re-check that `routes` is preserved in `wrangler.jsonc` before `wrangler deploy`.

---

## Phase 3 — Verify Deployed Relay End-to-End

Before declaring success, verify both endpoints against `<RELAY_URL>` (e.g. `https://amesh-relay.<subdomain>.workers.dev` or `https://<CUSTOM_DOMAIN>`):

1. **Root health check**:
   ```bash
   curl -fsS "<RELAY_URL>/health"
   ```
   Must return HTTP `200` with JSON: `{"ok":true,"service":"amesh-relay"}`.
2. **Cluster allowlist check**:
   ```bash
   curl -sS -o /dev/null -w "%{http_code}\n" "<RELAY_URL>/c/<CLUSTER_ID>/health"
   ```
   - **`200` or `503` = PASS**: The relay authorizes `<CLUSTER_ID>` (`503` simply means the host control plane has not connected its tunnel yet — completely expected before Step 3!).
   - **`403` = FAIL**: `ALLOWED_CLUSTER_IDS` does not match `<CLUSTER_ID>`. Fix `wrangler.jsonc` and redeploy.
   - **`404` / DNS error**: Wait 15–30s for custom domain TLS/DNS propagation and retry once.
3. **Activate in A.ME Desktop**:
   Hand the verified `<RELAY_URL>` to the user with a crisp 2-step wrap-up:
   1. Open **A.ME Desktop → Cluster Hub → Access & Permissions → Remote Access**.
   2. Paste `<RELAY_URL>`, click **Test Connection** (verifies `amesh-relay` + latency), then click **Verify & Enable**.
   - Confirm that the status pill turns **Relay online** (green). Connected desktop clients automatically bind for seamless LAN ⇄ Remote roaming.

---

## Phase 4 — Mobile 2.0 Pairing & Wrap-Up

Remind the user concisely once the relay is verified:
1. **Zero OAuth setup needed**: Official Google / GitHub / Apple OAuth works out of the box even with a private BYO Cloudflare Relay. By default, A.ME routes QR pairing & OAuth sign-in through the official static Mobile 2.0 shell (`https://relay.amesh.dev/app/` with `?r=<RELAY_URL>`), while **100% of E2EE pairing and cluster traffic connects directly to the user's private Cloudflare Relay** (zero business traffic ever touches official servers).
2. **Self-service QR pairing for everyone**: Both admins and regular members can open **Mobile** in A.ME Desktop, sign in with Google or GitHub, and scan their personal 5-minute single-use QR code to pair.
3. **Custom enterprise OAuth (optional)**: Only needed if an organization explicitly wants to replace the built-in public OAuth Client IDs in **Cluster Hub → Access & Permissions → Members & Tokens → Mobile OAuth Configuration** (if replacing the default Google Web Client ID, add `<RELAY_URL>/app/oauth/google/callback` to that custom Google OAuth app's Authorized Redirect URIs; QR links will then stay directly on `<RELAY_URL>`).
4. **Offline native push (optional)**: Live Web PWA and active sessions need only `amesh-relay`. Native APNs/FCM offline wake-up push is configured separately via push gateway if needed later.
