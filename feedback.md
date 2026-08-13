# Feedback

Say it in chat while you're looking at the viewer — "the HN metadata is too quiet", "stop
making pages taller", "that button should never be a pill". It gets appended here, tagged
with the site it came from. Nothing to fill in by hand.

When you're ready, ask for a skill update. An agent reads everything below, generalizes it
into rules, and proposes a `SKILL.md` diff for you to approve. Nothing lands in the skill
without that step.

Entries come in two kinds:

- **Feedback** — a reaction to one specific design. Cheap to write, not yet actionable.
- **Candidate rule** — the generalized version. This is what can actually land in `SKILL.md`.

The four demo sites double as the regression test. After a rule change, `npm run eval`
re-renders all four so you can see whether the change helped or broke something else.

---

## Open

### 13 Aug 2026 — IMDb gold: the volume rule overreached, corrected

**Feedback:** we can't change the IMDb gold.

Correct, and this is the second time the same class of mistake has been caught by the same
person — the first was the Hacker News orange. The gold star is IMDb's brand mark: the same
yellow as the wordmark, the thing the product is recognised by, and the reason a number on
that page reads as a rating at all. *Restored on all 250 rows. The interactive Rate star stays
neutral, because that one is a control rather than the datum.*

**The rule was wrong, not just its application.** I wrote "a signature colour attaches to the
product's own primary datum… and it survives at one instance," which reads as rationing. That
is exactly backwards for a brand mark: repetition is how a signature mark works, and a rule
that ends in "so we removed the thing the product is recognised by" has gone wrong further up.
*Rewritten: the signature datum colour stays wherever the datum appears, and is rationed only
where the same hue has spread onto things that are not the datum — a decorative bar, a
promotional flash, a chart series borrowing the brand's colour.*

**The volume rule now names its own limit.** It governs merchandising fills and state colours,
which lose meaning when everything carries them. It does not reach brand marks. The alignment
observation from the last pass — that a mark repeated at one x reads as a rule rather than as
dots — is still true and still worth keeping, but it is an argument about accents and I let it
be applied to the one element carrying the identity.

Worth recording as a pattern: three of the sharpest corrections in this project have been the
same shape. The skill produces a locally defensible argument, follows it to a conclusion that
damages the product's identity, and the argument is only visibly wrong at the end. HN's orange,
the logos-as-chrome line, and now this. A rule that can conclude "delete the brand" needs its
exception written into the rule rather than left to judgment.

### 13 Aug 2026 — IMDb Top 250, and two more bugs in my own tooling

The set is complete at ten with all sites verified. This last report found two tools I wrote
today reporting confidently wrong answers.

**`density.js` was broken on any page that sets `scroll-behavior: smooth`.** It calls
`window.scrollTo` and reads `getBoundingClientRect()` synchronously, so on IMDb every one of
the seven "screens" measured y=0. It reported identical counts per screen and seven distinct
links for a page carrying 250 title links — which also silently disabled its dropped-control
check, since the whole page looked like a single viewport. *Fixed by forcing
`scroll-behavior: auto` before measuring.* Verified afterwards: 10% more links per screen and
a 14% shorter page.

**`tints.js` exempted `svg` wholesale**, and IPC draws every icon as inline SVG, so the tool
reported zero saturated colour with 250 gold stars on screen. Icons are chrome and belong on
the ink ladder, so the exemption now covers only SVG inside a real media container, and
illustration roots are named with `--exclude`. It now correctly surfaces IMDb's gold, IMDbPro
cyan, and the ads-privacy blue — all intentional, all accounted for.

**The volume rule got its sharpest correction yet, one hour after Amazon's.** Amazon
established that coverage beats raw count. IMDb showed that *alignment* beats both: 250 stars
occupy 0.14% of the column and pass any coverage test, but because every one sits at the same
x they stack into a dotted gold rule running the length of the page, visible as a vertical
stripe in the before capture. Aligned repetition reads as a line long before scattered
repetition reads as saturation. *Now in the skill.*

**And the rule's protected case does not exist on this page.** It preserves a signature colour
on "the aggregate figure the page exists to report" — but a ranked list reports a ranking, and
no single row is it. The agent's only literal option put the page's one identity moment on a
sidebar factoid. *The skill now says a repeated primary datum has no aggregate, and names the
honest options rather than pretending the rule resolves it.*

**A third grouping option I had not considered.** The skill frames repeated records as space
versus a hairline. IMDb already shipped the better answer: an alternating row fill costs no
vertical space and draws no line, where space would have added ~6,000px and hairlines would
have meant 250 rules. The page ends with zero rules in the list. *Added as a first-class
option — with the caveat the agent also found, that a tint under the rows shaves contrast off
every rung above it, which the opacity table never mentioned.*

**Also fixed:** a neutralised state has to be re-encoded rather than merely checked, since the
surviving shape may be too weak — a selected tab distinguished only by a hairline has kept a
distinction and lost the affordance. And `websites.md` gained the mirror of the specificity
trap: a `:hover` rule needs at least the weight of the resting rule it modifies, or it never
fires, and no screenshot shows it.

**Still open:** the all-caps rule wants a tool. This agent needed a blanket
`* { text-transform: none }`, which the skill elsewhere warns produces a broken-looking page,
and it was safe only because every uppercased string was checked by hand first. A script
listing each element whose computed transform is uppercase alongside its raw markup string
would be to that rule what `lines.js` is to borders.

### 13 Aug 2026 — AWS, after a review round on the card grid

The first pass produced 237 identical grey boxes, which is the escalation trigger rather than
a fix for it. Sent back with four specific points; all four addressed.

**The best finding is that the pass created the problem it was then judged on.** The `#f5f5f5`
rectangles were not a card background — Rigel paints each item's fill on the card's `::before`
from a per-item themed gradient. Flattening those saturated gradients was correct, and it is
exactly what converted 237 *coloured* tiles into 237 *identical grey* ones. The uniformity was
manufactured by the neutralising pass, not inherited from the page. *The skill now says to
re-check whether a container still earns its place after its per-item colour is flattened,
since a fill that was carrying variety is left carrying nothing.* Also worth noting the
mechanical trap: `background: transparent` on the card did nothing, because the fill was on
the pseudo-element — now in `websites.md`.

**A precise formulation of the proximity rule, measured rather than estimated.** With the
action row pinned to the bottom of each item, a one-line description leaves ~49px between the
sentence and its controls. A 40px gutter therefore *loses* to the internal gap and the
controls read as belonging to the item below. The agent measured both layouts, found the
slack is identical either way, and raised the gutter to 64px — costing about four links per
seven screens, which is the honest price of correct grouping. *The skill now says the gap
between records must beat the largest gap inside one, and to measure it.*

**Density improved rather than degraded**, which is the first time removing a container has
gone that way in this set: items per screen 8.1 → 10.3, row pitch 332 → 261px, page 7%
shorter, all 59 distinct links intact.

**Two ceilings named honestly.** A floating assistant panel over a full-bleed grid cannot
cover nothing without being removed; narrowing it from 478px to 300px cleared the first two
columns entirely and cut the clipped strip from 378px to 200px, but the residue needs a source
change. And an 800×800 `<canvas>` globe was the loudest object on the page and unreachable by
any token or fill rule — `filter` is the only lever, and it was safe here only because nothing
on the globe is encoded by hue. *That check is now in `websites.md`.*

