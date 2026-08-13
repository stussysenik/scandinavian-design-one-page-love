# Scandinavian Design

A Cursor agent skill for applying a restrained Scandinavian visual system: black-and-white foundation, sans-serif type, generous spacing, and purposeful product imagery.

Install by copying this folder into `~/.cursor/skills/scandinavian-design`, then invoke `/scandinavian-design`.

See `SKILL.md` for the full system and `websites.md` for the fallback workflow when you only have CSS override access.

## Eval demos

Ten live sites under `demos/`, restyled with injected CSS and captured as before/after shots.

```bash
npm install
npm run recon          # DOM digest + screenshot per site
npm run snap           # desktop and mobile before/after
npm run eval           # recon then snap
npm run snap -- hn     # one site: node scripts/run-eval.js snap hn
```

Feedback on a design goes in `feedback.md` — say it in chat and it gets appended there.
Asking for a skill update turns the accumulated notes into a proposed `SKILL.md` diff, and
re-running the eval shows whether the rule change helped.

Open the comparison site:

```bash
npm run site
```

Then visit http://localhost:4173. Before and after for each page, with desktop and mobile.
