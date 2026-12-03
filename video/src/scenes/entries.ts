import { ListEntryData } from "./ListEntry";
import T from "../timings.json";

// Figures from SportsAPIPro pooled season data, verified against full stat
// lines where fetched. Radar axes are relative shares of the pair's combined
// output on that dimension, not absolute ratings — they show shape, and the
// bars carry the real numbers.
const KDB = { a: 20, bc: 33, kp: 137 };
const t = (id: string) => (T as Record<string, Record<string, number>>)[id];

const mk = (
  id: string, rank: number, name: string, club: string, season: string,
  s: { a: number; bc: number; kp: number },
  role: string, verdict: string,
  img?: { image: string; credit: string; focus?: string }, monogram?: string,
): ListEntryData => ({
  rank, name, club: `${club} · ${role}`, season,
  image: img?.image, credit: img?.credit ?? "no freely licensed photograph",
  focus: img?.focus, monogram, subtitle: role,
  metrics: [
    { label: "Assists", them: s.a, kdb: KDB.a, at: t(id).bars },
    { label: "Big chances created", them: s.bc, kdb: KDB.bc, at: t(id).bars + 26 },
    { label: "Key passes", them: s.kp, kdb: KDB.kp, at: t(id).bars + 52 },
  ],
  axes: [
    { label: "Assists", a: KDB.a / Math.max(KDB.a, s.a), b: s.a / Math.max(KDB.a, s.a) },
    { label: "Big chances", a: KDB.bc / Math.max(KDB.bc, s.bc), b: s.bc / Math.max(KDB.bc, s.bc) },
    { label: "Key passes", a: KDB.kp / Math.max(KDB.kp, s.kp), b: s.kp / Math.max(KDB.kp, s.kp) },
  ],
  axesAt: t(id).bars + 10,
  verdictAt: t(id).verdict,
  verdict,
});

export const ENTRIES: Record<string, ListEntryData> = {
  "s21-five": mk("s21-five", 5, "Thomas Müller", "Bayern München", "2019/20",
    { a: 21, bc: 31, kp: 85 }, "Second striker",
    "Same output. Created from the edge of the box, not from deep.",
    { image: "muller.png", credit: "supplied", focus: "50% 12%" }),

  "s22-four": mk("s22-four", 4, "Federico Dimarco", "Inter", "2025/26",
    { a: 17, bc: 33, kp: 96 }, "Left wing-back",
    "A defender. Exactly as many big chances — created overlapping, not conducting.",
    { image: "dimarco.png", credit: "supplied", focus: "50% 14%" }),

  "s23-three": mk("s23-three", 3, "Ángel Di María", "Paris Saint-Germain", "2015/16",
    { a: 18, bc: 31, kp: 104 }, "Winger",
    "Drifting inside from wide, for a team winning its league at a canter.",
    { image: "di-maria.jpg", credit: "supplied", focus: "50% 12%" }),

  "s24-two": mk("s24-two", 2, "Mesut Özil", "Arsenal", "2015/16",
    { a: 19, bc: 28, kp: 147 }, "Attacking midfielder",
    "Ten more key passes. Six goals to De Bruyne's thirteen.",
    { image: "mesut-ozil.jpg", credit: "Ronnie Macdonald / CC BY 2.0", focus: "50% 14%" }),

  "s25-one": mk("s25-one", 1, "Bruno Fernandes", "Manchester United", "2025/26",
    { a: 21, bc: 33, kp: 137 }, "Attacking midfielder",
    "Identical big chances, identical key passes, identical appearances.",
    { image: "bruno-fernandes.jpg", credit: "Jahrenvisuals / CC BY 4.0", focus: "48% 18%" }),
};
