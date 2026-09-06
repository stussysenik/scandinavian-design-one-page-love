# Demo & Test Cases

This folder contains example page states that exercise the skill's pipeline.
Each JSON file is a complete, locked page state ready for validation, preview,
and composition.

## Examples

| File | Genre | Style | Sections |
|------|-------|-------|----------|
| `saas-minimal.json` | SaaS | Minimal | 10 sections: nav, hero, social-proof, features, how-it-works, testimonials, pricing, faq, cta, footer |
| `portfolio-brutalist.json` | Portfolio | Brutalist | 6 sections: nav, hero, gallery, process, contact, footer |
| `event-bold.json` | Event | Bold | 7 sections: hero, lineup, schedule, tickets, faq, newsletter, footer |
| `restaurant-luxury.json` | Restaurant | Luxury | 6 sections: hero, experience, gallery, press, reservations, footer |
| `startup-fun.json` | Startup | Fun | 8 sections: nav, hero, services, work, team, testimonials, cta, footer |
| `saas-typographic.json` | SaaS (DevTools) | Typographic | 8 sections: nav, hero, capabilities, quickstart, changelog, faq, cta, footer |

## Running Demos

### Test the matcher:
```bash
node scripts/match.js "SaaS landing page for a design tool"
node scripts/match.js "portfolio for a brutalist designer"
node scripts/match.js "event page for a music festival"
```

### Validate a page state:
```bash
node scripts/validate.js demos/examples/saas-minimal.json
node scripts/validate.js demos/examples/portfolio-brutalist.json
```

### Preview (wireframe + structural map):
```bash
node scripts/preview.js demos/examples/saas-minimal.json
node scripts/preview.js demos/examples/event-bold.json --map
node scripts/validate.js demos/examples/startup-fun.json
```

### Compose (generate final HTML):
```bash
node scripts/compose.js demos/examples/saas-minimal.json demos/outputs/saas-minimal.html
node scripts/compose.js demos/examples/portfolio-brutalist.json demos/outputs/portfolio-brutalist.html
node scripts/compose.js demos/examples/event-bold.json demos/outputs/event-bold.html
node scripts/compose.js demos/examples/restaurant-luxury.json demos/outputs/restaurant-luxury.html
node scripts/compose.js demos/examples/startup-fun.json demos/outputs/startup-fun.html
node scripts/compose.js demos/examples/saas-typographic.json demos/outputs/saas-typographic.html
```

### Full pipeline (match → validate → compose):
```bash
node scripts/pipeline.js "SaaS landing page for a design tool" --output demos/outputs/pipeline-saas.html
node scripts/pipeline.js "portfolio for a brutalist designer" --output demos/outputs/pipeline-portfolio.html
```

### Validate all demos:
```bash
npm test
```

## What to Check

After running the demos, verify:

1. **Matcher accuracy** — Does it correctly identify genre, style, and sections?
2. **Validation** — Do all example states pass constraint checks?
3. **Previews** — Are wireframes and structural maps readable?
4. **Output HTML** — Is the composed HTML valid and complete?
5. **Constraint violations** — Try breaking a file (unlock structure, add conflicting style) and confirm the validator catches it.

## Adding New Demos

1. Copy an existing JSON file
2. Modify sections, elements, style, genre
3. Run `node scripts/validate.js demos/examples/your-file.json`
4. Run `node scripts/compose.js demos/examples/your-file.json demos/outputs/your-file.html`
5. Open the HTML in a browser to verify visually
