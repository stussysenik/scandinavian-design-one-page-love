# Brutalist Style

extends:
  - _base

provides:
  - raw-aesthetic
  - bold-borders
  - high-contrast
  - exposed-structure

conflicts:
  - minimal
  - luxury
  - glassmorphism

constraints:
  color:
    canvas: "#ffffff"
    ink: "#000000"
    accent: "bold primary (red, blue, or yellow)"
    border: "#000000"
  typography:
    family: "monospace or grotesque"
    body-size: "16px"
    body-weight: 400
    heading-weight: "700-900"
    tracking: "0 or positive"
    caps: "permitted for labels and navigation"
    mixed-sizes: true
  spacing:
    section-gap: "0-48px (hard edge to hard edge)"
    border-width: "2-4px on all cards and sections"
  decoration:
    shadows: "offset hard shadows (4px 4px 0 #000)"
    radius: "0px"
    gradients: false
    raw-borders: true

description: >
  Raw, exposed, intentionally unpolished. Thick black borders, hard edges,
  high contrast, monospace or heavy grotesque type. The structure is visible —
  borders, grid lines, and spacing are left exposed rather than hidden.
  Loud but not chaotic. Confident but not careless.

character:
  - bold
  - raw
  - confident
  - unapologetic
  - structured
  - loud
