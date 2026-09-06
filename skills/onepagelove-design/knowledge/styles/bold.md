# Bold Style

extends:
  - _base

provides:
  - oversized-type
  - high-contrast
  - impactful-layout
  - confidence

conflicts:
  - minimal
  - editorial
  - luxury

constraints:
  color:
    palette: "high contrast — black/white + one bold accent"
    canvas: "white or black"
  typography:
    family: "heavy grotesque or display sans"
    heading-size: "clamp(48px, 10vw, 120px) — oversized"
    heading-weight: "700-900"
    tracking: "-0.03em to -0.04em (tight)"
    body: "clean, smaller contrast to headings"
  layout:
    full-bleed: "common"
    overlapping-elements: "permitted"
    large-negative-space: true
  decoration:
    minimal-chrome: true
    type-is-decoration: true

description: >
  Big, loud, confident. Oversized type that fills the viewport. High contrast.
  Minimal chrome — the type and layout carry all the weight. The page makes
  a statement. Not subtle, not quiet. For brands that want to be heard.

character:
  - bold
  - confident
  - loud
  - impactful
  - modern
  - statement
