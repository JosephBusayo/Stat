// Who is actually a centre-forward.
//
// THIS FILE IS EDITORIAL. Every other number in this project is traceable to a
// provider response; these labels are not, and they must never be presented as
// though they were. On screen they appear as a judgement with the reason given,
// never as a statistic.
//
// It exists because the provider's position field cannot carry this
// distinction, which was checked rather than assumed:
//
//   per-player endpoint   position is null in every row we hold — it does not
//                         return the field at all
//   pooled lists          one letter, counted over the player's ranked seasons:
//                           Messi F:16    Griezmann F:19   Son F:12
//                           Dybala F:12   Mbappé F:20      Lewandowski F:22
//                           Salah M:19    Neymar M:15
//
// The letter disagrees with the distinction this episode needs in both
// directions at once. It calls Messi, Griezmann, Son and Dybala forwards, and
// none of the four is a centre-forward; it calls Salah and Neymar midfielders,
// when both outscore most of the strikers in the pool. A single letter cannot
// separate a number nine from a winger who scores, and that is the only
// separation the lists turn on.
//
// Nor can the distinction be derived from the metrics. The obvious attempt is
// circular: the thing that marks a winger out in this data is a profile unlike
// a centre-forward's, which is exactly what the role scores measure. Deriving
// position from those metrics and then ranking by them would guarantee the
// answer. So the call is made openly and in advance instead, with the reason
// recorded next to it and the provider's own letter kept alongside so the
// disagreement stays visible.
//
// The rule: a player is a centre-forward if leading the line was his main job
// across 2015/16 -> 2025/26. Not whether he can play there, and not where he
// finished his career — where he spent the decade. Hybrids are called on the
// balance of the window, and the ones that are genuinely close say so.

export const CENTRE_FORWARD = "cf";
export const WIDE = "wide";
export const DEEPER = "deeper";

/** reason is read aloud or put on screen whenever a player is held out of a
 *  list, so it has to be a sentence a viewer would accept, not a code. */
export const POSITION_CALL = {
  // --- centre-forwards -----------------------------------------------------
  "Robert Lewandowski":       { role: CENTRE_FORWARD, reason: "Centre-forward throughout, at Dortmund, Bayern and Barcelona." },
  "Harry Kane":               { role: CENTRE_FORWARD, reason: "Centre-forward throughout, drops deep but leads the line." },
  "Erling Haaland":           { role: CENTRE_FORWARD, reason: "Centre-forward throughout." },
  "Karim Benzema":            { role: CENTRE_FORWARD, reason: "Real Madrid's centre-forward for the whole window." },
  "Cristiano Ronaldo":        { role: CENTRE_FORWARD, reason: "A winger earlier in his career, but a centre-forward for all of this decade." },
  "Luis Suárez":              { role: CENTRE_FORWARD, reason: "Centre-forward at Barcelona and Atlético." },
  "Romelu Lukaku":            { role: CENTRE_FORWARD, reason: "Centre-forward throughout." },
  "Ciro Immobile":            { role: CENTRE_FORWARD, reason: "Lazio's centre-forward for the whole window." },
  "Wissam Ben Yedder":        { role: CENTRE_FORWARD, reason: "Centre-forward at Sevilla and Monaco." },
  "Alexandre Lacazette":      { role: CENTRE_FORWARD, reason: "Centre-forward at Lyon and Arsenal." },
  "Lautaro Martínez":         { role: CENTRE_FORWARD, reason: "Inter's centre-forward, usually in a front two." },
  "Jamie Vardy":              { role: CENTRE_FORWARD, reason: "Leicester's centre-forward for the whole window." },
  "Edinson Cavani":           { role: CENTRE_FORWARD, reason: "Centre-forward at PSG and Manchester United." },
  "Edin Džeko":               { role: CENTRE_FORWARD, reason: "Centre-forward throughout." },
  "Serhou Guirassy":          { role: CENTRE_FORWARD, reason: "Centre-forward throughout." },
  "Álvaro Morata":            { role: CENTRE_FORWARD, reason: "Centre-forward throughout." },
  "Sergio Agüero":            { role: CENTRE_FORWARD, reason: "City's centre-forward for his part of the window." },
  // hybrids called as centre-forwards, on the balance of the decade
  "Kylian Mbappé":            { role: CENTRE_FORWARD, close: true, reason: "Played off the left for much of his PSG spell, but leads the line for Real Madrid and France." },
  "Pierre-Emerick Aubameyang": { role: CENTRE_FORWARD, close: true, reason: "Used on the left at Arsenal, but a centre-forward at Dortmund, Marseille and Barcelona." },
  "Iago Aspas":               { role: CENTRE_FORWARD, close: true, reason: "Celta's forward, sometimes in a front two, but the man leading their line." },
  "Andrej Kramarić":          { role: CENTRE_FORWARD, close: true, reason: "Plays as a forward for Hoffenheim, often in a two rather than alone." },
  "Gerard Moreno":            { role: CENTRE_FORWARD, close: true, reason: "Villarreal's forward, shifted left at times but a striker by trade." },

  // --- not centre-forwards -------------------------------------------------
  "Mohamed Salah":            { role: WIDE, reason: "Scores like a striker but plays on the right wing." },
  "Neymar":                   { role: WIDE, reason: "A left-sided forward, not a centre-forward." },
  "Sadio Mané":               { role: WIDE, reason: "Mostly a left winger; used centrally only in spells." },
  "Son Heung-min":            { role: WIDE, reason: "A left-sided forward for nearly all of the window." },
  "Raheem Sterling":          { role: WIDE, reason: "A winger, on either flank." },
  "Lionel Messi":             { role: DEEPER, reason: "A false nine and a right winger — he creates from deeper than a centre-forward." },
  "Antoine Griezmann":        { role: DEEPER, reason: "Plays off the striker, and latterly as a ten." },
  "Paulo Dybala":             { role: DEEPER, reason: "A second striker and playmaker rather than a number nine." },
};

/** True only for a declared centre-forward. An unlisted player is NOT assumed
 *  to be one — a missing call is a gap to fill, not a default, and silently
 *  treating it as a yes is how a winger ends up in a strikers list. */
export function isCentreForward(player) {
  return POSITION_CALL[player]?.role === CENTRE_FORWARD;
}

export function positionReason(player) {
  return POSITION_CALL[player]?.reason ?? null;
}

/** Players in the pool with no call recorded. Must be empty before any list is
 *  published. */
export function unclassified(players) {
  return players.filter((p) => !POSITION_CALL[p]);
}
