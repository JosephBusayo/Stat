# Episode 004 — Why is Manchester United so bad?

**Script, draft 2. Rewritten 2026-12-09 after the owner heard draft 1 and rejected it.**

Narration of record: `video/narration-ep4.json`
Proof: `node video/claims-ep4.mjs video/narration-ep4.json data/documented/manutd.json` — **36 checked, 20 editorial, 0 problems.**

56 lines, 1,263 spoken words, **8m07s** recorded.

---

## What draft 1 got wrong, in the owner's words

> "What the hell was seventh, sixth, fourth? ... It just sounds like you're plotting out
> random numbers." · "It sounds too automated." · "It feels like a machine speaking to
> another machine." · "Describing what Manchester United is and what they've achieved, and
> when you moved into what the problem is, it's hardly noticeable."

Four separate faults, and they had one cause: **the script was written as a list of
assertions rather than as speech.** 67 short declarative fragments in a row, several of
them one word long. Each line was individually true and individually checkable, which is
exactly why the problem was invisible while writing it — the claims checker passes a
sentence that nobody could follow.

What changed in draft 2:

1. **The ordinal rattle is gone.** Eleven league positions read aloud in sequence are
   not a drumbeat, they are noise. Replaced with the shape of the record, aggregated and
   computed from the table rather than written from memory: *second twice, and that is as
   close as they have got; six times out of thirteen in the top four, which means seven
   times they did not.* Those aggregates are now counted inside the claims file.
2. **Sentences have joints.** Subordinate clauses, "and", "but", "which means", "what
   makes it strange is". A text-to-speech voice reading a full sentence sounds like a
   person; the same voice reading four fragments sounds like a machine reading fragments.
   The fragments were the automation, not the voice.
3. **There is a real transition.** `s2-hinge`: *"Everything I have just described
   happened before that May. None of it has happened since."* One sentence that turns the
   kingdom into the problem, where draft 1 just stopped talking about trophies.
4. **Ferguson is never named, but his picture is on screen.** Owner's note: everyone
   knows who it is, so saying it is redundant — but the face has to be there.
   Non-negotiable in the storyboard, since the words deliberately do not carry it.

---

## 1. THE KINGDOM

*How good they were, as records rather than adjectives. Ferguson is never named: his picture carries it, per the owner, 2026-12-09.*

**`s1-open`**  
No club has won the English league more often than Manchester United. Twenty titles in all, and thirteen of them in the Premier League.

**`s1-fergie`**  
Most of that was built by one man, who took the job in nineteen eighty-six and kept it for twenty-six years. Fifteen hundred matches, and he won almost sixty percent of them.

**`s1-trophies`**  
Thirty-eight trophies, including thirteen league titles and two European Cups.

**`s1-treble`**  
In nineteen ninety-nine his team won the league, the F A Cup and the European Cup in the same season, and went forty-five matches without losing a game along the way.

**`s1-goals`**  
The following year they scored ninety-seven league goals, which no United side has managed since.

**`s1-2008`**  
And by two thousand and eight they were champions of Europe again, with the best player in the world in their team, and a goalkeeper who went fourteen league games without letting anybody score.

**`s1-last`**  ·  *1.3s pause after*  
Then he won the league one more time and retired. Eighty-nine points, and a trophy on the way out, in May two thousand and thirteen.

---

## 2. THE HINGE, AND THE FALL

*s2-hinge is the transition the first cut did not have. The fall is now shape, not a list of ordinals.*

**`s2-hinge`**  
Everything I have just described happened before that May. None of it has happened since.

**`s2-since`**  
Thirteen seasons have gone by, and Manchester United have not won the league in any of them.

**`s2-shape`**  
They have come second twice, and that is as close as they have got. Six times out of thirteen they finished in the top four, which means seven times they did not.

**`s2-bad`**  
And the bad seasons were worse than people tend to remember. Eighth one year. Then fifteenth, on forty-two points.

**`s2-whiplash`**  
What makes it strange is what happened next, because the season straight after they finished fifteenth, they came third.

**`s2-now`**  
Then this season arrived, and the longest run without a win anywhere in the division belongs to Manchester United. Eleven games.

