/** The managers section, as data. Every figure here is read from
 *  data/documented/manutd.json — the demos are a visual test, not a licence to
 *  type numbers in by hand. */
export type Row = { name: string; short: string; from: number; to: number; pct: number; img?: string; role?: string };

export const FERGUSON = { name: "Alex Ferguson", pct: 59.67, from: 1986, to: 2013 };

/** 13 men, in order. Photographs exist for four of them so far; the rest are
 *  deliberately typographic rather than left blank. */
export const ROWS: Row[] = [
  { name: "David Moyes",          short: "MOYES",      from: 2013, to: 2014, pct: 52.94 },
  { name: "Ryan Giggs",           short: "GIGGS",      from: 2014, to: 2014, pct: 50.0,  role: "interim" },
  { name: "Louis van Gaal",       short: "VAN GAAL",   from: 2014, to: 2016, pct: 52.43, img: "players/ep004/van-gaal.avif" },
  { name: "José Mourinho",        short: "MOURINHO",   from: 2016, to: 2018, pct: 58.33 },
  { name: "Ole Gunnar Solskjær",  short: "SOLSKJÆR",   from: 2018, to: 2021, pct: 54.17, img: "players/ep004/solskjaer.webp" },
  { name: "Michael Carrick",      short: "CARRICK",    from: 2021, to: 2021, pct: 66.67, role: "caretaker" },
  { name: "Ralf Rangnick",        short: "RANGNICK",   from: 2021, to: 2022, pct: 37.93, role: "interim" },
  { name: "Erik ten Hag",         short: "TEN HAG",    from: 2022, to: 2024, pct: 54.69, img: "players/ep004/ten-hag.avif" },
  { name: "Ruud van Nistelrooy",  short: "V. NISTELROOY", from: 2024, to: 2024, pct: 75.0, role: "interim" },
  { name: "Rúben Amorim",         short: "AMORIM",     from: 2024, to: 2026, pct: 38.1,  img: "players/ep004/amorim.jpg" },
  { name: "Darren Fletcher",      short: "FLETCHER",   from: 2026, to: 2026, pct: 0.0,   role: "caretaker" },
  { name: "Michael Carrick",      short: "CARRICK",    from: 2026, to: 2026, pct: 46.88 },
  { name: "Mauricio Pochettino",  short: "POCHETTINO", from: 2026, to: 2026, pct: 20.0 },
];

/** Frame map for the 58.3s slice, from video/src/demo-slice.json. */
export const AT = {
  open: 0, churn: 185, but: 499, fergie: 669, mourinho: 855, gap: 1074, cause: 1459, end: 1750,
};
