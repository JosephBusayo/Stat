// A year card, built from the documented record and the narration's own fields.
// Nothing on a card is typed twice: the stat block, the podium and the footer
// all come from files the claims checker reads.
import S from "../../../data/documented/ballondor-seasons.json";

type Rec = {
  pick: string; club: string; placed: string;
  goals_all: number; won: string[];
};
const YEARS = (S as { years: Record<string, Rec> }).years;

export type Line = {
  id: string; vo: string; sub: string;
  screen?: string; screen2?: string | null; vote?: string[] | null; voteGap?: string | null; voteNote?: string | null;
};

export type Card = {
  year: string; name: string; club: string; stat: string; stat2: string | null;
  slug: string; wonIt: boolean;
  trophies: string[];
  vote: string[] | null; voteGap: string | null; voteNote: string | null;
};

/** Surname to photograph, as the registry files them. */
const SLUG: Record<string, string> = {
  "Fernando Torres": "torres", "Xavi": "xavi", "Andres Iniesta": "iniesta",
  "Franck Ribery": "ribery", "Manuel Neuer": "neuer", "Neymar": "neymar",
  "Antoine Griezmann": "griezmann", "Luka Modric": "modric",
  "Virgil van Dijk": "vandijk", "Robert Lewandowski": "lewandowski",
  "Karim Benzema": "benzema", "Erling Haaland": "haaland", "Rodri": "rodri",
  "Ousmane Dembele": "dembele", "Harry Kane": "kane",
};

/** Properly spelled for screen; the documented file stores ASCII. */
const DISPLAY: Record<string, string> = {
  "Andres Iniesta": "Andrés Iniesta", "Franck Ribery": "Franck Ribéry",
  "Luka Modric": "Luka Modrić", "Ousmane Dembele": "Ousmane Dembélé",
};

/** On-screen text may carry no hyphen or dash of any kind, and a competition
 *  name is the easiest place for one to slip in unnoticed. */
const noDash = (s: string) =>
  s.replace("Paris Saint-Germain", "PSG").replace("DFB-Pokal", "DFB Pokal")
   .replace(/\s*[\u2010-\u2015\u2212]\s*/g, " ").replace(/-/g, " ");

export const makeCards = (narration: Line[]): Card[] =>
  narration.filter((l) => /^y\d{4}$/.test(l.id)).map((l) => {
    const year = l.id.slice(1);
    const rec = YEARS[year];
    if (!rec) throw new Error(`no documented record for ${year}`);
    const slug = SLUG[rec.pick];
    if (!slug) throw new Error(`no photograph filed for ${rec.pick}`);
    if (!l.screen) throw new Error(`no on-screen stat block for ${l.id}`);
    return {
      year,
      name: DISPLAY[rec.pick] ?? rec.pick,
      club: noDash(rec.club.replace("Barcelona, then Paris Saint-Germain", "Barcelona")),
      stat: l.screen,
      stat2: l.screen2 ?? null,
      slug,
      wonIt: rec.placed === "WON IT",
      // The trophies are the record's own list, so a card cannot credit a
      // player with something the documented file does not give him.
      trophies: rec.won.map(noDash),
      vote: l.vote ?? null,
      voteGap: l.voteGap ?? null,
      voteNote: l.voteNote ?? null,
    };
  });