**`s2-crowd`**  
In September, the biggest crowd at any match in the league all season, seventy-four thousand people, watched them lose at home to Manchester City.

**`s2-nofloor`**  ·  *2.0s pause after*  
Champions, then fifteenth, then third, and now this. That is not a club in decline. A decline at least goes in one direction.

---

## 3. THE TITLE CARD

*Text jumps onto the screen.*

**`s3-title`**  ·  *1.3s pause after*  
So what is actually wrong with Manchester United?

---

## 4. THE ANSWER EVERYONE GIVES -- AND WHY IT FAILS

*Open on the explanation the viewer already holds, dismantle it with our own numbers, then quote someone.*

**`s4-open`**  
Ask that anywhere and you get the same answer first. They keep changing the manager.

**`s4-churn`**  
And they do. Eight permanent managers in thirteen years, with five caretakers in between, which is thirteen different men in that job since Ferguson left it.

**`s4-but`**  
But I want to show you why that answer does not survive contact with the numbers.

**`s4-fergie`**  
Ferguson won fifty-nine point seven percent of the matches he took charge of.

**`s4-mourinho`**  
The best record of anyone who has followed him belongs to Jose Mourinho, at fifty-eight point three.

**`s4-gap`**  
That is a difference of one and a third percentage points. So for two and a half years, Manchester United had a manager winning at very nearly Ferguson's rate, and it changed nothing whatsoever.

**`s4-cause`**  
He was sacked anyway, which is what happens when a club cannot work out what is wrong with it. The manager is the one thing it knows how to replace.

**`s4-neville`**  
One of the players from that treble team put it bluntly last month. You can keep changing the manager and thinking that is going to be the answer, he said, but eight managers across twelve years have proved that it isn't.

**`s4-worst`**  
And the two worst records of the entire period have both come in the last five seasons. Thirty-eight percent, and thirty-eight percent.

**`s4-pattern`**  ·  *1.3s pause after*  
Different managers, different reputations, completely different methods, and the numbers keep arriving in the same place. Which tells you that whatever is wrong is not standing in the dugout.

---

## 5. THE COMMENT PROMPT

*~45% in.*

**`s5-comments`**  ·  *1.3s pause after*  
If you follow United, or you have just watched all of this from a distance, I would genuinely like to know when you think it started going wrong. Leave it in the comments.

---

## 6. THE SIGNINGS, AND THE MONEY

**`s6-open`**  
The second answer you hear is the players they bought.

**`s6-audit`**  
Back in two thousand and twenty-two, two former Premier League players sat down and went through every significant signing United had made since Ferguson left. Thirty-three of them. Then they sorted them into the ones that had worked and the ones that hadn't.

**`s6-two`**  
They found two that had worked. Zlatan Ibrahimovic, and Bruno Fernandes.

**`s6-graveyard`**  
One of them called the club a graveyard for footballers.

**`s6-caveat`**  
That was four years ago, so it says nothing at all about anyone signed since. But it tells you where the club already was by then.

**`s6-money`**  
Now look at what all of it cost.

**`s6-cies`**  
Across the ten years to twenty twenty-four, no club anywhere in world football had a worse transfer balance than Manchester United. One point three billion euros more spent than recovered.

**`s6-second`**  
Chelsea were second on that list, and Paris Saint-Germain third.

**`s6-gross`**  
And only one club in the world spent more in total than United did, which was Chelsea. So this is not a club that refused to open its wallet.

**`s6-madrid`**  
For some sense of scale, Real Madrid come twenty-fifth on that same list, at three hundred and four million. Roughly a quarter of United's figure, over exactly the same ten years, while winning the Champions League.

**`s6-everyyear`**  
And this was not one catastrophic summer dragging a decade down with it. United lost money on transfers in every single one of those ten years.

**`s6-policy`**  ·  *1.3s pause after*  
One bad year is bad luck. Ten in a row is a way of working.

---

## 7. THE PART THAT NEVER MAKES THE HIGHLIGHTS

*The explanatory section. Not one unverified figure in it.*

