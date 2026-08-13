# Scandinavian Design

A Cursor agent skill for applying a restrained Scandinavian visual system to a codebase: black-and-white foundation, sans-serif type, generous spacing, and purposeful product imagery.

Hacker News, before and after:

<img src="demos/hn/desktop-before.png" width="49%"> <img src="demos/hn/desktop-after.png" width="49%">

## Install

The skill is `SKILL.md`, `websites.md`, and `scripts/` — nothing else in this repo is needed.

```bash
git clone https://github.com/ericzakariasson/scandinavian-design
cd scandinavian-design
mkdir -p ~/.cursor/skills/scandinavian-design
cp -r SKILL.md websites.md scripts ~/.cursor/skills/scandinavian-design/
npm --prefix ~/.cursor/skills/scandinavian-design/scripts install
```

Then invoke `/scandinavian-design` on the surface you want redesigned.

## Use

It is written for code you can change, so it edits tokens, components and markup rather than layering overrides on top. `websites.md` covers the narrower fallback for restyling a site you do not own.

Four verification steps are hard to judge by eye and ship as scripts. Each takes any URL, normally a route on your dev server:

```bash
node scripts/lines.js  http://localhost:3000/pricing   # every rule the page paints, and what draws it
node scripts/tints.js  http://localhost:3000/pricing   # colour that is not on the neutral ladder
node scripts/density.js http://localhost:3000/pricing  # items per screen, before and after
node scripts/bands.js  http://localhost:3000/pricing   # a long page in reviewable slices
```

## Eval

`demos/` holds ten live sites restyled through the CSS-override fallback, with before/after captures at desktop and mobile — the set the skill was tested and corrected against. Browse them at [scandinavian-design.vercel.app](https://scandinavian-design.vercel.app) or locally:

```bash
npm install && npm run eval   # re-capture everything
npm run site                  # viewer on :4173
```

`feedback.md` records what each demo taught the skill, including the claims that were checked and rejected.
