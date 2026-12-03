#!/usr/bin/env bash
# Render in chunks so a container restart costs one chunk, not the whole run.
# Each finished chunk is kept; re-running skips what already exists.
set -u
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
TOTAL=${TOTAL:-10017}
SIZE=${SIZE:-1300}
COMP=${COMP:-Episode-Landscape}
OUT=${OUT:-out/chunks}
mkdir -p "$OUT"
i=0; start=0
while [ "$start" -lt "$TOTAL" ]; do
  end=$(( start + SIZE - 1 )); [ "$end" -ge "$TOTAL" ] && end=$(( TOTAL - 1 ))
  f=$(printf "%s/%s-%03d.mp4" "$OUT" "$COMP" "$i")
  if [ -s "$f" ]; then echo "chunk $i already done"; else
    echo "chunk $i: frames $start-$end"
    npx remotion render src/index.ts "$COMP" "$f" \
      --codec h264 --crf 16 --overwrite --concurrency 4 \
      --frames="$start-$end" --browser-executable="$B" 2>&1 | tail -1
  fi
  start=$(( end + 1 )); i=$(( i + 1 ))
done
ls "$OUT"/${COMP}-*.mp4 | sort | sed "s|^|file '$PWD/|; s|$|'|" > "$OUT/${COMP}.txt"
echo "chunks complete"
