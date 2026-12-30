# Episode 013 resource pack: the 2026 team

Generated 2026-12-30 from `data/documented/team2026.json`. Do not hand edit;
re-run `node data/team2026-pack.mjs`.

## A. Subject and angle

The owner's own team of 2026: a first eleven and five substitutes, picked from the
five biggest leagues, in a **3-1-3-3** (GK, 3 CB, 1 DM, 2 CM, 1 AM, 2 W, 1 ST, plus 5 subs).
The subs are named first, then the eleven.

**The window is the thing to get right.** The owner asked for a 2026 team. The provider returns SEASON aggregates with no month level split, so a calendar year cannot be isolated. The owner chose both seasons combined on 2026-12-30.
What it really covers: **August 2025 to December 2026, about 17 months, not 12.**
On screen: **Must say 2025/26 AND 2026/27 SO FAR, never 2026 alone.**

**How the candidates were ranked.** pooled match rating, weighted by appearances in each league season.
Raw saves, tackles and clearances select the WORST teams. The save leaders are Cagliari, Levante and Gladbach; the tackle leaders are Getafe, Everton and Leeds. Volume measures how often a man was needed, not how good he is.
Position comes from positionsDetailed, FIRST code only. That is the shirt; later codes only say where else he can play. Same single rule as episode 002.
Minutes floor: 25 appearances pooled, about half of the games available. Competitions: Big 5 domestic leagues only. Champions League rows are excluded because qualification differs by club, so including them would measure different candidates in different competitions.

**Owner's opener is still outstanding.** Nothing gets scripted until he supplies it.

## B. Every figure, by position

A blank metric below means the player **did not place in the top 50** for it, not
that he recorded zero. See trap 1. Every row is a pooled provider total across the
two seasons, read 2026-12-30.

### Goalkeeper

| Player | Club | Positions | Rating | Apps | Pooled, where he placed |
|---|---|---|---|---|---|
| Moritz Nicolas | Borussia M'gladbach | GK | 7.344 | 34 | clean sheets 13, saves 172 |
| Joan García | FC Barcelona | GK | 7.340 | 30 | clean sheets 19, saves 101 |
| Marco Carnesecchi | Atalanta | GK | 7.290 | 48 | clean sheets 15, saves 162 |
| Berke Özer | LOSC Lille | GK | 7.244 | 43 | clean sheets 18, saves 108 |
| Mike Maignan | AC Milan | GK | 7.232 | 37 | clean sheets 17, saves 150 |
| Bart Verbruggen | Brighton & Hove Albion | GK | 7.204 | 51 | clean sheets 18, saves 141 |
| Jean Butez | Como | GK | 7.192 | 38 | clean sheets 24, saves 106 |
| Gregor Kobel | Borussia Dortmund | GK | 7.187 | 45 | clean sheets 21, saves 122 |

### Centre back (three needed)

| Player | Club | Positions | Rating | Apps | Pooled, where he placed |
|---|---|---|---|---|---|
| Nico Schlotterbeck | Borussia Dortmund | DC/DL | 7.635 | 37 | clearances 173, tackles 76 |
| Jan Paul van Hecke | Brighton & Hove Albion/T | DC | 7.417 | 48 | clearances 244, interceptions 61 |
| Jonathan Tah | FC Bayern München | DC | 7.315 | 36 | clearances 124 |
| Marc Guéhi | Manchester City | DC/DL | 7.300 | 35 | clearances 164, interceptions 50 |
| Dean Huijsen | Real Madrid | DC | 7.288 | 41 | clearances 199, interceptions 23 |
| Virgil van Dijk | Liverpool FC | DC | 7.288 | 51 | clearances 366 |
| Alessandro Bastoni | Inter | DC/DL | 7.271 | 28 | tackles 51 |
| Jacobo Ramón | Como | DC | 7.269 | 45 | clearances 179, interceptions 37 |
| Luka Vušković | Brighton & Hove Albion/H | DC | 7.261 | 41 | clearances 321, interceptions 57 |
| Willi Orbán | RB Leipzig | DC | 7.259 | 44 | clearances 319, interceptions 42, tackles 21 |

### Holding midfield (one needed)

| Player | Club | Positions | Rating | Apps | Pooled, where he placed |
|---|---|---|---|---|---|
| Manuel Locatelli | Juventus | DM/MC | 7.717 | 36 | passes 2473, tackles 102, interceptions 39 |
| Luka Modrić | AC Milan | DM/MC | 7.446 | 46 | passes 2719, interceptions 54, assists 2 |

