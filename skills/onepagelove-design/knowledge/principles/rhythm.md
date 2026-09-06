# Rhythm (Spacing and Repetition)

## What it is

Rhythm is the predictable pattern of spacing and repetition that creates visual consistency. It reduces cognitive load — once the eye learns the pattern, it can scan without re-reading the structure.

## The modular scale

Use a single spacing scale. The industry standard is **8px base** with 4px fine-tuning:

```
4px   — Inline adjustments, icon-to-label gaps
8px   — Tight internal spacing (within a card)
16px  — Standard internal spacing (within a section)
24px  — Mobile section padding
32px  — Desktop tight section spacing
48px  — Standard section spacing
64px  — Generous section spacing
96px  — Major chapter breaks (desktop)
144px — Hero-to-content transition (desktop)
```

The key: **pick a scale and never deviate.** Arbitrary values (13px, 27px, 51px) destroy rhythm.

## Vertical rhythm

Line-height creates vertical rhythm. If body text is 16px with 1.5 line-height (24px), all spacing should be multiples of 24px to keep baselines aligned. This is hard to maintain perfectly — aim for consistency at the section level, not pixel-perfect across the entire page.

## Repetition as rhythm

Repeated elements create rhythm:
- Cards of the same width and spacing
- Sections with the same internal padding
- Headings at the same size and weight

When the pattern breaks, it signals importance. One wide card among three narrow ones draws the eye. Use this deliberately.

## Rhythm and density

- **Low density** (editorial, luxury): Large gaps, few elements per screen, generous whitespace
- **Medium density** (SaaS, product): Standard gaps, balanced information per screen
- **High density** (dashboards, data): Tight gaps, many elements per screen, minimal whitespace

Match density to the user's task. A reading experience needs low density. A data comparison tool needs high density.

## Common failures

- **Arbitrary spacing** — Values that don't follow a scale. Fix: audit all spacing and snap to grid.
- **Inconsistent section padding** — Each section uses different internal spacing. Fix: define section padding once.
- **Rhythm breaks without purpose** — A random gap that doesn't signal importance. Fix: either make it consistent or make it meaningful.
- **Too much whitespace** — Gaps so large the page feels empty. Fix: reduce section spacing or add content.
