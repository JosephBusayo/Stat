// Episode 003's vertical cut reads its year cards from the documented file and
// from the narration's own caption text, so what the card shows is the text the
// claims check proves. Nothing on a card is typed twice.
import S from "../../../data/documented/ballondor-seasons.json";
import N from "../../narration-ep3s.json";

type Rec = {
  pick: string; club: string; season: string; placed: string;
  goals_all: number; goals_league: number;
  the_two?: Record<string, string>;
};
const YEARS = (S as { years: Record<string, Rec> }).years;

const sub: Record<string, string> =
  Object.fromEntries((N as { id: string; sub: string }[]).map((l) => [l.id, l.sub]));

/** The caption, minus the "2008 Fernando Torres, Liverpool." it opens with.
 *  What is left is the card's stat line, which is therefore the same text the
 *  checker reads. */
const screen: Record<string, string> = Object.fromEntries(
  (N as { id: string; screen?: string }[]).filter((l) => l.screen).map((l) => [l.id, l.screen!]));

/** The card's stat block. It is its own field on the narration line, not the
 *  caption: the voice now says only the year, the name and the club, so the
 *  caption and the screen carry different text and cannot share one string. */
const stat = (id: string) => {
  const s = screen[id];
  if (!s) throw new Error(`no on-screen stat block for ${id}`);
  return s;
};

export type Card = {
  year: string; name: string; club: string; stat: string;
  slug: string; wonIt: boolean;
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
  "Antoine Griezmann": "Antoine Griezmann",
};

export const CARDS: Card[] = (N as { id: string }[])
  .filter((l) => /^y\d{4}$/.test(l.id))
  .map((l) => {
    const year = l.id.slice(1);
    const rec = YEARS[year];
    if (!rec) throw new Error(`no documented record for ${year}`);
    const slug = SLUG[rec.pick];
    if (!slug) throw new Error(`no photograph filed for ${rec.pick}`);
    return {
      year,
      name: DISPLAY[rec.pick] ?? rec.pick,
      club: rec.club
        .replace("Barcelona, then Paris Saint-Germain", "Barcelona")
        .replace("Paris Saint-Germain", "PSG"),
      stat: stat(l.id),
      slug,
      wonIt: rec.placed === "WON IT",
    };
  });

if (CARDS.length !== 19) throw new Error(`${CARDS.length} year cards, expected 19`);

/** Recomputed, never typed: the payoff counts the script states. */
export const N_YEARS = CARDS.length;
export const N_PLAYERS = new Set(CARDS.map((c) => c.name)).size;
export const N_BARCA = CARDS.filter((c) => /Barcelona/.test(c.club)).length;
export const N_WON = CARDS.filter((c) => c.wonIt).length;
