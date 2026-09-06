---
name: onepagelove-design
description: Generate One Page Love style single-page websites using composable design primitives, constraint-enforced layer pipeline, and framework-agnostic output (Lit + UnoCSS). Use when the user invokes /onepagelove, requests a one-page website, landing page, portfolio, or single-page design, or wants to build a page using design primitives and style recipes.
---

# One Page Love Design

Generate single-page websites that could be featured on One Page Love. Framework-agnostic output (Lit web components + UnoCSS), composable design primitives, and a constraint-enforced layer pipeline that ensures design quality.

## Three Modes

### Auto Mode
"Make me a one-page site for [X]" — the skill infers everything from a short brief and builds immediately. Fast, opinionated, zero questions.

### Interview Mode
The skill asks questions one at a time to discover intent, audience, style, and content needs. Builds from your answers. Like a design discovery call.

### Recipe Mode
You pick from a curated menu of design primitives — styles, sections, layouts — and assemble the page tree yourself. Maximum control over the output.

## Layer Pipeline (applies to all modes)

Pages are built in ordered layers. Each layer must be validated before the next begins:

| Order | Layer | What it defines |
|-------|-------|-----------------|
| 0 | **Structure** | Sections, elements, spatial relationships |
| 1 | **Layout** | Grid, columns, spacing, alignment |
| 2 | **Typography** | Font families, sizes, weights, line-height |
| 3 | **Color** | Palette, fills, borders, opacity ladder |
| 4 | **Decoration** | Shadows, gradients, icons, illustrations |
| 5 | **Polish** | Motion, transitions, hover states |

**Constraint rules:**
- Cannot lock a layer before its dependencies are locked
- Unlocking a layer invalidates all layers above it
- Style coherence is validated (no conflicting styles)
- Accessibility (WCAG contrast) is enforced before polish
- Density budgets prevent section overload

## Workflow

### Step 1: Determine Mode
Infer from the request. If the user says "quick" or gives a short brief → Auto. If they want to choose primitives → Recipe. If they want guidance → Interview.

### Step 2: Recon
- Identify the primary user task and next action
- Map the content that needs to exist (headlines, images, data)
- Determine genre, audience, and tone
- Check for existing design system or brand constraints

### Step 3: Match Intent
Decompose the request into verifiable primitives:
- **Genre**: What kind of page? (SaaS, portfolio, event, etc.)
- **Audience**: Who is it for? (enterprise, consumer, developer, etc.)
- **Style**: What visual treatment? (minimal, brutalist, typographic, etc.)
- **Sections**: What sections serve the page goal?
- **Layout**: What composition pattern fits?
- **Tone**: What voice? (neutral, playful, authoritative, etc.)

Each primitive is independently overridable. Present matches to the user for confirmation (Auto: silent confirm with override option. Interview: ask one at a time. Recipe: show full menu.)

### Step 4: Build Layers (in order)

For each layer, from structure to polish:

1. **Propose** the layer's content based on locked layers above and style constraints
2. **Validate** against the constraint engine (run `node engine/constraints.js`)
3. **Preview** — show wireframe + structural map
4. **Lock** — user confirms, layer is committed
5. **Next** — move to the next layer

At any point, the user can:
- Go back and unlock a previous layer
- Override any primitive
- Toggle the wireframe preview on/off
- See the structural map (always available)

### Step 5: Generate Output

Output is a **single self-contained HTML file** by default:
- Lit component (via CDN import)
- UnoCSS utility classes (via CDN)
- Custom CSS design tokens in `<style>`
- All content in the markup

For hand-tuning, offer multi-file output:
- `index.html` — entry point
- `component.js` — the Lit component
- `styles.css` — design tokens and custom styles

### Step 6: Verify

- Primary task and next action are obvious
- Navigation answers where the user is and where they can go
- Grouping follows proximity
- Contrast passes WCAG AA
- Focus states are visible
- Touch targets are ≥44px
- Reduced motion is honored
- The page passes the recognition test: looks like an intentionally designed One Page Love submission

## Knowledge Base

The skill's design intelligence lives in `knowledge/`:

- `principles/` — Atomic design truths (hierarchy, proximity, rhythm, contrast, motion)
- `styles/` — Composable style modules (minimal, brutalist, typographic, etc.)
- `patterns/` — Section composition patterns (hero, features, pricing, etc.)
- `constraints/` — Rule engine definitions (structure, coherence, accessibility)
- `references/` — Curated OPL-style examples

Each knowledge module is self-contained and composable. Adding a new style = adding one file in `styles/`. The constraint engine and matcher automatically pick it up.

## Structural Map

Always available during generation. Shows the page as a navigable tree:

```
📄 Page: [Name]
├── 🧭 Nav
├── 🏔️ Hero
│   ├── Headline
│   ├── Subhead
│   ├── CTA
│   └── Visual
├── ✨ Features
├── 💬 Testimonials
├── 💰 Pricing
├── ❓ FAQ
├── 📣 CTA
└── 🦶 Footer
```

Each node is editable. Locked layers show 🔒. Open layers show ○.

## Greenfield and Brownfield

**Greenfield** (new page): Full pipeline from intent to output. All modes available.

**Brownfield** (existing page): 
- Recon the existing page first (structure, style, content)
- Identify what to preserve vs. what to redesign
- Apply the layer pipeline to the delta (what changes)
- Respect existing brand elements and semantic color
- Output can be a new page or modifications to existing code

## Guardrails

- Never make destructive and neutral actions visually indistinguishable
- Never remove labels or boundaries needed for comprehension
- Never skip a layer without flagging the risk
- Never mix conflicting styles without explicit user confirmation
- Never ship placeholder content that doesn't match the genre
- Never animate without purpose
- Never reduce contrast below WCAG minimums
- Never add dependencies when existing components solve the problem

## Output Standard

The result should look like it belongs on One Page Love — intentionally designed, visually coherent, and purposeful. When uncertain, make the interface quieter, not less usable.
