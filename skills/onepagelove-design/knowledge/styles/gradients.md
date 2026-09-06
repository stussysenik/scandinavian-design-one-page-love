# Gradients Style

extends:
  - _base

provides:
  - gradient-backgrounds
  - color-transitions
  - vibrant-energy
  - modern-synthetic

conflicts:
  - minimal
  - brutalist
  - editorial

constraints:
  color:
    gradients: "required — linear or radial"
    palette: "2-3 colors blending"
    saturation: "medium-high"
    canvas: "gradient or white"
  typography:
    family: "modern sans"
    weight: "500-700"
  decoration:
    gradient-meshes: "permitted"
    glass-over-gradient: "permitted (glassmorphism)"
    gradient-text: "permitted for headings"
  performance:
    gpu-accelerated: true
    fallback-solid: "provide solid color fallback"

description: >
  Gradients as the primary visual device. Background gradients, gradient text,
  color transitions. The page feels modern, synthetic, vibrant. Gradients can
  be subtle (two similar hues) or bold (complementary colors). When paired with
  glassmorphism, the effect is frosted glass over color. The key: gradients
  must feel intentional, not like a default button color.

character:
  - vibrant
  - modern
  - synthetic
  - energetic
  - colorful
  - contemporary
