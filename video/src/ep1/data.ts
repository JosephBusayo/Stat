// Episode 001's figures, read from the documented file rather than retyped.
// Anything the scenes put on screen comes from here, so a frame cannot drift
// from the file the claims check proves the script against.
import D from "../../../data/documented/de-bruyne.json";

export const CITY = D.city;
export const PL = D.premier_league_career;
export const PEAK = D.peak_season;
export const REC = D.assist_record;
export const CMP = D.comparison;
export const REF = CMP.reference;
export const CAREER = D.career;

export type Row = (typeof CMP.rows)[number];
export const ROWS = CMP.rows as Row[];
export const row = (rank: number): Row => {
  const r = ROWS.find((x) => x.rank === rank);
  if (!r) throw new Error(`no comparison row ranked ${rank}`);
  return r;
};

if (ROWS.length !== 5) throw new Error(`the list is ${ROWS.length} long, not 5`);

/** Ozil's "ten more key passes" is computed, never typed. */
export const OZIL_EXTRA = row(2).key_passes - REF.key_passes;
/** Di Maria's career gap, likewise. */
export const CAREER_GAP = CAREER.de_bruyne.assists - CAREER.closest.assists;
export const CAREER_EXTRA_SEASONS = CAREER.closest.seasons - CAREER.de_bruyne.seasons;

/** Photograph and credit per rank. The credits are the ones burned into the
 *  landscape episode's frames; a photograph never appears without one. */
/** fit "contain" is for the cutout portraits. They are full-body figures on a
 *  transparent ground, so cropping one to a landscape panel cuts the head in
 *  half; shown whole against the panel they read as deliberate. */
export const SHOT: Record<number, { src: string; credit: string; focus: string;
  fit?: "cover" | "contain" }> = {
  5: { src: "muller.png", credit: "supplied", focus: "50% 50%", fit: "contain" },
  4: { src: "dimarco.png", credit: "supplied", focus: "50% 50%", fit: "contain" },
  3: { src: "di-maria.jpg", credit: "supplied", focus: "50% 14%" },
  2: { src: "mesut-ozil.jpg", credit: "Ronnie Macdonald / CC BY 2.0", focus: "50% 16%" },
  1: { src: "bruno-fernandes.jpg", credit: "Jahrenvisuals / CC BY 4.0", focus: "48% 20%" },
};