**`s7-open`**  
Which brings us to the part that never makes the highlights.

**`s7-two`**  
In the summer of two thousand and thirteen, Manchester United did not lose one irreplaceable person. They lost two.

**`s7-gill`**  
Ferguson retired in the May. And David Gill, who had been chief executive for a decade and had run everything around him, left in the same summer.

**`s7-both`**  
So the club lost the man in the dugout and the man who ran the business, at the same moment, after both had been there for years.

**`s7-search`**  
What followed was thirteen years of searching for another Ferguson, carried out by people who had never had to find one.

**`s7-neville`**  
That same player had a blunt explanation for why none of it worked. If you recruit badly, he said, if your performance department is poor and your recruitment department is poor, and there is no strong leadership running right through the club, then you will fail. Whoever you put in charge.

**`s7-unknowable`**  
And here is the detail that tells you the most. Nobody can tell you precisely what Manchester United have spent trying to fix this.

**`s7-spread`**  
The published totals run from about one and a quarter billion pounds to well over two and a half, depending on which years you count and whether you subtract the players they sold.

**`s7-audit`**  ·  *1.3s pause after*  
A club this size, listed on the New York Stock Exchange, ought to be one of the easiest in football to add up. It is one of the hardest.

---

## 8. THE WAY BACK

*Opinion, and it sounds like opinion.*

**`s8-open`**  
So what would actually fix it?

**`s8-notmanager`**  
Almost nobody who has looked at this closely believes the answer is another manager.

**`s8-structure`**  
The argument is that you build the thing underneath first. The people who find the players, the people who keep them fit, and the people who decide what the club is actually trying to be.

**`s8-into`**  
And then you appoint a manager into a club that already works, instead of asking a manager to be the thing that makes it work.

**`s8-slow`**  ·  *1.3s pause after*  
That is the slow answer, and the slow answer keeps losing to the fast one. Sacking somebody takes an afternoon.

---

## 9. CLOSE

*Ends on the question. Nothing after it.*

**`s9-short`**  
Manchester United have not been short of money, or managers, or chances to start again.

**`s9-plan`**  
What they have been short of is a plan that outlived the person who came up with it.

**`s9-next`**  
So, what would you like me to make next?

---

## One false line draft 1 contained, and how it was caught

Draft 1 said the two worst win rates of the post-Ferguson era were **"the two most
recent"**. They are not: ten Hag and Carrick both come after Rangnick. It survived the
first claims pass because the check I wrote for it asserted something weaker than the
sentence did — it confirmed the two worst names and then checked a list length, which
proves nothing about recency.

So the lesson is not "check your lines", which was already the rule. It is that **a check
has to assert the same thing the sentence does**, or it launders the error instead of
catching it. The line now reads *"both come in the last five seasons"*, and the check
tests the start year of each.

## Still true from draft 1, and still load-bearing

- **`s6-caveat` cannot be cut for time.** The signings audit is from 2022 and says
  nothing about anyone bought since. Without that line the segment is false about the
  current squad. The check now also verifies that "four years ago" is arithmetically
  right against the current year, so it fails by itself if this ships late.
- **The live league table is deliberately absent.** It regenerates weekly and there is no
  figure in the source to read. The section uses pinned superlatives instead: the
  division's longest winless run, and the biggest crowd of the season. If a table
  position is wanted on screen, re-read it on the recording day and date it.

## Deliberately left out

- Ownership as its own section — folded into section 7, because the honest version of the
  charge is about structure, and a separate section says the same thing twice.
- "The ownership haven't got a clue" — his opinion, and the section is stronger making
  the argument than borrowing an insult.
- The analytics department, the academy block, the 250 job cuts: widely reported, none
  verified.
- The 29-match away unbeaten run of 2020–21 — a real club record, but set under
  Solskjær. Inside a golden-age montage it would be false by implication.

## Next

1. Owner judges the read on `preview/narration-ep4.mp3`.
2. Voice: `preview/voice-ab-lily-then-alice.mp3` is the same six lines in `bf_lily`
   and then `bf_alice`, for a decision on the voice separately from the writing.
3. Then scenes, cue timings, render. Not before.
