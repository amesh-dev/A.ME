const DEFAULT_REPO = "amesh-dev/A.ME";
const ALLOWED_EXT = /\.(zip|dmg|AppImage|deb|exe|json|blockmap|tar\.gz|gz)$/i;

export function getRepo(env) {
  const configured = typeof env?.RELEASE_REPO === "string" ? env.RELEASE_REPO.trim() : "";
  return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(configured) ? configured : DEFAULT_REPO;
}

export function isSafeTag(tag) {
  return typeof tag === "string" && /^[A-Za-z0-9._-]{1,64}$/.test(tag) && !tag.includes("..");
}

export function isSafeAssetFilename(name) {
  return (
    typeof name === "string" &&
    name.length > 0 &&
    name.length <= 200 &&
    !name.startsWith(".") &&
    !name.includes("/") &&
    !name.includes("\\") &&
    !name.includes("..") &&
    ALLOWED_EXT.test(name)
  );
}

export function rewriteDownloadUrl(rawUrl, origin, repo) {
  if (typeof rawUrl !== "string") return rawUrl;
  const escapedRepo = repo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(
    `^https://github\\.com/${escapedRepo}/releases/download/([^/]+)/([^/?#]+)$`,
    "i",
  ).exec(rawUrl.trim());
  if (!match) return rawUrl;
  const [, tag, filename] = match;
  if (!isSafeTag(tag) || !isSafeAssetFilename(filename)) return rawUrl;
  return `${origin}/updates/download/${encodeURIComponent(tag)}/${encodeURIComponent(filename)}`;
}

export function rewriteManifest(manifest, origin, repo) {
  const next = { ...manifest, platforms: {} };
  const tag = manifest.version ? `v${String(manifest.version).replace(/^v/i, "")}` : null;
  for (const [key, asset] of Object.entries(manifest.platforms || {})) {
    if (!asset || typeof asset !== "object") continue;
    next.platforms[key] = {
      ...asset,
      url: rewriteDownloadUrl(asset.url, origin, repo),
    };
  }
  if (tag && next.platforms["darwin-arm64"] && !next.downloads) {
    const version = String(manifest.version).replace(/^v/i, "");
    next.downloads = {
      "darwin-arm64": `${origin}/updates/download/${encodeURIComponent(tag)}/${encodeURIComponent(`A.ME-${version}-arm64.dmg`)}`,
    };
  }
  return next;
}

export function jsonResponse(body, status = 200, maxAge = 120) {
  return new Response(JSON.stringify(body, null, 2) + "\n", {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": status === 200 ? `public, max-age=${maxAge}, s-maxage=${maxAge}` : "no-store",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

export async function serveManifest(context, channel = "stable") {
  const { request, env } = context;
  const origin = new URL(request.url).origin;
  const repo = getRepo(env);
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(request.url, { method: "GET" });

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const candidates = channel === "beta" ? ["latest-beta.json", "latest.json"] : ["latest.json"];
  for (const filename of candidates) {
    const upstreamUrl = `https://github.com/${repo}/releases/latest/download/${filename}`;
    const resp = await fetch(upstreamUrl, {
      headers: {
        Accept: "application/json",
        "User-Agent": "amesh-edge-updater/1.0",
      },
      redirect: "follow",
    });
    if (resp.status === 404) continue;
    if (!resp.ok) {
      return jsonResponse({ error: `Upstream update manifest returned HTTP ${resp.status}` }, 502, 0);
    }
    const raw = await resp.json();
    const rewritten = rewriteManifest(raw, origin, repo);
    const out = jsonResponse(rewritten, 200, 120);
    if (cache && typeof context.waitUntil === "function") {
      context.waitUntil(cache.put(cacheKey, out.clone()));
    }
    return out;
  }

  return jsonResponse({ error: "No release manifest published yet." }, 404, 0);
}