**Mobile confirmed the "own pass, not a check" rule again.** The desktop treatment applied at
500px hit a two-column layout and went ragged; the breakpoint is 479px, and below it the
uniform rows were costing 75px of air per item.

### 13 Aug 2026 — Discord, IMDb, Amazon: the set is complete at ten

All ten demos now have a theme and a verified before/after pair. The three final reports
between them corrected two numbers I had stated too loosely, found a harness bug that was
silently measuring error pages, and caught a contradiction I had introduced two days earlier.

**A claim I checked and rejected.** Discord's agent argued the border exemption contradicts
the dark section's own contrast reasoning, citing 2.88:1 against 1.10:1. The real figures are
1.252 and 1.254 — a ratio of 0.998, so borders really do invert almost exactly and the rule
stands as written. Worth recording because two of its other criticisms were of gaps I had
closed three minutes after it launched, and its independently derived interaction fills (8%
hover, 14% pressed) landed within a point of the numbers already in the skill. Convergence
from an agent that could not see them is the best evidence those numbers are right.

**The readable floor needed a canvas bound.** IMDb's agent found that 46% reaches 4.66:1 on
`#0A0A0A` but only 4.53:1 on `#1F1F1F` and fails at `#262626`. Verified and fixed: above about
`#1A1A1A` the value is 50%. It also split a distinction I had collapsed — 5% is right for a
resting *wash* but a button that must read as filled at rest needs about 9%, since 5% white on
near-black moves the surface twelve values out of 255.

**A token hazard that survives the rule I already had.** The skill says find everything reading
a token after retargeting it. IMDb's agent did, and was still burned: one accent drove both a
button fill and a hairline border, so neutralizing it to ink calmed every fill and turned a
soft gold hairline into a hard black box — louder after the pass than before. Checking what
each consumer uses the token *for* is now part of that step.

**The audit scripts were getting a 403 from IMDb's firewall** because `lines.js`, `tints.js`
and `bands.js` never sent the real Chrome user agent or disabled the automation hint the way
`run-eval.js` does, so they were measuring an error page while the screenshots succeeded. All
three now share run-eval's browser identity — fixed mid-run, since Amazon sits behind the same
protection.

**Amazon found that my volume rule contradicts the paragraph above it.** The merchandising
paragraph already says a promotional flash encodes no state and is neutralized unconditionally.
The volume rule then used a discount flash as its example of a colour that *does* encode state
and only fails past a count — which implies that below that count the flash is a legitimate
accent, exactly what the previous paragraph denies. The example was a merchandising case in a
semantic costume. *Fixed: the rule now uses genuine state examples, measures coverage within a
scan region rather than raw instances, and says explicitly that a promotional flash never
reaches the test.* The agent's coverage point is the better formulation — ten red chips
concentrated in one card still say "this is the deals card," while ten scattered across a
hundred tiles say nothing, and a count threshold cannot tell those apart.

**Two more from Amazon, both fixed:** a required disclosure must not be quieted below the
prominence it shipped with, since sponsored labels and legal notices are set at a contrast the
publisher may be obliged to hold; and the left-align rule now exempts a symmetric full-width
band, because flushing one member of a centred closing lockup to the left edge of a 1440px
viewport strands it.

**The most honest finding in the whole run** is Amazon's observation that a neutralizing pass
reaches far less than a clean tint report implies. Its chrome scans at zero tinted and zero
saturated colours, and the page still reads as colourful, because the merchandising colour has
migrated into the product photography — studio backdrops baked into JPEGs that "expressive
media keeps its colour" protects wholesale. That is the correct outcome and the demo shows the
real ceiling of CSS-override mode better than any of the others.

**Also validated:** two agents independently promoted the site's own secondary typeface rather
than importing Inter — IMDb kept Roboto, Amazon promoted Ember from four loaded weights the
visible CSS never revealed. That rule came from the NYT report yesterday and has now paid off
twice. Amazon's agent notes that querying `document.fonts` during recon is the one-line check
that surfaces it, which is now in `websites.md`.

### 13 Aug 2026 — The Verge and ESPN (both dropped, both reports kept)

Two stood-down agents, and between them they found three bugs in tools I had written or
changed this week, plus the best answer yet to a question the skill keeps failing.

**`lines.js` was blind to anything that becomes sticky on scroll — a bug I introduced.** To
stop pinned elements being recounted once per band I skipped them whenever `scrollY > 0`.
ESPN's score ticker only becomes sticky *after* you scroll, so it was skipped in every band
but the first, and the tool cheerfully reported `vertical (0) none` on the most rule-dense
region of the page. *Fixed properly: every element now gets a stable identity and is reported
once regardless of position, which also fixes the separate problem of an infinite feed
recording one footer rule at seven different offsets and inflating the count roughly threefold.*
It also false-positived on `rgba(21,22,23,0)` shadows, because the guard only rejected colours
whose string *ended* in `, 0)` and a shadow's colour is followed by its offsets.

**`probe.js` was unusable and both agents abandoned it.** It required an exact `textContent`
match on an element with no children; real sites nest the label two or three levels below the
element carrying the style, and template markup is full of whitespace that defeats an exact
compare. *Rewritten: collapses whitespace, matches substrings, reports the innermost matching
elements with their ancestor chain, and scrolls first so lazily hydrated regions exist.*

**`scripts/density.js` added**, which both agents asked for by name and one had already
hand-rolled. It counts distinct links and headings per screen before and after in a single
run. Its first use immediately quantified a trade I made yesterday by eye: the Hacker News
spacing change costs 41% of links per screen for a 62% taller page, with all 196 links still
present. That is exactly the number the skill asks for and could not previously produce.

**The metadata rung is now a four-site finding and has been rewritten.** Wikipedia, Steam,
ESPN and The Verge all lifted the 40–50% band because real reading was sitting in it — times,
networks, prices, timestamps. 50% black on white is 3.95:1. The skill hedged with "validate
contrast" while prescribing a number that fails; it now says the rung is for glyphs and
optional text, names ~56% for dense surfaces, and admits the range was written for editorial.

**The best single contribution is a fourth colour category: a mark acting as a data label.**
Both existing passages — brand marks and partner logos — are written about *social proof*, and
the skill framed the test as ownership. ESPN's team crests are neither identity nor evidence:
a crest in the leftmost cell of a score row is the row header, identifying the subject of the
record. The agent also found the limit of my "shape carries the recognition" claim, which is
true of a 120px logo band and false at 16px, where `grayscale(1)` collapses the Reds' red C and
the White Sox's black C into the same object. *Both now in the skill, along with the resulting
discipline: colour survives where a mark identifies a competitor in a record, and goes where a
mark is a category label — which is why ESPN's thirty league marks down the left rail were
correctly neutralised while two hundred team crests were not.*

**Other fixes:** "three or four text styles" now says which surfaces it means, since one score
row needs four rungs before any heading exists; "keep rules countable" is now per screen rather
than per document; the accent-near-mark rule now handles a mark that ships in black, where
there is no identity moment to steal; the same reasoning is extended to scale, since a
nameplate and a hero headline both shouting is the same failure; `text-transform` now has its
third case, where the CSS is *fixing* a lowercase markup slug and removing it produces the
all-lowercase chrome the rule forbids elsewhere; verification gained "measure interaction
states, do not photograph them" and a requirement that mobile get its own pass rather than a
check.

