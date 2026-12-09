#!/usr/bin/env bash
# Pull Manchester United plc's SEC filings and extract the audited
# "purchase of players' registrations" line from the 20-F annual reports.
#
# This is the only genuinely authoritative transfer-spend figure available:
# every public total (GBP 1.25bn to EUR 2.3bn) is an aggregator's estimate of
# reported fees. The accounts are audited.
#
# SEC requires a declared contact address in the User-Agent. The address is NOT
# stored in this repository and is not hardcoded here - it is read from the
# environment, so it stays out of the git history and out of this file.
#
#   SEC_CONTACT="you@example.com" bash data/sec/fetch-manu-20f.sh
#
set -euo pipefail

if [[ -z "${SEC_CONTACT:-}" ]]; then
  echo "SEC_CONTACT is not set. Run:" >&2
  echo '  SEC_CONTACT="you@example.com" bash data/sec/fetch-manu-20f.sh' >&2
  exit 2
fi

UA="Stat for Stat Research ${SEC_CONTACT}"
CIK=0001549107           # Manchester United plc
OUT="data/sec/cache"
mkdir -p "$OUT"

echo "Fetching submissions index..."
curl -sS --max-time 60 -H "User-Agent: $UA" --compressed \
  "https://data.sec.gov/submissions/CIK${CIK}.json" -o "$OUT/submissions.json"

if ! head -c 1 "$OUT/submissions.json" | grep -q '{'; then
  echo "SEC did not return JSON. First line:" >&2
  head -2 "$OUT/submissions.json" >&2
  # Delete it rather than leave it on disk. A refusal page saved as
  # submissions.json is worse than no file: the name says data, the
  # contents are an error, and a later reader or script trusts the name.
  rm -f "$OUT/submissions.json"
  exit 1
fi

# Every 20-F, newest first, as "date accession primaryDoc"
mapfile -t FILINGS < <(node -e '
const j=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));
const r=j.filings.recent;
for(let i=0;i<r.form.length;i++)
  if(r.form[i]==="20-F")
    console.log([r.filingDate[i], r.accessionNumber[i].replace(/-/g,""), r.primaryDocument[i]].join(" "));
' "$OUT/submissions.json")

echo "Found ${#FILINGS[@]} 20-F filings."

for f in "${FILINGS[@]}"; do
  read -r date acc doc <<<"$f"
  dest="$OUT/20F-$date.htm"
  if [[ -s "$dest" ]]; then echo "  cached  $date"; continue; fi
  echo "  fetch   $date  $doc"
  curl -sS --max-time 120 -H "User-Agent: $UA" --compressed \
    "https://www.sec.gov/Archives/edgar/data/1549107/${acc}/${doc}" -o "$dest"
  sleep 1          # SEC asks for under 10 requests a second; this is far under
done

echo
echo "Done. Now extract the figures:"
echo "  node data/sec/extract-registrations.mjs"
