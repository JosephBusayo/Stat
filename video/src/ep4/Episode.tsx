// Episode 004 — "Why is Manchester United so bad?"
//
// The cinematic direction, applied to the whole episode: the picture is the
// frame, type sits on the image, and the cut rate follows the sentence. One
// scene per narration line, positioned by the recorded audio (see cues.ts), so
// a re-record moves everything automatically and nothing is typed twice.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { AT, LEN, TOTAL, SPOKEN_FRAMES, FPS } from "./cues";
import { Dark, Plate, NoPlate, TypePlate, Slam, Big, Fade, Lower, Centre, Kicker, Note,
  Stat, CHALK, DIM, INK } from "./kit";
import { Finishes, Flash, CHURN, Bars, Deficits } from "./charts";
import { FERGUSON_PCT, BEST_SINCE, WORST_TWO, GAP, SECONDS, TOP4, OUTSIDE4,
  SEASONS_SINCE, PERMANENT, MANAGERS, FEE_ROWS, FEE_SUM, FEES_AFTER_2013,
  LEADERSHIP, ASHWORTH_DAYS } from "./data";

const F = (id: string) => ({ from: AT[id], durationInFrames: LEN[id] });
const Scene: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <Sequence {...F(id)} name={id}>{children}</Sequence>
);
const pct = (n: number) => n.toFixed(1);

/** Narration, one file per line, laid end to end. The gaps between lines are
 *  inside the wav files themselves, so this is a straight concatenation. */
const Voice: React.FC = () => (
  <>{Object.keys(LEN).map((id) => (
    <Sequence key={id} {...F(id)}>
      <Audio src={staticFile(`audio-ep4b/${id}.wav`)} />
    </Sequence>
  ))}</>
);

