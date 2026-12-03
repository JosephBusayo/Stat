// Season labels, parsed in one place.
//
// The provider labels a season "19/20", "99/00", "00/01" — two digits, no
// century. Five call sites each did `2000 + Number(first)`, which turns 99/00
// into the year 2099 and sorts the 1999 season ahead of 2026. It stayed hidden
// because every window in use started at 2000, so a 2099 simply failed the
// upper bound and the season dropped out — the right outcome by the wrong
// mechanism. It surfaced when a "most recent cached season" check picked
// Serie A 95/96 as the newest season on record.
//
// The cached data runs 1992/93 to 2026/27, so a pivot at 90 separates the
// centuries unambiguously and will keep doing so until 2090.

const LABEL = /^(\d{2})\/(\d{2})$/;

/** "19/20" -> 2019, "99/00" -> 1999. Null for anything not a season label. */
export function seasonStartYear(label) {
  const m = LABEL.exec(label ?? "");
  if (!m) return null;
  const yy = Number(m[1]);
  return yy >= 90 ? 1900 + yy : 2000 + yy;
}

/** Newest first, dropping entries whose label is not a season. */
export function bySeasonDescending(seasons) {
  return seasons
    .map((s) => ({ ...s, start: seasonStartYear(s.year) }))
    .filter((s) => s.start !== null)
    .sort((a, b) => b.start - a.start);
}
