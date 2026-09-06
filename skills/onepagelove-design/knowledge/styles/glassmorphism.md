# Glassmorphism Style

extends:
  - _base

provides:
  - frosted-glass
  - backdrop-blur
  - layered-depth
  - translucent-surfaces

conflicts:
  - minimal
  - brutalist
  - retro-vintage

constraints:
  color:
    canvas: "gradient or colorful (glass needs background)"
    surfaces: "rgba white with alpha"
  decoration:
    backdrop-filter: "blur(12-20px) on cards and surfaces"
    border: "1px solid rgba(255,255,255,0.2)"
    background: "rgba(255,255,255,0.1-0.2)"
    shadow: "0 8px 32px rgba(0,0,0,0.1)"
  typography:
    family: "modern sans"
  accessibility:
    fallback: "solid background when backdrop-filter unsupported"
    contrast: "text must remain readable over glass"

description: >
  Frosted glass effect. Translucent surfaces with backdrop-blur create depth
  and layering. Cards and panels appear to float over a colorful background.
  The effect is modern, light, and sophisticated. Requires a colorful or
  gradient backdrop to be visible. Always provide fallback for browsers
  without backdrop-filter support.

character:
  - modern
  - light
  - layered
  - sophisticated
  - translucent
  - depth