export const Episode4: React.FC = () => (
  <Dark>
    <Voice />

    {/* ---------------------------------------------------------------- 1. the kingdom */}
    <Scene id="s1-open">
      <Plate src="players/ep004/ferguson-trophy.jpg" name="Manchester United" focus="50% 40%" warm dim={0.46} />
      <Lower>
        <Slam lines={["TWENTY LEAGUE TITLES.", "NOBODY HAS MORE."]} size={104} hero={1} />
        <Note delay={120}>Thirteen of them in the Premier League, also a record.</Note>
      </Lower>
    </Scene>

    <Scene id="s1-fergie">
      <Plate src="players/ep004/ferguson.jpg" name="Alex Ferguson / 1986 to 2013" focus="50% 24%" warm />
      <Lower>
        <div style={{ display: "flex", gap: 120, alignItems: "flex-end" }}>
          <Stat label="Matches in charge" n="1,500" delay={20} size={180} />
          <Stat label="Won" n={pct(FERGUSON_PCT)} unit="%" delay={120} colour={theme.colors.gold} size={180} />
        </div>
      </Lower>
    </Scene>

    <Scene id="s1-trophies">
      <NoPlate />
      <Centre>
        <Big n="38" delay={4} colour={theme.colors.gold} />
        <Fade delay={26}>
          <div style={{ fontSize: 44, letterSpacing: ".16em", textTransform: "uppercase",
            color: DIM, marginTop: 18 }}>trophies</div>
        </Fade>
        <Fade delay={74}>
          <div style={{ fontSize: 40, color: "rgba(237,241,236,.72)", marginTop: 36 }}>
            13 league titles / 5 FA Cups / 2 European Cups
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s1-treble">
      <Plate src="players/ep004/treble-1999.jpg" name="The treble parade, 1999" focus="50% 46%" warm dim={0.5} />
      <Lower>
        <Kicker>1998/99</Kicker>
        <Slam lines={["THE LEAGUE.", "THE FA CUP.", "THE EUROPEAN CUP."]} size={96} hero={2} delay={10} />
        <Note delay={190}>And forty-five matches without defeat along the way.</Note>
      </Lower>
    </Scene>

    <Scene id="s1-goals">
      <NoPlate />
      <Lower>
        <Stat label="1999 to 2000 / league goals" n="97" delay={6} colour={theme.colors.gold} />
        <Note delay={80}>No United side has scored as many since.</Note>
      </Lower>
    </Scene>

    <Scene id="s1-2008">
      <Plate src="players/ep004/ucl-2008.jpg" name="Moscow / May 2008" focus="50% 42%" warm dim={0.38} />
      <Lower>
        <Slam lines={["CHAMPIONS OF EUROPE."]} size={104} />
        <Fade delay={190}>
          <div style={{ display: "flex", gap: 90, alignItems: "flex-end", marginTop: 28 }}>
            <Stat label="League games without conceding" n="14" delay={200} colour={theme.colors.gold} size={150} />
          </div>
        </Fade>
      </Lower>
    </Scene>

    <Scene id="s1-last">
      <Plate src="players/ep004/ferguson-trophy.jpg" name="May 2013" focus="46% 36%" warm dim={0.5} />
      <Lower>
        <Slam lines={["ONE MORE TITLE,", "THEN HE WENT."]} size={110} hero={1} />
        <Note delay={120}>Eighty-nine points, and a trophy on the way out.</Note>
      </Lower>
    </Scene>

    {/* ---------------------------------------------------------------- 2. the fall */}
    <Scene id="s2-hinge">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["EVERYTHING SO FAR", "HAPPENED BEFORE THAT MAY."]} size={92}
          style={{ textAlign: "center" }} />
        <Fade delay={100}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 92,
            letterSpacing: "-.04em", color: theme.colors.accent, marginTop: 40 }}>
            None of it has happened since.
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s2-since">
      <NoPlate />
      <Centre>
        <div style={{ display: "flex", gap: 260, alignItems: "flex-end" }}>
          <Stat label="Seasons since" n={String(SEASONS_SINCE)} delay={4} />
          <Stat label="Titles" n="0" delay={44} colour={theme.colors.accent} />
        </div>
      </Centre>
    </Scene>

    <Scene id="s2-shape">
      <AbsoluteFill style={{ background: INK }} />
      <div style={{ position: "absolute", left: 210, top: 150 }}>
        <Kicker>Where they have finished since 2013</Kicker>
      </div>
      <Finishes delay={6} />
      {/* Top right, not bottom: the season labels own the bottom of the plot and
          the first cut of this scene put the summary straight through them. */}
      <div style={{ position: "absolute", right: 150, top: 140, display: "flex", gap: 70 }}>
        <Fade delay={120}><div><div style={{ fontSize: 26, color: DIM, letterSpacing: ".16em",
          textTransform: "uppercase" }}>Second</div>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 64,
            color: theme.colors.gold }}>{SECONDS}×</div></div></Fade>
        <Fade delay={150}><div><div style={{ fontSize: 26, color: DIM, letterSpacing: ".16em",
          textTransform: "uppercase" }}>Top four</div>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 64,
            color: CHALK }}>{TOP4}</div></div></Fade>
        <Fade delay={180}><div><div style={{ fontSize: 26, color: DIM, letterSpacing: ".16em",
          textTransform: "uppercase" }}>Outside it</div>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 64,
            color: theme.colors.accent }}>{OUTSIDE4}</div></div></Fade>
      </div>
    </Scene>

    <Scene id="s2-bad">
      <AbsoluteFill style={{ background: INK }} />
      <Finishes lit={[10, 11]} instant />
      <div style={{ position: "absolute", right: 150, top: 150, textAlign: "right" }}>
        <Fade delay={70}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 96,
            color: theme.colors.accent, letterSpacing: "-.04em" }}>15th</div>
          <div style={{ fontSize: 34, color: DIM }}>42 points / 2024/25</div>
        </Fade>
      </div>
    </Scene>

    <Scene id="s2-whiplash">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <div style={{ display: "flex", alignItems: "center", gap: 70 }}>
          <div style={{ textAlign: "center" }}>
            <Big n="15th" delay={4} colour={theme.colors.accent} size={200} />
            <div style={{ fontSize: 30, color: DIM, marginTop: 14 }}>2024/25</div>
          </div>
          <Fade delay={60}><div style={{ fontSize: 90, color: DIM }}>→</div></Fade>
          <div style={{ textAlign: "center" }}>
            <Big n="3rd" delay={74} colour={theme.colors.gold} size={200} />
            <div style={{ fontSize: 30, color: DIM, marginTop: 14 }}>2025/26</div>
          </div>
        </div>
        <Note delay={140} width={1200}>The season straight afterwards.</Note>
      </Centre>
    </Scene>

    <Scene id="s2-now">
      <Plate src="players/ep004/pochettino.jpg" name="This season" focus="50% 30%" dim={0.52} />
      <Lower>
        <Kicker>Longest run without a win in the entire division</Kicker>
        <Big n="11" unit="games" delay={110} colour={theme.colors.accent} />
      </Lower>
    </Scene>

    <Scene id="s2-crowd">
      <Plate src="players/ep004/city-defeat.jpg" name="Old Trafford, September" focus="58% 34%" dim={0.62} zoom={1.1} />
      <Centre>
        <Big n="74,161" delay={6} size={210} />
        <Fade delay={60}>
          <div style={{ fontSize: 40, color: "rgba(237,241,236,.74)", marginTop: 34,
            lineHeight: 1.45 }}>
            The biggest crowd at any match in the league all season.<br />
            They watched United lose at home to Manchester City.
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s2-nofloor">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["CHAMPIONS. FIFTEENTH.", "THIRD. AND NOW THIS."]} size={96}
          style={{ textAlign: "center" }} />
        <Fade delay={150}>
          <div style={{ fontSize: 44, color: theme.colors.gold, marginTop: 42 }}>
            A decline at least goes in one direction.
          </div>
        </Fade>
      </Centre>
    </Scene>

    {/* ---------------------------------------------------------------- 3. the question */}
    <Scene id="s3-title">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["WHAT IS ACTUALLY WRONG", "WITH MANCHESTER UNITED?"]} size={110} hero={1}
          style={{ textAlign: "center" }} />
      </Centre>
    </Scene>

    {/* ---------------------------------------------------------------- 4. the managers */}
    <Scene id="s4-open">
      <Plate src="players/ep004/pochettino.jpg" name="Mauricio Pochettino / 2026 onwards" focus="50% 26%" dim={0.5} />
      <Lower><Slam lines={["THEY KEEP CHANGING", "THE MANAGER."]} size={112} hero={1} /></Lower>
    </Scene>

    <Scene id="s4-churn">
      {CHURN.map((m, i) => {
        const per = Math.floor((LEN["s4-churn"] - 70) / CHURN.length);
        return (
          <Sequence key={i} from={i * per} durationInFrames={per}>
            <Flash m={m} i={i} />
          </Sequence>
        );
      })}
      <Sequence from={LEN["s4-churn"] - 70}>
        <AbsoluteFill style={{ background: "rgba(11,16,14,.86)", justifyContent: "center",
          alignItems: "center" }}>
          <Big n={String(MANAGERS.length)} delay={2} colour={theme.colors.gold} />
          <div style={{ fontSize: 40, letterSpacing: ".16em", textTransform: "uppercase",
            color: "rgba(237,241,236,.7)", marginTop: 10 }}>men in that job</div>
          <Fade delay={26}>
            <div style={{ fontSize: 32, color: DIM, marginTop: 18 }}>
              {PERMANENT.permanent} permanent / {PERMANENT.caretaker_or_interim} caretaker or interim
            </div>
          </Fade>
        </AbsoluteFill>
      </Sequence>
    </Scene>

    <Scene id="s4-but">
      <AbsoluteFill style={{ background: INK }} />
      <Lower><Slam lines={["BUT THAT MIGHT NOT", "ACTUALLY BE TRUE."]} size={112} hero={1} delay={4} /></Lower>
    </Scene>

    <Scene id="s4-fergie">
      <Plate src="players/ep004/ferguson.jpg" name="Alex Ferguson" focus="50% 24%" dim={0.5} />
      <Lower>
        <Kicker>Ferguson / 1986 to 2013</Kicker>
        <Big n={pct(FERGUSON_PCT)} unit="%" delay={10} colour={theme.colors.gold} />
      </Lower>
    </Scene>

    <Scene id="s4-mourinho">
      <Plate src="players/ep004/mourinho-united.jpg" name="José Mourinho / 2016 to 2018" focus="50% 30%" dim={0.5} />
      <Lower>
        <Kicker>Best record of anyone since</Kicker>
        <Big n={pct(BEST_SINCE.win_pct)} unit="%" delay={10} />
      </Lower>
    </Scene>

    <Scene id="s4-gap">
      <AbsoluteFill style={{ background: INK, justifyContent: "center", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 90 }}>
          <div><Kicker>Ferguson</Kicker>
            <Big n={pct(FERGUSON_PCT)} unit="%" delay={2} colour={theme.colors.gold} /></div>
          <div><Kicker delay={8}>Mourinho</Kicker>
            <Big n={pct(BEST_SINCE.win_pct)} unit="%" delay={10} /></div>
        </div>
        <div style={{ marginTop: 64, textAlign: "center", width: 1500 }}>
          <Slam lines={[`${GAP} POINTS APART`]} size={86} hero={0} delay={100}
            style={{ textAlign: "center" }} />
          <Fade delay={130}>
            <div style={{ fontSize: 40, color: "rgba(237,241,236,.66)", marginTop: 24 }}>
              Two and a half years at almost Ferguson's rate, and nothing changed.
            </div>
          </Fade>
        </div>
      </AbsoluteFill>
    </Scene>

    <Scene id="s4-cause">
      <Plate src="players/ep004/mourinho-intense.jpg" name="José Mourinho / sacked December 2018"
        focus="50% 26%" dim={0.5} />
      <Lower>
        <Slam lines={["HE WAS SACKED", "ANYWAY."]} size={120} hero={1} />
        <Note delay={150}>The manager is the one thing a club knows how to replace.</Note>
      </Lower>
    </Scene>

    <Scene id="s4-neville">
      <Plate src="players/ep004/gary-neville.webp" name="Gary Neville / November 2026"
        focus="50% 24%" dim={0.56} />
      <Lower>
        <Fade delay={10}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 62,
            lineHeight: 1.26, color: CHALK, maxWidth: 1420, letterSpacing: "-.02em" }}>
            “You can keep changing the manager and thinking that's going to be the answer.
            <span style={{ color: theme.colors.gold }}> Eight managers in twelve years have
            proved that it isn't.”</span>
          </div>
        </Fade>
      </Lower>
    </Scene>

    <Scene id="s4-worst">
      <AbsoluteFill style={{ background: INK }} />
      <AbsoluteFill style={{ flexDirection: "row" }}>
        {WORST_TWO.map((m, i) => (
          <div key={m.name} style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            {m.img ? <Plate src={m.img} name={m.short} focus="50% 24%" dim={0.52} zoom={1.08} />
                   : <TypePlate name={m.short} />}
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, textAlign: "center" }}>
              <Fade delay={10 + i * 26}>
                <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 150,
                  color: theme.colors.accent, letterSpacing: "-.05em" }}>
                  {m.win_pct.toFixed(0)}<span style={{ fontSize: 60 }}>%</span>
                </div>
                <div style={{ fontSize: 26, color: DIM, marginTop: 10 }}>
                  {m.from.slice(0, 4)}{m.to === "present" ? " to now" : ` to ${m.to.slice(0, 4)}`}
                </div>
              </Fade>
            </div>
          </div>
        ))}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center" }}>
        <Kicker>The two worst records of the entire period</Kicker>
      </div>
    </Scene>

    <Scene id="s4-pattern">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Fade delay={6}>
          <div style={{ fontSize: 44, color: DIM, lineHeight: 1.5, maxWidth: 1400 }}>
            Different managers. Different reputations. Completely different methods.
          </div>
        </Fade>
        <Slam lines={["WHATEVER IS WRONG IS NOT", "STANDING IN THE DUGOUT."]} size={94} hero={1}
          delay={150} style={{ textAlign: "center", marginTop: 50 }} />
      </Centre>
    </Scene>

    <Scene id="s5-comments">
      <AbsoluteFill style={{ background: "#0E1411" }} />
      <Centre>
        <div style={{ borderLeft: `6px solid ${theme.colors.primary}`, paddingLeft: 48,
          textAlign: "left", maxWidth: 1420 }}>
          <Kicker>A question for you</Kicker>
          <Fade delay={16}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 82,
              lineHeight: 1.18, letterSpacing: "-.03em", color: CHALK, marginTop: 18 }}>
              When do you think it<br />started going wrong?
            </div>
          </Fade>
          <Note delay={150}>Leave it in the comments.</Note>
        </div>
      </Centre>
    </Scene>

    {/* ---------------------------------------------------------------- 6. the signings */}
    <Scene id="s6-open">
      <AbsoluteFill style={{ background: INK }} />
      <Lower>
        <Kicker>The second answer</Kicker>
        <Slam lines={["THE PLAYERS", "THEY BOUGHT."]} size={118} hero={1} delay={10} />
      </Lower>
    </Scene>

    <Scene id="s6-audit">
      <NoPlate />
      <Centre>
        <Kicker>2022 / every significant signing since Ferguson, sorted</Kicker>
        <Big n="33" delay={40} size={260} />
        <Fade delay={70}>
          <div style={{ fontSize: 44, letterSpacing: ".16em", textTransform: "uppercase",
            color: DIM, marginTop: 18 }}>signings reviewed</div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s6-two">
      <Plate src="players/ep004/ibrahimovic.jpg" name="Zlatan Ibrahimović" focus="50% 22%" dim={0.64} zoom={1.06} />
      <Centre>
        <Big n="2" delay={4} colour={theme.colors.gold} />
        <Fade delay={30}>
          <div style={{ fontSize: 44, letterSpacing: ".16em", textTransform: "uppercase",
            color: DIM, marginTop: 16 }}>that worked</div>
        </Fade>
        <Fade delay={66}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 60,
            color: CHALK, marginTop: 40, lineHeight: 1.3 }}>
            Zlatan Ibrahimović<br />Bruno Fernandes
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s6-graveyard">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["“A GRAVEYARD", "FOR FOOTBALLERS.”"]} size={112} hero={1}
          style={{ textAlign: "center" }} />
      </Centre>
    </Scene>

    <Scene id="s6-caveat">
      <AbsoluteFill style={{ background: "#0E1411" }} />
      <Centre>
        <Fade delay={4}>
          <div style={{ border: `2px solid rgba(237,241,236,.2)`, padding: "40px 64px",
            fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 78, color: CHALK }}>
            That was 2022
          </div>
        </Fade>
        <Note delay={60} width={1300}>
          So it says nothing about anyone signed since, but it tells you where
          the club already was by then.
        </Note>
      </Centre>
    </Scene>

    {/* The ten biggest fees in the club's history, cut one per beat the way the
        thirteen managers were. No photographs of these players are held, so the
        card is the fee and the name -- a designed absence, never somebody
        else's face. */}
    <Scene id="s6-ten">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Kicker>The ten biggest fees in the club's history</Kicker>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20,
          marginTop: 44, width: 1620 }}>
          {FEE_ROWS.map((r, i) => (
            <Fade key={r[1]} delay={8 + i * 9}>
              <div style={{ border: "2px solid rgba(237,241,236,.18)", borderRadius: 8,
                padding: "22px 16px", textAlign: "center" }}>
                <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 44,
                  color: theme.colors.gold, letterSpacing: "-.03em" }}>£{r[3]}m</div>
                <div style={{ fontSize: 26, color: CHALK, marginTop: 8, lineHeight: 1.25 }}>{r[1]}</div>
              </div>
            </Fade>
          ))}
        </div>
      </Centre>
    </Scene>

    <Scene id="s6-allten">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Kicker>Every one of them bought after Ferguson left</Kicker>
        <div style={{ marginTop: 18 }}>
          <Big n={`£${FEE_SUM}m`} delay={10} colour={theme.colors.gold} size={190} />
        </div>
        <Fade delay={110}>
          <div style={{ fontSize: 48, color: CHALK, marginTop: 36, lineHeight: 1.4 }}>
            {FEES_AFTER_2013 ? "All ten." : ""} Not one of them has won a league title here.
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s6-records">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <div style={{ textAlign: "left" }}>
          {[["British record", "Ángel Di María, 2014"],
            ["British record again", "Paul Pogba, 2016"],
            ["World record for a teenager", "Anthony Martial"],
            ["World record for a defender", "Harry Maguire"]].map(([k, v], i) => (
            <Fade key={k} delay={10 + i * 42}>
              <div style={{ display: "flex", gap: 36, alignItems: "baseline", marginBottom: 22 }}>
                <span style={{ fontSize: 32, letterSpacing: ".12em", textTransform: "uppercase",
                  color: theme.colors.primary, width: 520 }}>{k}</span>
                <span style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 56,
                  color: CHALK, letterSpacing: "-.02em" }}>{v}</span>
              </div>
            </Fade>
          ))}
        </div>
        <Fade delay={200}>
          <div style={{ fontSize: 46, color: theme.colors.gold, marginTop: 40 }}>
            They have not been outbid. They have been outthought.
          </div>
        </Fade>
      </Centre>
    </Scene>

    {/* ---------------------------------------------------------------- the money */}
    <Scene id="s6-money">
      <AbsoluteFill style={{ background: INK }} />
      <Centre><Slam lines={["NOW LOOK AT", "WHAT IT COST."]} size={120} hero={1}
        style={{ textAlign: "center" }} /></Centre>
    </Scene>

    <Scene id="s6-cies">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Kicker>Transfer deficit / the ten years to 2024</Kicker>
        <div style={{ marginTop: 20 }}>
          <Big n="€1.304bn" delay={30} colour={theme.colors.accent} size={190} />
        </div>
        <Fade delay={120}>
          <div style={{ fontSize: 46, color: CHALK, marginTop: 36, lineHeight: 1.4 }}>
            The worst of any club in world football.
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s6-second">
      <AbsoluteFill style={{ background: INK, justifyContent: "center", alignItems: "center" }}>
        <div style={{ position: "absolute", top: 230 }}>
          <Kicker>Transfer deficit / the ten years to 2024</Kicker>
        </div>
        <Bars max={1304} delay={4} rows={[
          { label: "1 / Manchester United", v: -1304 },
          { label: "2 / Chelsea", v: -1209 },
          { label: "3 / Paris Saint-Germain", v: -991 },
        ]} />
      </AbsoluteFill>
    </Scene>

    <Scene id="s6-gross">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Kicker>Total spent, same decade</Kicker>
        <Fade delay={20}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 70,
            color: CHALK, marginTop: 26, lineHeight: 1.4 }}>
            Only one club in the world<br />spent more than United.
          </div>
        </Fade>
        <Fade delay={120}>
          <div style={{ fontSize: 46, color: theme.colors.gold, marginTop: 34 }}>
            Chelsea. €2.78bn.
          </div>
        </Fade>
        <Note delay={170}>This is not a club that refused to open its wallet.</Note>
      </Centre>
    </Scene>

    <Scene id="s6-madrid">
      <AbsoluteFill style={{ background: INK, justifyContent: "center", alignItems: "center" }}>
        <div style={{ position: "absolute", top: 230 }}>
          <Kicker>Transfer deficit / the ten years to 2024</Kicker>
        </div>
        <Bars max={1304} delay={10} rows={[
          { label: "Manchester United", v: -1304, note: "1st of every club in world football" },
          { label: "Real Madrid", v: -304, note: "25th, while winning the Champions League" },
        ]} />
      </AbsoluteFill>
    </Scene>

    <Scene id="s6-everyyear">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Deficits delay={10} />
        <Fade delay={150}>
          <div style={{ fontSize: 44, color: theme.colors.accent, marginTop: 34 }}>
            A loss in every single one of the ten.
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s6-policy">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["ONE BAD YEAR IS BAD LUCK.", "TEN IN A ROW IS A POLICY."]} size={92} hero={1}
          style={{ textAlign: "center" }} />
      </Centre>
    </Scene>

    {/* ---------------------------------------------------------------- 7. the structure */}
    <Scene id="s7-open">
      <AbsoluteFill style={{ background: INK }} />
      <Centre><Slam lines={["THE PART THAT NEVER", "MAKES THE HIGHLIGHTS."]} size={96}
        style={{ textAlign: "center" }} /></Centre>
    </Scene>

    <Scene id="s7-two">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Kicker>Summer 2013</Kicker>
        <Slam lines={["THEY DID NOT LOSE", "ONE IRREPLACEABLE MAN."]} size={92} delay={10}
          style={{ textAlign: "center" }} />
        <Fade delay={140}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 104,
            color: theme.colors.gold, marginTop: 28 }}>They lost two.</div>
        </Fade>
      </Centre>
    </Scene>

    {/* The owner supplied a photograph of the two men together, which replaces
        the split card that paired Ferguson with a type plate. One frame of the
        pair says "they lost two" better than two frames of one each. */}
    <Scene id="s7-gill">
      <Plate src="players/ep004/ferguson-gill.jpg" name="Alex Ferguson and David Gill"
        focus="50% 34%" dim={0.56} zoom={1.08} />
      <Lower>
        <div style={{ display: "flex", gap: 110 }}>
          <Fade delay={10}>
            <div>
              <div style={{ fontSize: 30, letterSpacing: ".18em", textTransform: "uppercase",
                color: DIM }}>Manager, 26 years</div>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 58,
                color: CHALK, marginTop: 10 }}>Retired, May 2013</div>
            </div>
          </Fade>
          <Fade delay={70}>
            <div>
              <div style={{ fontSize: 30, letterSpacing: ".18em", textTransform: "uppercase",
                color: DIM }}>Chief executive, 2003 to 2013</div>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 58,
                color: theme.colors.gold, marginTop: 10 }}>Left the same summer</div>
            </div>
          </Fade>
        </div>
      </Lower>
    </Scene>

    <Scene id="s7-search">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["THIRTEEN YEARS LOOKING", "FOR ANOTHER FERGUSON , "]} size={88}
          style={{ textAlign: "center" }} />
        <Fade delay={120}>
          <div style={{ fontSize: 48, color: theme.colors.gold, marginTop: 40, lineHeight: 1.35 }}>
            by people who had never had to find one.
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s7-neville">
      <Plate src="players/ep004/gary-neville.webp" name="Gary Neville / November 2026"
        focus="50% 24%" dim={0.58} />
      <Lower>
        <Fade delay={10}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 56,
            lineHeight: 1.3, color: CHALK, maxWidth: 1480, letterSpacing: "-.02em" }}>
            “If you recruit badly, if you've got a poor performance department, a poor
            recruitment department, and no strong leadership right through the club,
            <span style={{ color: theme.colors.gold }}> you will fail.”</span>
          </div>
        </Fade>
      </Lower>
    </Scene>

    {/* They did build the structure. Then they churned the structure. */}
    <Scene id="s7-tried">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["AND THEY DID GO", "AND TRY TO FIX IT."]} size={104}
          style={{ textAlign: "center" }} />
      </Centre>
    </Scene>

    <Scene id="s7-berrada">
      <Plate src="players/ep004/berrada.jpg" name={LEADERSHIP.berrada.name} focus="50% 30%" dim={0.5} />
      <Lower>
        <Kicker>{LEADERSHIP.berrada.role}, from {LEADERSHIP.berrada.from}</Kicker>
        <Slam lines={["OUT OF", "MANCHESTER CITY."]} size={96} hero={1} delay={16} />
        <Note delay={130}>Take the person from the club that has done it best.</Note>
      </Lower>
    </Scene>

    <Scene id="s7-ashworth">
      <Plate src="players/ep004/ashworth.jpg" name={LEADERSHIP.ashworth.name} focus="50% 26%" dim={0.5} />
      <Lower>
        <Kicker>{LEADERSHIP.ashworth.role}, out of Newcastle</Kicker>
        <Slam lines={["ABOUT AS GOOD", "AS IT GETS."]} size={96} delay={16} />
      </Lower>
    </Scene>

    <Scene id="s7-160">
      <Plate src="players/ep004/ashworth.jpg" name={LEADERSHIP.ashworth.name} focus="50% 26%" dim={0.74} zoom={1.2} />
      <Centre>
        <Fade delay={6}>
          <div style={{ fontSize: 40, color: DIM, letterSpacing: ".06em" }}>
            1 July 2024 to 8 December 2024
          </div>
        </Fade>
        <div style={{ marginTop: 16 }}>
          <Big n={String(ASHWORTH_DAYS)} delay={46} colour={theme.colors.accent} size={250} />
        </div>
        <Fade delay={96}>
          <div style={{ fontSize: 46, letterSpacing: ".16em", textTransform: "uppercase",
            color: DIM, marginTop: 14 }}>days</div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s7-point">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["THEY BUILT THE STRUCTURE.", "THEN THEY CHURNED IT."]} size={92} hero={1}
          style={{ textAlign: "center" }} />
      </Centre>
    </Scene>

    <Scene id="s7-unknowable">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["NOBODY CAN TELL YOU", "WHAT IT HAS COST."]} size={104} hero={1}
          style={{ textAlign: "center" }} />
      </Centre>
    </Scene>

    <Scene id="s7-spread">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Kicker>Published totals for the post-Ferguson spend</Kicker>
        <Fade delay={30}>
          <div style={{ display: "flex", alignItems: "center", gap: 50, marginTop: 40 }}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 130,
              color: CHALK, letterSpacing: "-.05em" }}>£1.25bn</div>
            <div style={{ fontSize: 70, color: DIM }}>↔</div>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 130,
              color: theme.colors.accent, letterSpacing: "-.05em" }}>£2.5bn+</div>
          </div>
        </Fade>
        <Note delay={150} width={1400}>
          Depending on which years you count, and whether you subtract the players
          they sold.
        </Note>
      </Centre>
    </Scene>

    <Scene id="s7-audit">
      <NoPlate />
      <Centre>
        <Fade delay={4}>
          <div style={{ border: `2px solid rgba(237,241,236,.22)`, padding: "36px 60px",
            fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 64,
            letterSpacing: ".06em", color: CHALK }}>NYSE : MANU</div>
        </Fade>
        <Fade delay={80}>
          <div style={{ fontSize: 46, color: "rgba(237,241,236,.78)", marginTop: 40,
            lineHeight: 1.4, maxWidth: 1300 }}>
            It should be one of the easiest clubs in football to add up.<br />
            <span style={{ color: theme.colors.gold }}>It turns out to be one of the worst.</span>
          </div>
        </Fade>
      </Centre>
    </Scene>

    {/* ---------------------------------------------------------------- 9. what should happen */}
    <Scene id="s9-open">
      <AbsoluteFill style={{ background: INK }} />
      <Centre><Slam lines={["SO WHAT SHOULD", "THEY ACTUALLY DO?"]} size={118} hero={1}
        style={{ textAlign: "center" }} /></Centre>
    </Scene>

    <Scene id="s9-not">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <div style={{ position: "relative", display: "inline-block" }}>
          <Slam lines={["NOT ANOTHER MANAGER"]} size={100} style={{ textAlign: "center" }} />
          <Fade delay={60}>
            <div style={{ position: "absolute", left: -20, right: -20, top: "40%", height: 8,
              background: theme.colors.accent }} />
          </Fade>
        </div>
        <Note delay={110}>Thirteen times is enough of a sample.</Note>
      </Centre>
    </Scene>

    <Scene id="s9-finish">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["NOBODY AT THIS CLUB", "IS ALLOWED TO", "FINISH ANYTHING."]} size={104} hero={2}
          style={{ textAlign: "center" }} />
      </Centre>
    </Scene>

    {/* The whole argument in one frame: the two tenures beside each other. */}
    <Scene id="s9-contrast">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <div style={{ display: "flex", gap: 260, alignItems: "flex-end" }}>
          <Fade delay={6}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 190,
                color: theme.colors.gold, letterSpacing: "-.05em", lineHeight: 1 }}>26</div>
              <div style={{ fontSize: 38, letterSpacing: ".16em", textTransform: "uppercase",
                color: DIM, marginTop: 14 }}>years</div>
              <div style={{ fontSize: 36, color: CHALK, marginTop: 10 }}>Ferguson</div>
            </div>
          </Fade>
          <Fade delay={80}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 190,
                color: theme.colors.accent, letterSpacing: "-.05em", lineHeight: 1 }}>
                {ASHWORTH_DAYS}</div>
              <div style={{ fontSize: 38, letterSpacing: ".16em", textTransform: "uppercase",
                color: DIM, marginTop: 14 }}>days</div>
              <div style={{ fontSize: 36, color: CHALK, marginTop: 10 }}>
                {LEADERSHIP.ashworth.name}</div>
            </div>
          </Fade>
        </div>
      </Centre>
    </Scene>

    <Scene id="s9-regimes">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Kicker>The ten record signings, by the year they were bought</Kicker>
        <div style={{ display: "flex", gap: 14, marginTop: 50 }}>
          {FEE_ROWS.map((r, i) => (
            <Fade key={r[1]} delay={6 + i * 7}>
              <div style={{ width: 150, height: 150, borderRadius: 8,
                border: "2px solid rgba(237,241,236,.16)", display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontSize: 24, color: DIM }}>{String(r[4]).match(/\d{4}/)![0]}</div>
                <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 30,
                  color: CHALK, marginTop: 8, textAlign: "center", lineHeight: 1.2 }}>
                  {r[1].split(" ").slice(-1)[0]}</div>
              </div>
            </Fade>
          ))}
        </div>
        <Fade delay={150}>
          <div style={{ fontSize: 46, color: theme.colors.gold, marginTop: 50 }}>
            That is not a plan. That is ten plans.
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s9-term">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Fade delay={6}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 72,
            lineHeight: 1.3, color: CHALK, maxWidth: 1560, letterSpacing: "-.02em",
            textAlign: "center" }}>
            Stop appointing people on results.
            <span style={{ color: theme.colors.gold }}> Start appointing them on terms.</span>
          </div>
        </Fade>
        <Note delay={140} width={1400}>
          A sporting director on a contract longer than any manager will get.
        </Note>
      </Centre>
    </Scene>

    <Scene id="s9-poch">
      <Plate src="players/ep004/pochettino.jpg" name="Mauricio Pochettino" focus="50% 24%" dim={0.56} />
      <Lower>
        <Slam lines={["AND LEAVE", "HIM ALONE."]} size={104} hero={1} />
        <Note delay={120}>
          The eighth answer to a question nobody there has finished asking.
        </Note>
      </Lower>
    </Scene>

    <Scene id="s9-judge">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Fade delay={6}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 66,
            lineHeight: 1.34, color: CHALK, maxWidth: 1560, letterSpacing: "-.02em",
            textAlign: "center" }}>
            Judge him on whether the team is being built the way the club decided
            to build it.<span style={{ color: theme.colors.gold }}> Not on where they
            finish in May.</span>
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s9-owners">
      <Plate src="players/ep004/joel-glazer.jpg" name="Joel Glazer" focus="50% 28%" dim={0.62} zoom={1.1} />
      <Lower>
        <Slam lines={["PEOPLE WHO NEED NEXT SEASON", "TO GO WELL CANNOT", "STOP SACKING PEOPLE."]}
          size={76} hero={2} />
      </Lower>
    </Scene>

    {/* ---------------------------------------------------------------- 10. close */}
    <Scene id="s10-short">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <div style={{ display: "flex", gap: 80 }}>
          {["Money", "Managers", "Chances"].map((t, i) => (
            <Fade key={t} delay={10 + i * 40}>
              <div style={{ position: "relative" }}>
                <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 82,
                  color: "rgba(237,241,236,.5)", letterSpacing: "-.03em" }}>{t}</div>
                <div style={{ position: "absolute", left: -10, right: -10, top: "52%", height: 6,
                  background: theme.colors.accent }} />
              </div>
            </Fade>
          ))}
        </div>
        <Note delay={150}>They have not been short of any of them.</Note>
      </Centre>
    </Scene>

    <Scene id="s10-plan">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Slam lines={["WHAT THEY LACK IS A PLAN", "THAT OUTLIVES ITS AUTHOR."]} size={92} hero={1}
          style={{ textAlign: "center" }} />
      </Centre>
    </Scene>

    {/* Three seconds of air sit at the end of s10-plan's wav, so this card
        arrives after the silence rather than needing a gap of its own. */}
    <Scene id="s10-ask">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Fade delay={4}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 90,
            lineHeight: 1.26, color: CHALK, letterSpacing: "-.03em", textAlign: "center" }}>
            What do you think<br />
            <span style={{ color: theme.colors.gold }}>they should do?</span>
          </div>
        </Fade>
      </Centre>
    </Scene>

    <Scene id="s10-next">
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Fade delay={4}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 80,
            lineHeight: 1.26, color: CHALK, letterSpacing: "-.03em", textAlign: "center" }}>
            And what should I<br />make next?
          </div>
        </Fade>
        <Note delay={90}>Drop your ideas in the comments.</Note>
      </Centre>
    </Scene>

    {/* The silent card. Nothing is said over it, by standing rule. */}
    <Sequence from={SPOKEN_FRAMES} durationInFrames={TOTAL - SPOKEN_FRAMES}>
      <AbsoluteFill style={{ background: INK }} />
      <Centre>
        <Fade delay={6}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 4, height: 34, background: theme.colors.primary, borderRadius: 2 }} />
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 34,
              letterSpacing: ".24em", textTransform: "uppercase", color: CHALK }}>Stat for Stat</div>
          </div>
        </Fade>
        <Fade delay={26}>
          <div style={{ fontSize: 34, color: DIM, marginTop: 26 }}>Thanks for watching.</div>
        </Fade>
      </Centre>
    </Sequence>
  </Dark>
);