### Central midfield (two needed)

| Player | Club | Positions | Rating | Apps | Pooled, where he placed |
|---|---|---|---|---|---|
| Joshua Kimmich | FC Bayern München | MC/DM | 7.777 | 39 | passes 3277, assists 11, key passes 75 |
| Vitinha | Paris Saint-Germain | MC | 7.626 | 39 | passes 3543, assists 7, key passes 51 |
| Aleix García | Bayer 04 Leverkusen | MC/DM | 7.507 | 44 | passes 3741, assists 11, key passes 81 |
| Pedri | FC Barcelona | MC/DM | 7.472 | 43 | passes 2789, assists 13, key passes 97 |
| Declan Rice | Arsenal | MC/DM | 7.433 | 48 | passes 2544, assists 10, key passes 82, tackles 70 |
| Elliot Anderson | Manchester City/Nottingh | MC/DM | 7.353 | 51 | passes 2891, assists 4, key passes 55, tackles 104 |
| Dominik Szoboszlai | Liverpool FC | MC/DM/AM | 7.230 | 47 | passes 2428, assists 7, key passes 106 |

### Attacking midfield (one needed)

| Player | Club | Positions | Rating | Apps | Pooled, where he placed |
|---|---|---|---|---|---|
| Jude Bellingham | Real Madrid | AM/MC | 7.406 | 42 | goals 11, assists 8, key passes 67, big chances 5 |
| Arda Güler | Real Madrid | AM/MC/RW | 7.404 | 48 | goals 4, assists 15, key passes 124, big chances 30 |
| Florian Thauvin | RC Lens | AM/ST | 7.382 | 45 | goals 16, assists 14, key passes 123, big chances 28 |
| Nico Paz | Como | AM | 7.360 | 47 | goals 16, assists 10, key passes 71, big chances 13 |
| Rayan Cherki | Manchester City | AM/RW | 7.212 | 33 | goals 5, assists 14, key passes 81, big chances 22 |
| Fermín López | FC Barcelona | AM/MC | 7.212 | 42 | goals 14, assists 14, key passes 57, big chances 23 |
| Cole Palmer | Chelsea | AM/RW | 7.038 | 26 | goals 13, assists 3, key passes 28, big chances 7 |
| Andrej Kramarić | TSG Hoffenheim | AM | 7.029 | 34 | goals 14, assists 6, big chances 7 |

### Wingers (two needed)

| Player | Club | Positions | Rating | Apps | Pooled, where he placed |
|---|---|---|---|---|---|
| Lamine Yamal | FC Barcelona | RW | 8.093 | 42 | goals 27, assists 22, key passes 120, big chances 44 |
| Michael Olise | FC Bayern München | RW | 7.905 | 42 | goals 21, assists 22, key passes 120, big chances 34 |
| Yan Diomande | RB Leipzig/Real Madrid | LW/RW | 7.627 | 48 | goals 15, assists 11, key passes 76, big chances 20 |
| Federico Dimarco | Inter | ML | 7.426 | 35 | goals 7, assists 19, key passes 122, big chances 37 |
| Vinícius Júnior | Real Madrid | LW/ST | 7.423 | 47 | goals 18, assists 8, key passes 90, big chances 13 |
| Jérémy Doku | Manchester City | LW | 7.403 | 39 | assists 7, key passes 77, big chances 19 |
| Kenan Yıldız | Juventus | LW/AM | 7.386 | 36 | goals 10, assists 6, key passes 76, big chances 15 |
| Mason Greenwood | Olympique de Marseille | RW/AM | 7.372 | 32 | goals 16, assists 7, key passes 61, big chances 13 |
| Antonio Nusa | RB Leipzig | LW/ML | 7.271 | 42 | goals 5, assists 7, key passes 56, big chances 20 |
| Bukayo Saka | Arsenal | RW | 7.268 | 38 | goals 10, assists 5, key passes 73, big chances 12 |

### Striker (one needed)

