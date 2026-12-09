# SEC accounts route — tried 2026-12-09, refused

The idea: Manchester United plc is NYSE-listed and files 20-F annual
reports, which carry an audited **"purchase of players' registrations"**
line. That is the only authoritative transfer-spend figure that exists —
every public total is an aggregator's estimate of reported fees.

**It does not work from here.** SEC returns its "Undeclared Automated
Tool" block page, which says the request was *"identified as part of a
network of automated tools"*. That is about the address the traffic
comes from, not about the user-agent. Tried, all 403:

- the channel's public repository URL as the declared contact
- `StatForStat/1.0 (+https://github.com/...)`
- a name-plus-contact string in SEC's documented shape

So the declared-contact requirement was never the obstacle, and
supplying a personal email address would not have helped either. Routing
the same URL through a different fetcher to get a different address is
circumvention, and was correctly refused when attempted.

**Do not retry this from a cloud container.** If the figure is ever
wanted, the owner opens sec.gov in a browser and downloads a filing by
hand.

## What replaced it, and why it is better

`data/documented/manutd.json` → `recruitment.net_spend.CIES_PRIMARY`.

CIES (International Centre for Sports Studies, Neuchâtel) publishes its
method and its window, which is exactly what the aggregators do not. The
numbers are theirs, read from their own reports rather than from outlets
quoting them.

The scripts here are kept because they are correct and the approach is
sound — only the access is blocked.

- `fetch-manu-20f.sh` — needs `SEC_CONTACT` in the environment; never
  hardcode or commit an address, this repository is public.
- `extract-registrations.mjs` — reports a filing it cannot parse as
  *unread*, never as zero. A missing year counted as nil spend would
  understate the total with nothing on screen to show it had.

`cache/` is gitignored: it holds fetched filings, which are large and are
not ours to redistribute.
