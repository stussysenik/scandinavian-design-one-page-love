# Contrast

## What it is

Contrast is the difference between elements that makes them distinguishable. It is the foundation of hierarchy (you can't have hierarchy without contrast) and accessibility (text must be readable).

## Types of contrast

1. **Value contrast** — Light vs. dark. The most fundamental. Black on white is maximum contrast. Gray on white is reduced contrast.
2. **Size contrast** — Large vs. small. A big heading next to small body text creates hierarchy through size contrast.
3. **Weight contrast** — Bold vs. regular. Useful for emphasis within the same size.
4. **Color contrast** — Hue differences. Powerful but dangerous (see color theory).
5. **Spatial contrast** — Crowded vs. isolated. An element in whitespace outranks an element in a crowd.

## Contrast and accessibility

WCAG minimum contrast ratios:

- **Normal text (< 18px)**: 4.5:1 against background
- **Large text (≥ 18px bold or ≥ 24px regular)**: 3:1 against background
- **UI components and graphics**: 3:1 against adjacent colors

These are *minimums*. Good design often exceeds them. Body text at 7:1 reads more comfortably than at 4.5:1.

## The contrast ladder

Build a ladder of contrast levels (ink rungs):

```
100% — Primary text, critical actions
 64% — Secondary text, supporting information
 44% — Tertiary text, metadata, captions
 18% — Strong borders, dividers
 10% — Hairline borders, subtle separators
  5% — Hover fills, subtle tints
```

Each rung must be *visibly distinct* from its neighbors. Two rungs at 64% and 68% are not two rungs — they're noise.

## Contrast and style

- **Minimal styles** — Rely on value and size contrast. Few colors, strong hierarchy through scale.
- **Brutalist styles** — Maximum contrast. Black/white, hard edges, no gradients.
- **Expressive styles** — Use color contrast as a primary tool. Hue differences create energy.

## Common failures

- **Insufficient contrast** — Gray text on white that fails WCAG. Fix: darken or enlarge.
- **Too many contrast levels** — Six or seven rungs where three would do. Fix: consolidate.
- **False contrast** — Two values too close to distinguish. Fix: separate by at least 10% points.
- **Contrast without purpose** — Making something high-contrast when it isn't important. Fix: reduce to match its actual importance.
