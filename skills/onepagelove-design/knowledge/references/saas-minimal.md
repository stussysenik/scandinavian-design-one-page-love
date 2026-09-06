# Reference: SaaS Landing Page — Minimal

This reference demonstrates a complete One Page Love style page: a SaaS landing page using the Minimal style.

## Taxonomy Match

```
Genre: SaaS
Audience: Enterprise / B2B
Style: Minimal
Sections: Hero, Features, Social Proof, Pricing, FAQ, CTA, Footer
Layout: Full-width chapters, alternating fills
Tone: Neutral, confident
```

## Layer Breakdown

### Structure (Layer 0)
- Nav: logo + links + CTA
- Hero: headline + subhead + primary/secondary CTA
- Features: 3-column grid, icon + title + body each
- Social Proof: logo bar + single testimonial
- Pricing: 3-tier table, middle tier highlighted
- FAQ: accordion, 5 questions
- CTA: centered band
- Footer: minimal, copyright + social

### Layout (Layer 1)
- Max width: 1200px
- Section spacing: 96px desktop, 64px mobile
- Hero: centered, 120px top padding
- Features: 3-column grid, 32px gaps
- Pricing: 3-column grid, 24px gaps

### Typography (Layer 2)
- Family: Inter Variable
- Hero heading: 64px, weight 600, tracking -0.02em
- Section heading: 40px, weight 600
- Body: 16px, weight 400, line-height 1.55
- Labels: 14px, weight 500

### Color (Layer 3)
- Canvas: #ffffff
- Ink: #000000
- Ink secondary: rgb(0 0 0 / 64%)
- Ink tertiary: rgb(0 0 0 / 44%)
- Border: rgb(0 0 0 / 10%)
- Fill: rgb(0 0 0 / 4%)
- No accent color (strict monochrome)

### Decoration (Layer 4)
- No shadows
- No gradients
- Icons: monochrome, 24px, stroke-based
- No illustrations

### Polish (Layer 5)
- Hover: color transition 160ms ease
- Pressed: scale(0.97) 100ms
- Focus: 2px outline, 3px offset
- Reduced motion: all transitions disabled

## Key Design Decisions

1. **No card borders on features** — proximity and spacing create grouping
2. **Pricing highlight uses border, not fill** — one shape differentiated, not two
3. **FAQ uses `<details>/<summary>`** — native, accessible, no JS
4. **CTA section uses tinted fill** — creates chapter break without adding color
5. **Footer is minimal** — the page ends quietly, not with a dense link farm
