#!/bin/bash
# Pull freely licensed photographs off Wikimedia Commons for an episode.
#
# Commons rate limits this address hard, so every request is retried with
# growing backoff and the whole thing is meant to run in the background.
# Nothing is downloaded without its licence and author being recorded next
# to it: a picture with no credit cannot go in a frame.
#
#   bash tools/commons-photos.sh <outdir> "Search terms" [more terms...]
set -u
OUT="$1"; shift
mkdir -p "$OUT"
UA="StatForStat-research/1.0 (+https://github.com/josephbusayo/stat)"

api() {  # api <host> <query-string...>  -> echoes body, retries on 429
  local host="$1"; shift
  for a in 1 2 3 4 5 6 7 8; do
    body=$(curl -sS --max-time 60 -A "$UA" -G "https://$host/w/api.php" "$@" 2>/dev/null)
    # A throttled Commons replies with plain prose, not JSON, so the only
    # reliable test is whether the body actually starts as an object.
    case "$body" in
      "{"*) printf '%s' "$body"; return 0 ;;
      *) sleep $((a * 25)); continue ;;
    esac
  done
  return 1
}

for TERM in "$@"; do
  slug=$(printf '%s' "$TERM" | tr 'A-Z ' 'a-z-' | tr -cd 'a-z0-9-')
  echo "== $TERM"
  list=$(api commons.wikimedia.org \
    --data-urlencode "action=query" --data-urlencode "format=json" \
    --data-urlencode "generator=search" --data-urlencode "gsrnamespace=6" \
    --data-urlencode "gsrsearch=$TERM" --data-urlencode "gsrlimit=24" \
    --data-urlencode "prop=imageinfo" --data-urlencode "iiprop=url|size|extmetadata" \
    --data-urlencode "iiurlwidth=1600") || { echo "  search failed"; continue; }
  printf '%s' "$list" > "$OUT/$slug.search.json"
  node -e '
    const j = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"));
    const pages = Object.values(j?.query?.pages ?? {});
    const rows = pages.map(p => {
      const ii = (p.imageinfo || [])[0] || {}; const m = ii.extmetadata || {};
      const txt = v => (v?.value || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
      return { title: p.title, w: ii.width, h: ii.height, url: ii.url,
               licence: txt(m.LicenseShortName), author: txt(m.Artist).slice(0, 90),
               date: txt(m.DateTimeOriginal).slice(0, 24) };
    }).filter(r => r.w >= 900 && !/\.svg$/i.test(r.title))
      .sort((a, b) => b.w * b.h - a.w * a.h).slice(0, 8);
    console.log(JSON.stringify(rows, null, 1));
  ' "$OUT/$slug.search.json" > "$OUT/$slug.candidates.json" 2>/dev/null \
    && echo "  $(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).length)' "$OUT/$slug.candidates.json") candidates" \
    || echo "  parse failed"
  sleep 12
done
echo PHOTOS_DONE
