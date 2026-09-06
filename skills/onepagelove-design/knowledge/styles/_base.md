# Base Style

This is the foundation all styles extend. It defines the shared structural rules that every style builds on.

## Spacing

- Base unit: 8px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144
- Section vertical spacing: 96px desktop, 64px mobile
- Section horizontal padding: 48px desktop, 24px mobile

## Grid

- Max content width: 1200px
- Column system: 12-column grid, 24px gutters
- Measure (text width): 55-68 characters max
- Breakpoints: 600px (mobile), 960px (tablet), 1440px (desktop)

## Radius

- Default corner radius: 6-8px
- Cards: 8px
- Buttons: 6px (or pill, if style permits)
- Inputs: 6px

## Shadows

- Default: none (use borders or fill for elevation)
- Permitted only when elevation communicates behavior (dropdowns, modals)
- Max: `0 1px 3px rgb(0 0 0 / 8%)`

## Interaction

- Hover transition: 160ms ease
- Focus ring: 2px solid, 3px offset
- Pressed state: `scale(0.97)` for 100-160ms

## Accessibility

- Minimum contrast: 4.5:1 for body text, 3:1 for large text
- Focus indicators visible on all interactive elements
- Touch targets: minimum 44x44px
- Reduced motion: provide static fallback

## Output

- Framework: Lit web components
- Styling: UnoCSS utility classes with custom CSS for tokens
- Default output: single self-contained HTML file
- Separation: structure (HTML) → layout (grid/flex) → type (font/size) → color (palette) → decoration (shadow/icons) → polish (motion/hover)
