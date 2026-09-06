# Flat Design Style

extends:
  - _base

provides:
  - solid-colors
  - clean-shapes
  - friendly-aesthetic
  - no-gradients
  - no-shadows

conflicts:
  - brutalist
  - luxury
  - editorial

constraints:
  color:
    palette: "2-3 solid colors, no gradients"
    accent: "bright, saturated primary"
    canvas: "#ffffff"
    solid-fills: true
  typography:
    family: "geometric sans (Inter, Poppins, DM Sans)"
    body-size: "16px"
    heading-weight: "600-700"
    friendly: true
  spacing:
    section-gap: "80-120px"
    generous-padding: true
  decoration:
    shadows: false
    gradients: false
    icons: "filled, rounded, consistent"
    illustrations: "flat vector style permitted"

description: >
  Clean shapes, solid colors, friendly feel. No gradients, no shadows, no textures.
  Colors are flat and saturated. Icons are filled and rounded. The overall feel
  is modern, approachable, and digital-native. Think: modern SaaS, startup,
  or app marketing page.

character:
  - modern
  - friendly
  - clean
  - approachable
  - digital
  - solid
