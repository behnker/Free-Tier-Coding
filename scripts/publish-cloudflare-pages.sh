#!/usr/bin/env bash
# scripts/publish-cloudflare-pages.sh — Validates all <25 MiB MP4s & deploys to Cloudflare Pages
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST_DIR="${1:-$ROOT/showcase}"
PROJECT_NAME="${2:-free-tier-coding-showcase}"

echo "==> Verifying all MP4 assets in $DIST_DIR/videos are < 25 MiB..."
MAX_BYTES=$((25 * 1024 * 1024))
for mp4 in "$DIST_DIR"/videos/*.mp4; do
  [ -e "$mp4" ] || continue
  bytes=$(stat -c%s "$mp4")
  if [ "$bytes" -ge "$MAX_BYTES" ]; then
    echo "ERROR: $mp4 exceeds 25 MiB ($bytes bytes)" >&2
    exit 1
  fi
  echo "  ✓ $(basename "$mp4"): $(awk "BEGIN {printf \"%.2f\", $bytes / (1024*1024)}") MiB"
done

echo "==> Deploying $DIST_DIR to Cloudflare Pages project '$PROJECT_NAME'..."
unset CLOUDFLARE_API_TOKEN
CI=true WRANGLER_HIDE_BANNER=true npx --yes wrangler@4 pages deploy "$DIST_DIR" \
  --project-name="$PROJECT_NAME" \
  --branch=main \
  --commit-dirty=true
