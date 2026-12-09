// Every figure drawn on screen in episode 004 is read from the verified file,
// not typed here. data/documented/manutd.json carries each entry with its source
// and the date it was read; anything still marked NOT CLEARED never reaches a
// frame. If a figure is corrected there, the render changes with it.
import D from "../../../data/documented/manutd.json";

type Row = [string, number, number, number, number, number, number, number, string];

export const FINISHES = (D as any).league_finishes.rows as Row[];
/** 2012-13 is Ferguson's last title and the baseline, so "since" excludes it. */
export const SINCE = FINISHES.slice(1);
export const ord = (p: string) => Number(String(p).replace(/\D/g, ""));
export const SEASONS_SINCE = SINCE.length;
export const SECONDS = SINCE.filter((r) => ord(r[8]) === 2).length;
export const TOP4 = SINCE.filter((r) => ord(r[8]) <= 4).length;
export const OUTSIDE4 = SEASONS_SINCE - TOP4;
export const WORST = SINCE.reduce((a, b) => (ord(a[8]) > ord(b[8]) ? a : b));

export type Manager = {
  name: string; short: string; from: string; to: string;
  M: number; win_pct: number; role?: string; img?: string;
};

const RAW = (D as any).managers_since_ferguson.rows as Manager[];

/** Photograph per manager. A name with no entry here draws as type, never as
 *  another man's face -- see kit.tsx. All thirteen are covered. */
const FACE: Record<string, string> = {
  "David Moyes": "players/ep004/moyes.jpg",
  "Ryan Giggs": "players/ep004/giggs.jpg",
  "Louis van Gaal": "players/ep004/van-gaal.avif",
  "Jose Mourinho": "players/ep004/mourinho-united.jpg",
  "Ole Gunnar Solskjaer": "players/ep004/solskjaer.webp",
  "Michael Carrick": "players/ep004/carrick.jpg",
  "Ralf Rangnick": "players/ep004/rangnick.jpg",
  "Erik ten Hag": "players/ep004/ten-hag.avif",
  "Ruud van Nistelrooy": "players/ep004/van-nistelrooy.jpg",
  "Ruben Amorim": "players/ep004/amorim.jpg",
  "Darren Fletcher": "players/ep004/fletcher.jpg",
  "Mauricio Pochettino": "players/ep004/pochettino.jpg",
};

const SHORT: Record<string, string> = {
  "Ole Gunnar Solskjaer": "Solskjær", "Ruud van Nistelrooy": "Van Nistelrooy",
  "Ruben Amorim": "Amorim", "Jose Mourinho": "Mourinho", "Louis van Gaal": "Van Gaal",
};

export const MANAGERS: Manager[] = RAW.map((r) => ({
  ...r,
  short: SHORT[r.name] ?? r.name.split(" ").slice(-1)[0],
  img: FACE[r.name],
}));

export const PERMANENT = (D as any).managers_since_ferguson.PERMANENT_COUNT;
export const FERGUSON_PCT = (D as any).ferguson.win_pct as number;

/** Only spells long enough to mean anything. The caretaker who won two of three
 *  is not evidence about anything, and putting him in a ranking would say he was. */
export const MIN_SAMPLE = 20;
const RANKED = MANAGERS.filter((m) => m.M >= MIN_SAMPLE).sort((a, b) => b.win_pct - a.win_pct);
export const BEST_SINCE = RANKED[0];
export const WORST_TWO = [...RANKED].reverse().slice(0, 2);
export const GAP = Number((FERGUSON_PCT - BEST_SINCE.win_pct).toFixed(2));

export const SPEND = (D as any).recruitment.net_spend.CIES_PRIMARY;
export const AUDIT = (D as any).recruitment.neville_carragher_audit;
export const NOW = (D as any).current_season_2026_27;
export const RECORDS = (D as any).club_records;
export const HONOURS = (D as any).honours;

/** The ten highest fees in the club's history, and the people hired to be the
 *  structure. Both are read here rather than typed into a scene, so a change to
 *  the documented file moves the frames. */
export const FEES = (D as any).recruitment.record_fees_paid;
export const FEE_ROWS = FEES.rows as [number, string, string, number, string, string][];
export const FEE_SUM = Number(FEE_ROWS.reduce((a, r) => a + r[3], 0).toFixed(1));
if (FEE_SUM !== FEES.sum_of_top_ten_gbp_m)
  throw new Error(`the ten fees sum to ${FEE_SUM}, the file says ${FEES.sum_of_top_ten_gbp_m}`);
/** Every one of the ten was bought after Ferguson left: the line says "all ten",
 *  so it is counted rather than trusted. */
export const FEES_AFTER_2013 = FEE_ROWS.every(
  (r) => Number(String(r[4]).match(/\d{4}/)![0]) > 2013);

export const LEADERSHIP = (D as any).structure.football_leadership;
export const ASHWORTH_DAYS = Math.round(
  (new Date(LEADERSHIP.ashworth.term_end).getTime() -
   new Date(LEADERSHIP.ashworth.term_start).getTime()) / 86400000);