**And a gap in the skill's posture, not its rules.** The Verge agent observed that every
instruction points toward restraint whether or not restraint is the improvement, so a
publication whose loudness is the product gets improved structurally and damaged in voice, with
no rule ever asking you to weigh the two. Its own verdict was exactly that — the page got 15%
shorter carrying the same stories, and lost its serif register distinction between a reporter
writing and the desk aggregating. *The skill now asks for that call to be made and stated
rather than defaulting.*

**Still open:** `crop.js` does not scroll before capturing, so below-fold crops come back blank
or time out; `run-eval.js` requires a `theme.css` to exist before it will snap, so there is no
way to get a full-page *before* shot prior to writing any CSS; and `tints.js` at its default
threshold reports "neutral" on a site whose entire ramp is baked 2–3 points off grey, which is
a true answer to a different question than the one being asked.

### 13 Aug 2026 — The New York Times (also dropped; also worth more than the site)

**The premise was wrong, which is the finding.** I briefed this agent expecting the serif rule
and the brand-mark rule to collide on the Times masthead. They don't: the wordmark is an
inline SVG path filled `#000`, so no `font-family` can reach it and there is no hue to
preserve. Both rules are no-ops on the one element that looked like it would force the
decision. Verified empirically — a full family sweep left the wordmark untouched.

**The real collision is an asymmetry in my own typography rules, and it is a genuine bug.**
Rule 1 protects "an existing well-made *sans-serif* product typeface" and demands an argument
before replacing it. That protection is restricted to sans faces for no reason: the grounds
for preserving a product typeface — brand voice, and that it already works — have nothing to
do with serifs. As written, a site with a beautiful grotesque keeps its typeface by rule and a
site with a beautiful Cheltenham loses its typeface by rule. *Fixed: rule 1 is now about
quality and identity, not about serifs.*

**A corollary I had never stated:** rule 1 can be satisfied by a family the page already owns
but uses secondarily. The Times ships a well-made grotesque across every label and control, so
promoting that obeys the instruction while losing one less identity than importing Inter. The
agent's phrasing is better than mine — that is "the difference between a grayscale copy and a
redesign." *Now in the skill.*

**Width class belongs next to weight availability.** Swapping a serif for a grotesque at
unchanged pixel sizes is not neutral: the lead headline went three lines to four, and Opinion
headlines set in condensed Cheltenham went four to six in a 215px rail. The skill told the
agent to check the destination family's weights and said nothing about either family's width.
*Fixed, with the remedy: recover width through tracking and leading before resizing.*

**The most reusable finding is how semantic colour actually dies.** The agent deliberately
preserved the breaking-news token and still turned LIVE and BREAKING from red to 64% black,
because a rule about kicker size and tracking also set `color`, and a breaking flag and an
ordinary kicker are structurally identical markup distinguished only by which token they read.
The checklist said "colour removed from status" without naming the mechanism. *Fixed — and
this is the failure I would now expect to recur most often across the set.*

**A tiebreaker for countable rules versus density, which I had left as an honest hedge.** The
agent found the deciding axis: space can replace a *horizontal* rule, because it separates
records read in sequence and the cost is only scroll; space cannot replace a *vertical* one,
because that separates columns read simultaneously and there is no gutter budget. *Now in the
skill.*

**Two more, both fixed:** if the product's neutrals already have zero channel spread and
enough rungs, leave them as hex — re-expressing a working ramp in alpha is risk at zero visual
delta, and can break inverted contexts where the same token paints over dark media. And a flat
fill behind an image is often the loading placeholder rather than ornament; removing it turned
unloaded images into white holes with orphaned photo credits.

**Harness bug I introduced yesterday.** Adding full-page capture broke before/after
comparability for lazy media: the before pair is taken at scroll zero, the after pair after a
full-page expansion has pulled the rest of the page into view, so images blank in one and
present in the other read as stylesheet damage. *Fixed: `snap` now scrolls the whole document
and waits on image load before either capture.* Also aligned the Inter weights across the
three tools, which were loading different sets.

**`scripts/bands.js` added**, because two separate agents hand-rolled the same slicer. A
15,000px PNG is not reviewable, and cropping it afterwards is worse — image tools crop from
the centre and one agent lost time to a mid-page slice labelled as the top.

**Still open:** `recon.js` ranks class frequency, which on a hashed-class site returns eighty
names that die next deploy while never surfacing the `data-*` vocabulary where every durable
selector actually lives. A `data-*` census would have found it in the first minute instead of
the fifteenth.

### 13 Aug 2026 — Steam (dropped from the set, but the report was the best of the run)

Steam was replaced before it finished. Asked for text-only findings on the way out, its agent
returned the most substantive critique of the dark-canvas rules so far — worth keeping even
though the site is gone.

**It independently verified the corrected dark ladder and confirmed the arithmetic**: 64%
white on `#0A0A0A` is 8.21:1 against 6.70:1 for black on white, and the prescribed 56% lands
at 6.46:1. The translation is faithful. It also confirmed the effect in practice — dropping
Steam's 82% body ink to 74% was visibly calming.

**But it found four things the section still got wrong, all now fixed.** The 36% tertiary is
a faithful translation of a rung that was never accessible on white either (3.06:1), and
Steam puts release dates and struck-through prices there at 11px; the skill now names ~46%
as the floor where real content sits. Interaction fills were missing entirely and do not
invert one for one — a light wash on a dark surround is a smaller step, needing roughly 1.5×
the light values, and nothing in a contrast check catches a hover that simply does not
appear. Alpha-black fills stop being *available* on near-black, so a recessed well has to go
lighter than the canvas, which is counter-intuitive. And the correction order matters: ink
first, surfaces second, because neutralizing the canvas first makes every remaining cast in
the ink more obvious.

**The focus-ring rule was written as a value and should have been a floor.** Steam ships a
3px ring, so a dutiful "2px" was a downgrade.

**The most important finding is a bug in `tints.js` that made it lie on exactly the pages it
was written for.** Spread was measured on the declared colour. On a dark canvas you cannot
build a tint from low-alpha black, so every tinted neutral in a dark design system arrives as
a saturated colour at low alpha: Steam's zebra stripe is `rgba(179,218,255,0.08)`, declared
spread 76 — which both the prose threshold and the tool classified as "a real colour doing a
real job" — composited to `rgb(23,27,30)`, spread 7, a blue wash across fifty rows. The tool
reported clean chrome while the carousels were still washed navy. *Fixed: it now composites
against the nearest opaque ancestor before measuring, and samples gradient stops, which were
previously invisible to it. A guard was needed so a genuinely neutral overlay is not blamed
for the tint of the surface behind it — that surface is reported on its own.*

Re-running the corrected tool across the settled sites found a real leftover on Wikipedia
that the original version had missed: five Codex radio icons carrying the same `#72777d`
blue-grey as the footer buttons I fixed yesterday. Wikipedia, IKEA, Yahoo Finance, Craigslist
and Hacker News now all scan clean; GitHub has three paints on one dark-mode element.

**The standout new rule is about volume.** Steam's discount flag is simultaneously a
promotional flash, a semantic state, and — at 149 instances — the page's dominant colour. The
agent had to invent the test it needed: when a semantic colour repeats past the point where it
can function as an accent, the shape and the label carry the state and the hue goes. That is
now in the skill.

