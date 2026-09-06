# Typographic Style

extends:
  - _base

provides:
  - type-as-hero
  - expressive-headlines
  - minimal-color
  - letterform-focus

conflicts:
  - illustrative
  - glassmorphism

constraints:
  color:
    canvas: "#ffffff"
    ink: "#000000"
    ink-secondary: "rgb(0 0 0 / 60%)"
    accent: "rare, single hue"
  typography:
    family: "display sans or grotesque"
    heading-size: "48-120px (oversized)"
    body-size: "16-18px"
    weight-range: "300-900 (wide range used)"
    tracking: "-0.03em to +0.05em (varied deliberately)"
    line-height-tight: "1.0-1.1 for headlines"
  spacing:
    section-gap: "64-96px"
    type-dominant: "whitespace serves type, not vice versa"
  decoration:
    minimal-chrome: true
    icons: "small, secondary to type"
    no-cards: "type separated by space, not containers"

description: >
  Type is the primary visual material. Headlines are oversized, tightly tracked,
  and carry the visual weight. The rest of the page is quiet — whitespace,
  minimal color, restrained chrome. The letterforms themselves are the imagery.
  Think: the page exists to showcase the type.

character:
  - editorial
  - confident
  - expressive
  - refined
  - bold-in-type
  - quiet-in-chrome
