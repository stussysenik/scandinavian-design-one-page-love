# Minimal Style

extends:
  - _base

provides:
  - monochrome-palette
  - restrained-typography
  - generous-whitespace
  - no-decoration

conflicts:
  - brutalist
  - expressive
  - illustrative

constraints:
  color:
    canvas: "#ffffff"
    ink: "#000000"
    ink-secondary: "rgb(0 0 0 / 64%)"
    ink-tertiary: "rgb(0 0 0 / 44%)"
    border: "rgb(0 0 0 / 10%)"
    hover-fill: "rgb(0 0 0 / 5%)"
  typography:
    family: "Inter Variable, system-ui, sans-serif"
    body-size: "16-18px"
    body-weight: 400
    heading-weight: "500-600"
    tracking-tight: "-0.02em"
    no-caps: true
    max-type-styles: 4
  spacing:
    section-gap: "96-144px"
    paragraph-gap: "24-32px"
  decoration:
    shadows: false
    gradients: false
    icons: "monochrome, single weight"
    emoji-as-icons: false

description: >
  Clean, functional, refined. A neutral black-and-white foundation with restrained
  sans-serif typography and generous spacing. Product imagery carries expression
  while the surrounding interface stays quiet. Simplicity is not emptiness —
  every element earns its place.

character:
  - calm
  - functional
  - refined
  - spacious
  - restrained
  - editorial
