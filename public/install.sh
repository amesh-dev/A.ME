#!/usr/bin/env bash
set -euo pipefail

# A.ME (AgentMesh) headless node & CLI installer for Linux and macOS.
# Usage:
#   curl -fsSL https://amesh.dev/install.sh | sh
#   MESH_VERSION=v1.0.0 curl -fsSL https://amesh.dev/install.sh | sh
#   MESH_SKIP_CUA=1 curl -fsSL https://amesh.dev/install.sh | sh

REPO="${MESH_REPO:-amesh-dev/A.ME}"
EDGE_ORIGIN="${MESH_EDGE_ORIGIN:-https://amesh.dev}"
INSTALL_DIR="${MESH_INSTALL_DIR:-$HOME/.local/bin}"
CUA_VERSION="${CUA_DRIVER_VERSION:-0.73.6}"
CUA_BASE_URL="${CUA_DRIVER_DOWNLOAD_BASE_URL:-https://github.com/trycua/cua/releases/download}"
CUA_BASE_URL="${CUA_BASE_URL%/}"
SKIP_CUA="${MESH_SKIP_CUA:-0}"

OS_RAW=$(uname -s)
ARCH_RAW=$(uname -m)

case "$OS_RAW" in
  Linux)  OS="linux" ;;
  Darwin) OS="darwin" ;;
  *)
    printf 'Unsupported OS: %s (expected Linux or Darwin)\n' "$OS_RAW" >&2
    exit 1
    ;;
esac

case "$ARCH_RAW" in
  x86_64|amd64) ARCH="x64" ;;
  aarch64|arm64) ARCH="arm64" ;;
  *)
    printf 'Unsupported architecture: %s\n' "$ARCH_RAW" >&2
    exit 1
    ;;
esac

ASSET="mesh-${OS}-${ARCH}.tar.gz"
TAG="${MESH_VERSION:-}"

if [[ -z "$TAG" ]]; then
  TAG=$(curl -fsSL "${EDGE_ORIGIN}/updates/latest.json" 2>/dev/null \
    | sed -n 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/v\1/p' \
    | head -n 1 || true)
fi

if [[ -n "$TAG" ]]; then
  PRIMARY_URL="${EDGE_ORIGIN}/updates/download/${TAG}/${ASSET}"
  FALLBACK_URL="https://github.com/${REPO}/releases/download/${TAG}/${ASSET}"
else
  PRIMARY_URL="https://github.com/${REPO}/releases/latest/download/${ASSET}"
  FALLBACK_URL=""
fi

TMP_DIR=$(mktemp -d)
trap 'rm -rf "$TMP_DIR"' EXIT

ARCHIVE="$TMP_DIR/$ASSET"
printf '==> Downloading %s (%s/%s)...\n' "$ASSET" "$OS" "$ARCH"
if ! curl -fsSL "$PRIMARY_URL" -o "$ARCHIVE"; then
  if [[ -n "$FALLBACK_URL" ]] && curl -fsSL "$FALLBACK_URL" -o "$ARCHIVE"; then
    :
  else
    printf '\nFailed to download %s.\n' "$ASSET" >&2
    printf 'Available prebuilt CLI tarballs are published on https://github.com/%s/releases\n' "$REPO" >&2
    exit 1
  fi
fi

mkdir -p "$INSTALL_DIR"
tar -xzf "$ARCHIVE" -C "$TMP_DIR"
if [[ ! -f "$TMP_DIR/mesh" ]]; then
  printf 'Archive %s did not contain a mesh binary.\n' "$ASSET" >&2
  exit 1
fi
install -m 0755 "$TMP_DIR/mesh" "$INSTALL_DIR/mesh"
printf '==> Installed mesh to %s/mesh\n' "$INSTALL_DIR"

sha256_of() {
  if command -v sha256sum >/dev/null 2>&1; then
    sha256sum "$1" | awk '{print $1}'
  elif command -v shasum >/dev/null 2>&1; then
    shasum -a 256 "$1" | awk '{print $1}'
  else
    return 1
  fi
}

CUA_INSTALLED=0
if [[ "$SKIP_CUA" != "1" ]]; then
  if [[ -f "$TMP_DIR/cua-driver" ]]; then
    install -m 0755 "$TMP_DIR/cua-driver" "$INSTALL_DIR/cua-driver"
    printf '==> Installed bundled cua-driver to %s/cua-driver\n' "$INSTALL_DIR"
    CUA_INSTALLED=1
  else
    case "${OS}-${ARCH}" in
      darwin-*) CUA_ASSET="cua-driver-rs-${CUA_VERSION}-darwin-universal-binary.tar.gz" ;;
      linux-x64) CUA_ASSET="cua-driver-rs-${CUA_VERSION}-linux-x86_64-binary.tar.gz" ;;
      linux-arm64) CUA_ASSET="cua-driver-rs-${CUA_VERSION}-linux-arm64-binary.tar.gz" ;;
      *) CUA_ASSET="" ;;
    esac
    if [[ -n "$CUA_ASSET" ]]; then
      CUA_TAG="cua-driver-rs-v${CUA_VERSION}"
      printf '==> Installing cua-driver %s (%s) alongside mesh...\n' "$CUA_VERSION" "$CUA_ASSET"
      if curl -fsSL --retry 2 "${CUA_BASE_URL}/${CUA_TAG}/SHA256SUMS" -o "$TMP_DIR/CUA_SHA256SUMS" \
        && EXPECTED_SHA=$(awk -v f="$CUA_ASSET" '$2 == f || $2 == "*" f { print $1; exit }' "$TMP_DIR/CUA_SHA256SUMS") \
        && [[ -n "$EXPECTED_SHA" ]] \
        && curl -fsSL --retry 2 "${CUA_BASE_URL}/${CUA_TAG}/${CUA_ASSET}" -o "$TMP_DIR/$CUA_ASSET" \
        && ACTUAL_SHA=$(sha256_of "$TMP_DIR/$CUA_ASSET") \
        && [[ "$ACTUAL_SHA" == "$EXPECTED_SHA" ]]; then
        mkdir -p "$TMP_DIR/cua-extract"
        tar -xzf "$TMP_DIR/$CUA_ASSET" -C "$TMP_DIR/cua-extract"
        CUA_BIN=$(find "$TMP_DIR/cua-extract" -maxdepth 3 -type f -name cua-driver | head -n 1 || true)
        if [[ -n "$CUA_BIN" ]]; then
          install -m 0755 "$CUA_BIN" "$INSTALL_DIR/cua-driver"
          printf '==> Installed cua-driver %s to %s/cua-driver\n' "$CUA_VERSION" "$INSTALL_DIR"
          CUA_INSTALLED=1
        fi
      else
        printf '==> Skipping optional cua-driver download (you can retry later or run with --browser for headless Playwright QA).\n' >&2
      fi
    fi
  fi
fi

if ! command -v mesh >/dev/null 2>&1; then
  printf '\nAdd %s to your PATH:\n' "$INSTALL_DIR"
  printf '  export PATH="%s:$PATH"\n' "$INSTALL_DIR"
fi

HOST_LABEL="$(hostname -s 2>/dev/null || echo node-01)"
printf '\nNext step — start this node and connect to your A.ME cluster:\n'
if [[ "$CUA_INSTALLED" -eq 1 ]]; then
  printf '  mesh node --control ws://<host>:7878/ws/node --token <join-token> --name "%s" --computer-use --browser\n' "$HOST_LABEL"
else
  printf '  mesh node --control ws://<host>:7878/ws/node --token <join-token> --name "%s" --browser\n' "$HOST_LABEL"
fi
