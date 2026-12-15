#!/usr/bin/env bash
# scripts/master-export.sh — Broadcast -14 LUFS Stereo + Web +faststart + <25 MiB Cloudflare Pages Guard
set -euo pipefail
IN_MP4="${1:?Usage: master-export.sh <input.mp4> [output.mp4]}"
OUT_MP4="${2:-$IN_MP4}"
TMP_MP4="${OUT_MP4%.mp4}.mastering.tmp.mp4"

ffmpeg -y -i "$IN_MP4" \
  -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p \
  -af "aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-14:TP=-1.5:LRA=11" \
  -c:a aac -b:a 192k -ac 2 -ar 48000 \
  -movflags +faststart \
  "$TMP_MP4" </dev/null >/dev/null 2>&1

BYTES=$(stat -c%s "$TMP_MP4")
MAX_BYTES=$((25 * 1024 * 1024))
if [ "$BYTES" -ge "$MAX_BYTES" ]; then
  echo "ERROR: $OUT_MP4 is $BYTES bytes (>= 25 MiB Cloudflare Pages static limit)!" >&2
  rm -f "$TMP_MP4"
  exit 1
fi

mv "$TMP_MP4" "$OUT_MP4"
MB=$(awk "BEGIN {printf \"%.2f\", $BYTES / (1024*1024)}")
echo "MASTERED $OUT_MP4 (${MB} MiB < 25 MiB limit, -14 LUFS stereo, +faststart)"