Two smaller ones, both now included: desaturating decoration that varies per item manufactures
a false scale (five different greys read as an encoding that isn't there — flatten instead),
and a tinted gradient over media is usually also a scrim, so dropping its hue without keeping
the scrim strands the text on the image.

**Still open from this report:** `probe.js` matches only leaf elements by exact text and fails
on any markup with template whitespace; `run-eval.js` could emit viewport-height bands for
long pages, which two agents have now hand-rolled; and lazily loaded imagery below the fold is
missing from *both* before and after shots, which looks exactly like a stylesheet deleting
artwork and costs a round to rule out.

### 13 Aug 2026 — All ten sites verified; the DOM-mockup question is closed

Stripe and Yahoo Finance both timed out before reporting, but the early-checkpoint
instruction did its job: each left a complete stylesheet and a full set of captures, and I
verified both rather than relaunching. Stripe's hero is a genuine improvement — the gradient
wave is gone and the supporting sentence moved out of the headline's size into a real
hierarchy. Yahoo Finance keeps red and green across the ticker strip, chart, and trending
list while the chrome went neutral.

**`tints.js` hung for 35 minutes on Yahoo Finance — a bug I introduced.** The scroll loop was
bounded by the live `scrollHeight`, which an infinite feed extends every time you reach the
bottom, so it never terminated. *Fixed in both scanners by measuring the page once and taking
a fixed number of steps. The same scan now runs in 11 seconds.*

**The scanner immediately earned its place.** It found a blue-grey at spread 14 that Yahoo
Finance carries as literal hex on video and branding labels, which no token override reached
and which the timed-out agent never got to. Two rules later the chrome scans clean. It also
correctly *declined* to flag the pink `#fadfe3` on losing-price chips, which is semantic
colour the theme deliberately preserves.

**The Linear media question is now answered, with numbers from two sites.** Linear left ~519
tinted paints and Stripe 106, and on inspection every one was inside a product mockup
rebuilt in live DOM rather than shipped as an image. Excluding Stripe's mockup roots drops
its chrome to two elements — a book cover and a third-party chat iframe it does not control —
which means the neutralising pass was complete and the number was measuring the wrong thing.

*Resolved: a product mockup rebuilt in DOM is still a screenshot, and both its hues and its
neutrals belong to the depicted product. Repainting its greys is editing a screenshot. Since
there is no element boundary, construct one by redeclaring the original tokens at the mockup
root. `tints.js` gained `--exclude` so the boundary can be stated and the reported number
means something.*

Final scan across the six new sites: IKEA and Yahoo Finance zero, Mastodon one, GOV.UK five
(its deliberate brand tint, on a page with a zero-declaration stylesheet), Stripe two once
mockups are excluded, Linear's remainder all inside mockups.

### 13 Aug 2026 — Stripe, Mastodon, and the second IKEA report

Three reports at once, and the striking thing is how much they agree. Findings hit by two or
more agents independently are the ones I trusted without re-deriving.

**Confirmed by three or more, all now fixed:** the brand-mark versus partner-logo
contradiction (all four sites carry both cases, and my own task brief made it worse by
compressing the rule into "a logo is not chrome"); `snap` capturing only the fold; `lines.js`
missing vertical rules; the unscoped emoji rule, which read literally would delete emoji from
people's display names.

**`lines.js` was lying, in three separate ways.** It never scrolled, so lazily hydrated
chapters and virtualized rows were invisible — Mastodon reported "none" over a range where a
bordered card was painting, and Stripe's document grows 700px after one scroll pass, which
shifted every reported offset below that point. It also could not see Stripe's `<canvas>`
dividers, a sixth line-drawing mechanism after border, shadow, pseudo-bar, and 1px element.
*Fixed: it now scans band by band down the page in document coordinates, counts pinned
elements once from the top, flags wide short canvases for pixel inspection, skips sr-only
subtrees, and distinguishes a symmetric outset ring from a line. On Mastodon it went from
reporting nothing below 3,000px to finding 30 real rules across 26,000px.*

**Before and after were captured at different page ages** — roughly 2.9s versus 4.7s — so
anything mounting in that window appeared only in the after shot and read as something the
stylesheet did. *Fixed: both captures now settle to the same point.*

**The commerce section gained the cases both IKEA agents independently identified:** buying-
path interruptions rather than page-level chaptering, PDPs with no variant control, vertical
media dominance and the merchandising tail, baseline-aligned prices, and above all the
unavailable purchase action — IKEA shipped "you cannot buy this" at 2.3:1, making the reason
the least readable text on the page.

**Other fixes:** after retargeting a token, find everything else that reads it (Mastodon's
boosted state died as an alias of `--color-text-brand`; IKEA's "Best seller" badge borrowed
the error colour byte-for-byte); preserve the shape or glyph that accompanies a semantic
colour, not just the hue; selected and active added to the semantic list; space reserved for
removed decoration must be closed deliberately; decoration that is a control's only output
gets desaturated rather than deleted; a chart in a screenshot is content while a chart you
design is chrome; replacing a two-weight brand family is a legitimate third option the
weight rule never named; one filled primary *per chapter* is the pattern on a long marketing
page; a filled accent next to the product's own mark should go neutral so the mark wins; the
"every section boxed into a card" trigger renamed to what actually fails, since a bento of
mixed weights holding real product media is a composition rather than a card grid.

**Two positive findings worth keeping.** Stripe's two-tone inline heading — first sentence at
full ink, continuation at ~60% on the same size and baseline — survives neutralisation and
gives a marketing page hierarchy without a second weight; it is now in Page Composition. And
a neutralising pass can *create* meaning: Stripe's systems diagram ended up encoding
first-party versus third-party in ink where everything had been indigo before. Verification
now says to notice that and stop rather than push further.

**Still open:** `probe.js` only matches elements whose entire text equals the query and which
have no element children, which misses most of a site that nests spans inside buttons. A
class-name lister filtered by regex was independently written by two agents and is the
obvious next harness script.

### 13 Aug 2026 — Harness rebuilt after the concurrency incident

The stood-down Linear duplicate, asked for text-only findings, produced the most useful
harness critique of the project. Three fixes landed:

**`run-eval.js snap` captured the viewport, not the page.** Linear's homepage is 10,898px
tall, so `desktop-after.png` showed the first 900px — the gallery was comparing 8% of the
page, and step 4 of the workflow ("look at the rendered PNGs") could pass while nine of ten
chapters had never been seen by anyone. Flagged independently by IKEA in the same batch.
*Fixed: snap now writes a `-full` pair alongside the fold pair, using `scale: 'css'` so a
tall page does not land at twice device scale, and prints what percentage the fold shows.*

**`lines.js` only found horizontal rules.** On multi-column pages the vertical dividers
outnumber them. *Fixed: it now reports both axes separately.*

**There was no way to prove a neutralizing pass was complete.** *Fixed by writing
`scripts/tints.js`, the direct analogue of `lines.js`: it walks every painted element and
flags colours whose channel spread marks them as tinted neutrals rather than real colour,
skipping product media. It catches the two things a CSS read cannot — literal hex buried in
component CSS, and token aliases you never overrode. On its first run it found GOV.UK's
`#f4f8fb` at spread 7, which is exactly the judgment call the control agent had flagged.*

Skill fixes from the same report: the opacity ladder is three bands but products ship four or
more rungs, so keep the product's rung count rather than collapsing two onto one value; glows
are the dark-canvas equivalent of the shadows the skill permits, and the escalation trigger
against them targets decoration rather than elevation; focus rings need two pixels on dark
because a hairline has no light field to register against; the tinted-grey threshold is now
numeric (correct at eight points of spread, leave below five); "alternate very light section
fills" has a stated dark form; and the emoji ban is scoped to the interface's own icon
family, since reaching into a product screenshot or someone's display name to delete an emoji
is the same mistake as repainting a photograph.

**Still open:** nothing in the harness prevents two agents writing the same
`demos/<id>/theme.css` and re-running `snap` for the same id, which is how the CSS and PNGs
drifted apart during the incident. A lock file or an agent-scoped filename would make the
collision visible instead of silent.

### 13 Aug 2026 — Linear (first test of the dark-canvas rules)

Linear was the strongest starting point in the set, so the diff is 15 rule blocks and the
agent correctly declined to invent a structural problem. The real defect was that every
neutral is an opaque blue-grey (`#8a8f98` carries 14 points of channel spread) rather than
alpha white. *Same concurrency problem as IKEA: a woken agent from last night co-wrote this
file, so it is a merge.*

**The ladder does not invert at the same percentages, and this was a genuine bug in the
skill.** I verified the arithmetic independently: 64% white on `#0A0A0A` reaches 8.21:1
where 64% black on white reaches 6.71:1 — 1.22× more contrast for the same number. So the
instruction to use "alpha-white equivalents of the same ladder" made every supporting rung
on a dark page *louder*, which is the reverse of what the ladder is for. Matching values are
57% and 36% against the light 64% and 44%. Borders are the exception and invert almost
exactly (1.00× at 10%), so the asymmetry is specific to ink. *Fixed with explicit dark
numbers and the reasoning.*

**"No tinted dark grays" needed a threshold.** Linear's canvas is `#08090a` — two points of
spread, invisible — while its ink is `#8a8f98` at fourteen, which reads cool. A literal
reading condemned both. *Fixed: judge by channel spread, not by hex.*

**Two logo rules pointed in opposite directions, and this is the second agent to hit it.**
Color says keep logos as shipped; Page Composition says keep customer and partner logos
monochrome. Linear's page carries its own mark plus ten customer marks; IKEA's carries its
wordmark plus thirteen payment marks. *Fixed in both sections: the product's own mark keeps
its colour, third-party marks are evidence rather than identity and go monochrome.*

**"Do not mix alpha-black and alpha-white on one surface" read as banning an inverted card.**
The right answer for the testimonials was a light card on the dark page — which also avoided
repainting two customer logos that Linear draws in `var(--color-bg-primary)`. *Fixed: the
prohibition is within a surface, not across a page.*

**The `opacity` rule was scoped too narrowly.** It warned only about parent containers fading
descendants. The failure here was `opacity: 0.4` on a *leaf* already sitting on a quiet rung,
multiplying down to 1.9:1. *Fixed to cover both cases.*

**Still open — media containment when the media is live DOM.** "Contain that colour inside
the media" assumes media is an image with a natural boundary. Linear's hero and five chapter
illustrations are live rebuilds of the app reading the *same* custom properties as the
marketing chrome, so the boundary has to be constructed by re-declaring original tokens
inside the media containers. Roughly 840 tinted-neutral paints remain inside those mockups.
The skill should say whether media *neutrals* may follow the page ladder, or whether only its
hues are protected. I have not resolved this one.

**Verification finding worth acting on:** the one accent leak on the page — a periwinkle
`#828fff` changelog link — appears in no screenshot and took two clicks inside a nav menu to
find. "Exercise the primary interaction" undersells this; menus and overlays hide exactly the
leftovers a screenshot pass cannot catch. Also `lines.js` only enumerates *horizontal* rules,
and this page divides a three-column band with vertical ones.

### 13 Aug 2026 — IKEA (first test of the commerce rules)

Verified rendering: buying path contiguous, green "Available" and crimson "Not sold here"
markers keep both their colour and their distinct shapes, IKEA wordmark untouched, disabled
add-to-cart still reads as disabled, control inventory 118→119 desktop and 86→86 mobile.

*Process note: two agents wrote this file concurrently after one of last night's agents woke
from sleep. The file is a merge. It renders correctly and has been backed up, but it was not
authored as one coherent piece — worth re-reading before treating its structure as exemplary.*

**The commerce rules were satisfied on the axis they describe and silent on the one that
mattered.** IKEA already ships a large gallery left and a purchasing column right, so the
horizontal composition rule had nothing to do. The actual defect was vertical: a planner
promo sat *between* the product note and the delivery check, splitting the buying path. The
skill says not to spread the buying path "across separate chapters", which reads as
page-level sections and does not obviously cover a tile wedged between the price and
availability. **Candidate rule:** state it as interleaving — nothing that is not name, price,
options, availability, or the purchase action may sit between them.

**The rules assume the purchase action exists and is available.** Add-to-cart is disabled for
this postcode, and the only live full-width control is "Explore products similar to KALLAX".
Two rules then point in opposite directions: preserve the existing primary action says keep
the filled button that shipped, while a control's weight should track how often it is used
says a browse-away link must not be the heaviest thing in a buying column. The agent kept it
filled and said it was not confident. **Candidate rule:** when the purchase action is
unavailable, it keeps its slot and its prominence-by-position and states why it is disabled;
a fallback action does not inherit primary weight.

**Merchandising colour is a missing third category.** The skill names brand marks (keep) and
semantic state (keep). IKEA has a large middle the skill does not cover: a saturated yellow
IKEA Family disc, campaign greens, promo reds. These are brand-adjacent and carry no state.
A loyalty-programme badge is genuinely ambiguous under "do not desaturate a brand mark" — it
is a brand device but not a logo. **Candidate rule:** name three categories, not two, and say
merchandising colour is neutralised unless it encodes state.

**Two rules contradict on payment marks.** Page Composition says keep partner logos
monochrome; Guardrails says do not desaturate a brand mark. Visa, Mastercard, and Amex are
both at once. The agent greyscaled them because shape carries the recognition. The skill does
not say which rule wins, and should.

**What worked:** the new rule that a line is not necessarily a border paid for itself
immediately. IKEA draws every outlined button with `box-shadow: inset 0 0 0 1px`, so a
`border: 0` pass would have left all of them ringed, and `lines.js` surfaced 23 hairlines
below the fold that no first-fold screenshot would have shown.

**Harness gaps to fix (not skill issues):**
- `run-eval.js snap` captures only the first fold — no `fullPage` — which directly conflicts
  with the skill's instruction to scroll through every chapter. Agents had to fall back to
  `crop.js` and `lines.js` to see anything below the fold.
- The page is non-deterministic: delivery status flipped between "Available" and "Currently
  unavailable" across runs minutes apart, and some grids render as skeletons. Confirming a
  given state took several captures.
- `element.screenshot()` clips away a focus ring, so focus states look absent unless captured
  with a padded clip. Worth noting wherever focus verification is described.

### 13 Aug 2026 — GOV.UK (the control), first run of the updated skill

The control returned a documented no-op: `demos/govuk/theme.css` has zero declarations and
about 19KB of comments recording each candidate change and why it was rejected. Verified —
desktop before and after are byte-identical, mobile differs by 60 antialiasing pixels.
GOV.UK is already what the skill is trying to produce, so "no change" was the correct
output and the skill reaching it unprompted is a good sign.

The valuable part is the three places where following the skill literally would have
damaged the page. All three are now fixed, but they share a shape worth naming: **each rule
was written for the common case and read as unconditional.** A control surface is the only
thing in the eval set that can catch that, which argues for keeping one permanently.

**The font-weight rule was a bug I introduced yesterday.** "Headings: weight 500–600" sat as
its own bullet with the "check which weights the family ships" caveat appended as the *next*
bullet. An agent that reads the rule and acts never reaches the caveat. GDS Transport ships
only 400 and 700, so setting 500 resolves down to 400 and would have silently flattened 22
title/description pairs that are distinguished by weight alone — 19px bold against 19px
regular, no size difference to fall back on. *Fixed by folding the caveat into the
prescriptive sentence so it cannot be read in isolation.* Generalised: **a caveat placed
after the rule it qualifies is not a caveat.** Any rule with a known failure mode has to
carry it inline.

**"Tinted warm or cool grays" fired on a deliberate brand tint.** GOV.UK's `#f4f8fb` is a
systematic tint of its brand blue, not an inherited framework default, and the trigger gave
no way to tell those apart. *Fixed: a neutral derived systematically from the product's own
brand colour and used consistently is brand, not a tint to correct.*

**"More rules than a reader can count" fired on a correct pattern.** I added that trigger
yesterday off the Craigslist work. On GOV.UK the dividers separate peers, never cut through
a title and its description, and exist to buy the density the skill elsewhere insists on
protecting. The trigger counted lines without asking what would replace them. *Fixed by
scoping it to rules where space could do the same work.*

**Fourth finding, broader:** the ranges in Surfaces and Structure — 96–144px transitions,
6–12px radii, 55–68 character measure — read as targets rather than defaults. GOV.UK is
built on a coherent 5px scale with systematic 0px radii, so hitting those numbers would mean
overwriting a working system with a different one. *Fixed with a preamble to the section
stating the figures are defaults for surfaces with no system of their own, and that an
existing consistent system wins.*

## Landed in SKILL.md — 12 Aug 2026

Everything below this point has been generalized into the skill. Where a rule went:

| Rule | Section |
| --- | --- |
| Emoji are not an icon family | Visual System, Escalation Triggers |
| Clutter is a count of weights, not elements | Visual System |
| A brand mark is not chrome; logos keep their color | Color and Opacity, Guardrails |
| Sweep `border-color`, not just fills and text | Color and Opacity, Escalation Triggers |
| Check which weights the family ships before restating one | Typography |
| All-lowercase chrome is the same failure as all-caps | Typography, Escalation Triggers |
| Markup capitals stay; the rule targets CSS casing | Typography |
| A narrow measure spends page height | Typography |
| Name what would be ambiguous before adding a rule | Surfaces and Structure |
| Chaptering space is a ratio, roughly 3:1, not a measurement | Surfaces and Structure |
| Keep rules countable | Surfaces and Structure, Escalation Triggers |
| Never place a rule across a relationship | Surfaces and Structure, Escalation Triggers |
| Count boundaries per control, not per element | Surfaces and Structure |
| Leave quiet controls quiet | Surfaces and Structure |
| Removing rules promotes the survivors | Surfaces and Structure |
| Proximity over hairlines for repeated records | Surfaces and Structure |
| Adjacent controls are one group; no label-duplicating icons | Surfaces and Structure |
| Set spacing in one place per axis | Surfaces and Structure |
| Re-check anything positioned against what you resized | Surfaces and Structure |
| A tall figure already makes the chapter transition | Surfaces and Structure |
| Not every line is a border; verify removals in the render | Verification |
| Inspect small controls zoomed | Verification |
| Nothing is painted twice | Verification |
| Name states you could not reach | Verification |
| Tool the check when it fails repeatedly | Verification |
| Add no CTA where the original had none | Guardrails, websites.md |
| `min-*`, parent `align-items`, and `display` beat your override | websites.md |
| Check the selector a token is defined on | websites.md |
| Removing an icon means removing its reserved box | websites.md |
| Margins apply to empty blocks | websites.md |
| `scripts/lines.js` | websites.md harness list |

Two judgment calls worth revisiting if you disagree. The Hacker News spacing feedback
partly reverses the "density survives on rules" observation from the same run; I resolved it
as *space is the default, a hairline is the density escape hatch, and the trade gets named*.
And the Craigslist peace mark went back to purple under the brand-mark rule without you
asking for it — that rule now says logos keep their color everywhere, so it is worth a look.

## Archive — generalized into the skill

### 12 Aug 2026 — Wikipedia (rules audit, prompted by the Craigslist tool)

Running `scripts/lines.js` over Wikipedia found ten rules I had told the user were already
dealt with two passes earlier: three above image captions, three under right-rail menu
headings, two under the pinnable sidebar headers, and two section dividers. All are gone;
the article now chapters on space, and the only lines left on the page are the selected-tab
underline, one above the category block, and one above the footer.

**The caption rule is the most instructive of them.** A rule between an image and its
caption separates the two elements on the page that most need to read as one thing. If a
divider's job is to group, check that it isn't sitting across a relationship instead of
between two of them.

**The tab underline was drawn twice** — Vector marks the selected tab with an `::after` bar
and I had added an inset `box-shadow` in the same place. It looked correct because the two
lines landed on the same pixels. Worth stating plainly: matching the intended design is not
evidence that your rule is the one producing it.

**Off-palette borders hide in surviving controls.** Two footer buttons still carried Codex's
default `#72777d` outline, a blue-grey that reads as coloured beside neutral text. A
neutral-foundation pass should sweep border colours, not just backgrounds and text —
`border-color` is easy to miss because the border itself looks intentional.

### 12 Aug 2026 — Craigslist (fourth pass) — recurring failure, now tooled

**Feedback:** there are still two of these. (Two rules bracketing the top band, right after
I'd said the band had one.)

Same root cause for the third time in one session: the element shipped a `border-top` of
its own, I wrote a `border-bottom` rule, and I read my own CSS instead of the page. Across
the session the line I missed was a `::after` bar, a `box-shadow`, and twice a `border-top`
under a `border-bottom` override — four mechanisms, one blind spot.

**Rule for the skill:** a rule you did not write is still a rule you own. Before claiming a
region is clean, enumerate the lines the page actually paints rather than the ones your
stylesheet mentions. Neutralise with the `border: 0` shorthand and then draw the single
edge you want, because you rarely know which edges the site already styled.

**Tooling instead of vigilance.** I have now missed this often enough that another reminder
in the skill will not fix it, so the check is a script: `scripts/lines.js <siteId>` walks a
region and reports every horizontal line with the mechanism painting it — border, shadow,
pseudo-element bar, or a 1px element. Craigslist went from "I believe there is one rule" to
a three-line listing that showed the stray border immediately. Writing it also surfaced
that Wikipedia's selected tab draws its underline twice, once by Wikipedia's inset shadow
and once by an `::after` I added on top of it.

Worth generalising: when a verification step fails repeatedly for the same reason, the fix
is a tool that makes the failure visible, not a stronger instruction to be careful.

### 12 Aug 2026 — Craigslist (third pass)

**Feedback:** the section headings should not have these lines, looks really bad.

**Candidate rule:** the skill already says chapter with space first and add a rule only
where space is ambiguous, but it doesn't say what makes space unambiguous, so a rule gets
added as insurance. The test is a ratio, not a measurement: a heading belongs to the list
below it when the gap above it is several times the gap beneath it. Here 8px under the
heading against 34px between sections carries nine sections with no rules at all. If you
find yourself reaching for a rule, first check whether the two gaps are actually different
enough — usually they aren't, and the rule is compensating for that rather than for any
real ambiguity.

Corollary: rules also come in *counts*. One rule dividing chrome from content reads as
structure. Eighteen rules through an index read as a grid, and the eye starts tracking the
lines instead of the words.

**Also worth noting:** removing the last rules from the index left two in the left rail
that had been unremarkable while the page was full of lines. Lines are judged relative to
each other, so deleting most of them promotes the survivors — after any pass that removes
rules, re-check the ones you kept.

**Second instance of the same failure as the top-band pass.** The heading had a
`border-top` from Craigslist's own CSS that I never overrode, because I'd written a
`border-bottom` rule and assumed I owned the element's borders. Two lines per heading, and
I'd only ever looked at one of them. When neutralising a border, set the shorthand
`border: 0` rather than a single edge.

### 12 Aug 2026 — Craigslist (second pass)

**Feedback:** the top band looks really bad — how do we make it less cluttered?

**Candidate rule:** clutter is usually not the number of elements, it's the number of
*weights*. That band had three control clusters at three different visual weights competing
in one strip: six bordered chips beside the title, a set of tiny 10px captions floating
above everyone's baseline, and a 176px bordered select — the least-used control on the page
rendered as its heaviest element. Nothing was individually wrong; the mismatch was.

The move is to decide which things are peers and render peers identically: one title, then
every utility around it at the same size, on the same rung of the ink ladder, on one
baseline, with the fill appearing only on hover. Stated as a check: for each cluster of
controls in a region, ask what rank it holds relative to the others, and make sure its
visual weight matches that rank. A control's weight should track how often it is used.

*Applied: chips lost their borders and became text; faves/post/acct became plain links
matching the subareas; the language select shrank to its word and lost its box. One band,
one title, one utility rung.*

**Sub-finding worth its own note — the sizes were held by constraints, not the properties
I set.** `height: auto` did nothing because the thumbs had `min-height: 44px` sized for the
icon we had already removed, and `width: auto` did nothing because the rail stretches its
children, so it needed `align-self: flex-start`. Generalised: when a size override appears
to be ignored, check `min-*` and the parent's `align-items` before adding more overrides.
Removing an icon should also mean removing the box that was reserved for it.

### 12 Aug 2026 — Craigslist

**Feedback:** never use emojis in Scandinavian design.

**Candidate rule:** absolute, no judgment call. Emoji are a second icon family with
their own colour, weight and optical size, and no filter brings them onto the ink ladder —
desaturating them just makes grey blobs. Remove them and let the labels carry the meaning.
This belongs in Escalation Triggers next to the all-caps rule. The skill currently says
"use one icon family with a single stroke weight", which an agent can read as permission to
keep emoji as long as they're consistently treated; it needs to say emoji are not an icon
family.

*Applied: removed 9 section-heading emoji, the 3 faves/post/acct glyphs, and the charity
strip. Section wayfinding survives on type scale and column rhythm alone.*

**Feedback:** too many borders.

**Candidate rule:** same as the Wikipedia note — whitespace, then hairline, then box. Also
worth stating as a budget: on any one screen, a reader should be able to count the rules.
Vertical rails, section rules, group rules and a data-grid outline compound fast, and each
one looked locally defensible when it was added.

*Applied: dropped both rail verticals, the right-rail group rules, and the calendar grid.
The nine section-heading rules stay — one consistent system, not clutter.*

**Feedback:** the calendar looks broken.

**Candidate rule:** when a layout override produces something that looks wrong rather than
plain, suspect a `display` conflict before adjusting values. Craigslist's date picker
computes `display: flex` from site CSS, so `width: 100%` never reached the cells — they
stayed at their 187px content size inside a full-width bordered box, leaving an empty gap
that read as a rendering bug. Restoring `display: table` plus `table-layout: fixed` fixed
it. Generalised: setting a dimension on an element whose `display` you did not verify is a
guess.

*Applied: seven even columns, no grid lines, today as an ink chip instead of a filled cell.*

**Feedback:** the CTAs look bad together; icon placement is just wrong.

**Candidate rule:** adjacent controls are a group and must be designed as one — matching
height, radius and spacing, with the gap between them smaller than the gap to anything
else. And an icon that only restates its adjacent label is decoration: a glyph next to the
words "post an ad" adds nothing, so the button is text only. Keep icons where they replace
a label, not where they duplicate one.

**Also applied (not requested, flagged for review):** restored the craigslist peace mark to
its native purple, extending the Hacker News brand-mark rule below. The theme had it at
full black. Say the word if you'd rather it stay neutral here.

**Harness limitation (not your feedback, worth fixing):** the visited-link state cannot be
visually verified. The eval harness uses an ephemeral browser profile that never populates
Chrome's visited-links database, confirmed by a control where even the unmodified site
failed to show its purple visited colour. Any `:visited` rule in these themes is unverified.
Either seed the profile with a few visits before the snap, or the skill's verification
section should require naming states that could not be checked rather than implying the
whole surface was.

**Ceiling finding:** Craigslist's mobile shell ships literal all-caps strings as content
("ALL JOBS", "ALL HOUSING"). The only CSS lever is `text-transform: lowercase`, which would
also corrupt "RVs" and "cds/dvd/vhs". Worth a skill note: the all-caps rule applies to CSS
casing, and when the capitals are in the markup, leave them rather than damage adjacent
strings.

### 12 Aug 2026 — Hacker News

**Feedback:** even if it's Scandinavian, preserve the orange signature colour — keep the YC
logo's orange background.

**Candidate rule:** a brand mark is not chrome. Neutralising the interface does not extend
to the logo: keep it as shipped, in full colour, and let it be the one saturated element on
the page. The skill already contains expressive colour inside media; brand marks belong in
that same exception. Desaturating a logo to match the palette reads as decolorising, not
design — and on a monochrome page a single small mark of signature colour does more
identity work than it did in the original.

**Feedback:** better spacing on each post, and no border between them.

**Candidate rule:** prefer proximity over rules for grouping repeated records. Bind the
metadata to the record it describes with a small gap, then separate records with a much
larger one — the eye groups on relative distance and needs no line. Reach for a hairline
only when the gap it would replace costs more density than the surface can afford, and say
so when making that trade. *(This partly reverses the density rule logged below from the
same run: hairlines preserved density but read as over-ruled. Spacing is the default;
hairlines are the density escape hatch.)*

*Applied: removed the per-story hairline, 4px between title and metadata, 18px between
stories. Density drops from 22 stories per desktop screen to 15 — the real cost of the
change, and worth it here because HN's rows were never the constraint.*

**Feedback:** proper casing — "login" → "Login".

**Candidate rule:** the skill bans all-caps but says nothing about all-lowercase, which is
the same failure in the other direction: a styled casing convention replacing normal
sentence case. Correct lowercase chrome labels to sentence case. Scope it to navigation and
controls — story titles, usernames and metadata prose keep the casing they shipped with,
since `text-transform: capitalize` applied broadly would title-case running text.

### 12 Aug 2026 — Wikipedia (fourth pass)

**Feedback:** the chevron is broken.

**Candidate rule:** the earlier fix treated the symptom. The toggle was floating high because
the theme added 6px of padding to `.vector-toc-link` while Wikipedia already had 6px on
`.vector-toc-text` inside it — the two stacked to 12px, pushing the label down while the
absolutely-positioned toggle stayed put. The first fix nudged the toggle with a magic
`top` value, which papered over the stacked padding and left it half a line out. Removing
the duplicate padding put the geometry back to the native relationship and the original
offset became correct on its own.

Generalised: **set spacing in one place per axis.** Before adding padding to a wrapper,
check whether the child already carries it — inherited component CSS usually does. And when
an element looks misaligned, fix the layout that moved it rather than adding an offset to
chase it; an offset that corrects a symptom will drift the moment anything else changes.

*Also worth noting for the eval: this defect survived a "fix" and a verification pass
because the full-page screenshot is too small to judge a 5px misalignment. It only became
obvious when zoomed. Small-control inspection needs to be its own verification step —
`scripts/crop.js` exists for that now.*

### 12 Aug 2026 — Wikipedia (third pass)

**Feedback:** still two dividers in the title area that shouldn't be there.

**Candidate rule:** not every line is a border, so `border: 0` is not a reliable way to
remove one. Both survivors here were drawn by other means — the line under the title was
`.vector-page-titlebar::after`, a 1px absolutely-positioned bar with a background colour,
and the line under the tab row was a `box-shadow: 0 1px 0`. The previous pass had written
`border-bottom: 0` on both elements and moved on, so both rules were dead code that read as
completed work. When removing a divider, verify it is gone in a rendered screenshot rather
than trusting the declaration, and check `box-shadow` and `::before` / `::after` background
bars alongside the border.

*Worth adding to the harness: a check that scans for hairline box-shadows and pseudo-element
bars. I ran one across all four sites after fixing these — the other three came back clean,
so this was isolated to Wikipedia, but it is invisible to a normal CSS read.*

### 12 Aug 2026 — Wikipedia (second pass)

**Feedback:** still too many dividers — one under the title just above "From Wikipedia…",
and one under the header. The search has a border around it. And there's an awkward empty
space in there.

**Candidate rule (dividers):** a rule needs a job no adjacent element is already doing.
Both of these were redundant: the masthead is already separated by the space beneath it,
and the tab row's selected tab carries its own underline, so a full-width rule directly
below it just reads as a stray line. Before adding a rule, name what would be ambiguous
without it — if nothing, don't add it. Exception kept: the sticky header still gets one,
because it overlaps content while scrolling and the line is the only thing holding it off
the text underneath.

**Candidate rule (nested boundaries):** count boundaries per control, not per element.
Codex nests a bordered input inside a bordered form and adds a bordered submit button, so
following "a field needs a boundary" three times drew the same control three times. One
control, one boundary — and a quiet fill can be that boundary instead of a rule.

**Candidate rule (empty space):** when a gap looks wrong, measure it before adjusting it.
The 80px hole under the subtitle was two empty zero-height elements (`#contentSub`,
`#contentSub2`) each carrying a 20px bottom margin the theme had given them — margins apply
to empty blocks just the same. Any rule that sets spacing on a group of selectors should
account for the members that render empty. Generalised: a suspicious gap is usually
inherited structure, not a value that needs tuning.

*Also applied, unrequested: cut chapter spacing from 72/40px to 40/28px. `flow-root`
already pushes each heading below its chapter's figure, so the full editorial transition
stacked on top of that was the void on the left.*

### 12 Aug 2026 — Wikipedia

**Feedback:** too many borders got added. "11 languages" didn't need one, the sidebar
didn't need one.

**Candidate rule:** a border is not the default way to mark a boundary. Before adding one,
check what the element looked like in the original — a control that was quiet there stays
quiet. Boxing a quiet control promotes it above its neighbours for no reason. Prefer
whitespace, then a hairline, then a box, in that order, and count the vertical rules on a
page: more than one competing with the text measure is too many.

**Feedback:** if there's no clear CTA in the original design, don't add one.

**Candidate rule:** "one primary action" means at most one, not exactly one. When the
original surface has no clear call to action — a reference page, an index, an operational
tool — the restyle must not promote some control into a filled primary just to satisfy the
rule. Inventing a CTA changes what the page is asking the user to do. `websites.md`
currently says "keep exactly one primary action", which reads as an instruction to
designate one; it should say to preserve the existing primary if there is one, and add
none if there isn't.

*Applied: Wikipedia's Search button was a filled black primary. Demoted to a quiet control
matching the input beside it.*

**Feedback:** the sidebar chevrons are completely off.

**Candidate rule:** when you change padding, line-height or height on an element, re-check
anything positioned against it. Vector's contents toggles are `position: absolute` against
the list item, so adding 6px of link padding left them floating above the labels they
belong to. The same applies to any inset indicator: an `inset` box-shadow bar needs left
padding to sit in, or it lands on top of the text — which is what turned the active item
into a stray black mark. Verification should include a zoomed look at small controls, not
just the full-page view, because both of these were invisible at page scale.

---

## Observed during the 12 Aug 2026 run

Surfaced by the agents themselves, not by you. Listed as candidates so you can accept,
reject, or reword them.

### Heading weight can collapse hierarchy on restricted families

Found on GOV.UK. The skill says headings are weight 500–600. GDS Transport ships only 400
and 700, so CSS font matching resolves 600 back to 700 (no change) and 500 down to 400 —
which erases the only thing separating a 19px card title from its 19px description.

**Candidate rule:** before restating a heading weight, check which weights the family
actually ships. When the available weights can't express the target, keep the existing
weight rather than flattening a real hierarchy distinction.

### A fixed measure can buy readability by spending page height

Found on Wikipedia. Capping prose at ~66 characters made the page 52% taller
(5,024px → 7,645px), because figures can't reflow into the freed horizontal space without
source access. The reading column improved; the scroll cost got worse.

**Candidate rule:** name the height cost when narrowing a measure on a figure-heavy page,
and prefer moving media into the freed space over letting it become dead vertical gap. In
override mode, where reflow isn't possible, treat a large height increase as a reason to
choose a wider measure.

### Design-system tokens can be defined below `:root`

Found on GitHub. `--button-primary-bgColor-rest` resolves through
`var(--bgColor-success-emphasis)`, defined on `[data-color-mode="light"][data-light-theme="light"]`
— specificity 0,2,0. A `:root` override loses silently, which is why the green button
survived the first attempt.

**Candidate rule:** when retargeting design-system custom properties, check the selector
each token is defined on, not just its name. Overriding the specific token a component
reads beats overriding the semantic token it derives from, and it leaves that semantic
token intact for the states that need it.

### Density survives on rules, not whitespace

Found on Hacker News and GitHub. Both kept operational density while still reading as
designed, by separating rows with hairlines and aligning everything to one content edge
instead of adding vertical space.

**Candidate rule:** on dense operational surfaces, create rhythm with hairline rules and a
shared alignment edge before spending vertical space. Verify density by counting items
visible per screen before and after.