| Player | Club | Positions | Rating | Apps | Pooled, where he placed |
|---|---|---|---|---|---|
| Harry Kane | FC Bayern München | ST | 7.727 | 41 | goals 40, assists 13, big chances 27, shots 162 |
| Kylian Mbappé | Real Madrid | ST | 7.696 | 46 | goals 39, assists 8, big chances 14, shots 223 |
| Erling Haaland | Manchester City | ST | 7.385 | 48 | goals 38, assists 8, big chances 12, shots 173 |
| Marcus Thuram | Inter | ST | 7.222 | 41 | goals 21, assists 9, big chances 10, shots 118 |
| Deniz Undav | VfB Stuttgart | ST/AM | 7.190 | 29 | goals 19, assists 6, big chances 13, shots 146 |
| Lautaro Martínez | Inter | ST | 7.090 | 30 | goals 22, assists 6, big chances 12, shots 119 |

### Full back: NO SLOT in 3-1-3-3, listed so the exclusion is visible

| Player | Club | Positions | Rating | Apps | Pooled, where he placed |
|---|---|---|---|---|---|
| Maximilian Mittelstädt | VfB Stuttgart | DL | 7.412 | 42 | tackles 98, interceptions 61, clearances 41 |

## C. Conflicts and traps

### a zero is not a zero — CRITICAL

The provider censors every list at the top 50 per category per league season. A player absent from a list has NO value, which sums to 0.

- Virgil van Dijk: clearances 366, tackles 0, interceptions 0. He obviously made tackles. He did not place in the top 50 for them.
- Alessandro Bastoni: tackles 51, clearances 0. Same fault, opposite way round.
- Erling Haaland: key passes 0. He did not place; he did not make zero passes.

**Rule:** NEVER put one of these zeros on screen, spoken or written, and never compare two players on a category where either one is absent. Every pooled total is a FLOOR.

### the rating list is censored too — HIGH

David Raya kept 26 clean sheets, more than any other keeper in the five leagues across the two seasons, and has NO rating row at all, because he did not place in the top 50 for rating. The primary ranking cannot see him.

**Rule:** Say on screen that the keeper is picked on clean sheets as well as rating, and do not claim the rating order is a complete ranking of anyone.

### rating cannot cross positions — HIGH

Lamine Yamal 8.093, Virgil van Dijk 7.288. Match rating rewards goals and assists, so attackers outrank defenders by construction.

**Rule:** Rank WITHIN a position only. Never say a number makes one man better than another in a different shirt.

### the window is 17 months — HIGH

The owner chose both seasons pooled, which runs from August 2025, not January 2026.

**Rule:** The screen says the two seasons by name. Never 'in 2026'.

### never the new fields — MEDIUM

expectedGoals, expectedAssists and physical data only exist from about 2025/26, so they are present for 26/27 and patchy for 25/26.

**Rule:** No xG or xA anywhere in this episode. It would flatter the newer season.

### two men excluded by shape — MEDIUM

3-1-3-3 has no full backs. Dimarco (7.426, 19 assists, 122 key passes) and Mittelstaedt (7.412) both out-rate most of the XI.

**Rule:** Name them on screen as held out by the shape, with their numbers. An exclusion that is explained is a story beat; one that is hidden is a hole.

### the formation cannot be written on screen — MEDIUM

A formation is conventionally written 3-1-3-3, and the owner's standing rule bans every hyphen, en dash, em dash, minus sign and middot from on screen text and captions. A character that READS as a hyphen is the same fault, so a middot is no escape either.

**Rule:** On screen the shape is written with spaces, 3 1 3 3, or said in words. The claims checker's dash sweep will catch it, but at script stage, not after a render.

## The recommended sixteen

Ranked inside each position, never across. Override any of it.

### First eleven

| Player | Club | Rating | Why |
|---|---|---|---|
| Joan García | FC Barcelona | 7.340 | Highest rated keeper at a top club, 19 clean sheets in 30 games, the best rate of anyone with that many |
| Nico Schlotterbeck | Borussia Dortmund | 7.635 | Highest rated defender in the five leagues by a clear margin |
| Jan Paul van Hecke | Brighton & Hove Albion/T | 7.417 | Second highest rated, and he placed for interceptions as well as clearances |
| Virgil van Dijk | Liverpool FC | 7.288 | 366 clearances, the most of any player in the five leagues. Rating is three thousandths off Guehi, so this is a judgement call |
| Manuel Locatelli | Juventus | 7.717 | The only true holding midfielder rated above 7.5, and he placed for tackles, interceptions and passing |
| Joshua Kimmich | FC Bayern München | 7.777 | Third highest rated player of all, 11 assists from midfield |
| Vitinha | Paris Saint-Germain | 7.626 | 3543 accurate passes, second only to Aleix Garcia |
| Arda Güler | Real Madrid | 7.404 | 124 key passes and 30 big chances, far more creation than Bellingham. Two thousandths apart on rating |
| Lamine Yamal | FC Barcelona | 8.093 | 8.093, the highest rated player in the five leagues. 44 big chances created, the most of anyone |
| Michael Olise | FC Bayern München | 7.905 | 7.905, second highest of anyone. 21 goals and 22 assists |
| Harry Kane | FC Bayern München | 7.727 | 40 goals, the most of anyone, and 27 big chances created on top |

