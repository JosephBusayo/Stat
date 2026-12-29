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
    # Keep the whole log: `| tail -1` used to throw away the error and leave
    # only a stack frame, and nothing checked the exit status, so a failed
    # chunk still printed "chunks complete" and the join silently produced a
    # short video. Episode 007 lost its closing scene that way.
    log=$(mktemp)
    npx remotion render src/index.ts "$COMP" "$f" \
      --codec h264 --crf 16 --overwrite --concurrency 4 \
      --frames="$start-$end" --browser-executable="$B" > "$log" 2>&1
    rc=$?
    tail -1 "$log"
    if [ "$rc" -ne 0 ] || [ ! -s "$f" ]; then
      echo "CHUNK $i FAILED (exit $rc). Last 20 lines:"; tail -20 "$log"; rm -f "$log"
      exit 1
    fi
    rm -f "$log"
  fi
  start=$(( end + 1 )); i=$(( i + 1 ))
done
ls "$OUT"/${COMP}-*.mp4 | sort | sed "s|^|file '$PWD/|; s|$|'|" > "$OUT/${COMP}.txt"
n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames \
      -of csv=p=0 -f concat -safe 0 "$OUT/${COMP}.txt" 2>/dev/null | tr -d ',')
if [ -n "$n" ] && [ "$n" -ne "$TOTAL" ]; then
  echo "JOIN IS SHORT: $n frames on disk, $TOTAL asked for"; exit 1
fi
echo "chunks complete: $n frames"
