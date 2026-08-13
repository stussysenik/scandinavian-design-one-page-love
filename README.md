# Scandinavian Design

A Cursor agent skill for applying a restrained Scandinavian visual system: black-and-white foundation, sans-serif type, generous spacing, and purposeful product imagery.

Hacker News, before and after:

<img src="demos/hn/desktop-before.png" width="49%"> <img src="demos/hn/desktop-after.png" width="49%">

Ten sites are restyled this way under `demos/`. See them all at [scandinavian-design.vercel.app](https://scandinavian-design.vercel.app).

## Use it

Copy this folder to `~/.cursor/skills/scandinavian-design`, then invoke `/scandinavian-design`.

`SKILL.md` is the system. `websites.md` covers the fallback for sites where you only have CSS override access.

## Run the eval

```bash
npm install
npm run eval           # recon, then before/after at desktop and mobile
npm run snap -- hn     # one site
npm run site           # comparison viewer on :4173
```

`feedback.md` records what each demo taught the skill, including the claims that were checked and rejected.