### The five substitutes, named first in the episode

| Player | Club | Rating | Why |
|---|---|---|---|
| Jean Butez | Como | 7.192 | 24 clean sheets, the most of any keeper who has a rating row |
| Jonathan Tah | FC Bayern München | 7.315 | Third highest rated centre back |
| Pedri | FC Barcelona | 7.472 | 13 assists from central midfield |
| Vinícius Júnior | Real Madrid | 7.423 | 18 goals and 8 assists from the left |
| Kylian Mbappé | Real Madrid | 7.696 | 39 goals, one behind Kane |

**The man left out, and the biggest talking point available.** Erling Haaland scored 38 goals across the two seasons, two behind Kane and one behind Mbappe, and there is one striker shirt and one striker on the bench. Leaving him out of the sixteen entirely is the line that will fill the comments. It is also defensible: his rating is 7.385 against Kane's 7.727.

## D. Image plan

One row per intended frame. Sizes read off the files on 2026-12-30.

| Frame | File | Size | Status | Why |
|---|---|---|---|---|
| Kane, striker | assets/players/ep003/kane.jpg | 682x450 | HAVE | Bayern red with the Telekom shirt. Right club, right era. Small, so it needs a bounded panel rather than full bleed |
| Haaland, the omission | assets/players/ep003/haaland.jpg | 1920x1080 | HAVE | City sky blue at the Etihad. Right club. Wide shot, so he needs cropping in |
| van Dijk, centre back | assets/players/ep003/vandijk.jpg | 1657x1243 | CAUTION | Liverpool red, so the club is right, but it is the New Balance shirt they stopped wearing in 2020. The caption would name a 2025/26 record over a 2019 kit |
| Modric | assets/players/ep003/modric.jpg | 554x554 | UNUSABLE | Real Madrid white. He is at AC Milan. A real photograph under a false caption, which is the exact trap that keeps costing us |
| The other thirteen | none | none | NEED | See the ask |

## E. The ask

**Thirteen photographs, and this is the largest picture ask any episode has had.**
A team of sixteen needs sixteen faces, and the repository holds two that are
clean. For each: in his CURRENT club's kit, 800px on the short side or better.

Goalkeeper: **Joan García** (Barcelona), **Jean Butez** (Como).
Defence: **Nico Schlotterbeck** (Dortmund), **Jan Paul van Hecke** (Brighton),
**Jonathan Tah** (Bayern), and a **current** van Dijk in the Nike Liverpool shirt.
Midfield: **Manuel Locatelli** (Juventus), **Joshua Kimmich** (Bayern),
**Vitinha** (PSG), **Pedri** (Barcelona), **Arda Güler** (Real Madrid).
Attack: **Lamine Yamal** (Barcelona), **Michael Olise** (Bayern),
**Vinícius Júnior** (Real Madrid), **Kylian Mbappé** (Real Madrid).

If any of them cannot be got, say so and that player comes out of the sixteen
rather than going on screen with no face or the wrong one.

**And the opener.** Every episode starts from your own framing. Nothing is
scripted until you give it.

## F. What I could not get

- **A calendar 2026 split.** The provider returns season aggregates only. Six
  match level endpoint shapes were probed on 2026-12-29 and every one returned
  Not found, so this is not a quota problem and will not be retried.
- **A complete ranking of anything.** Lists are censored at the top 50 per
  category per league season. David Raya, with the most clean sheets of any
  keeper, has no rating row at all.
- **A with and without record for any player.** Same endpoint limit. The owner's
  standing match impact rule is served here by rating with its league rank, and
  by clean sheets for the keeper, never by an estimated win rate.
- **Thirteen of the sixteen photographs.** See the ask.
