# Grid Layout Style

extends:
  - _base

provides:
  - strict-grid
  - modular-composition
  - css-grid-native
  - structured-rhythm

conflicts:
  - brutalist
  - horizontal-layout

constraints:
  layout:
    css-grid: "required"
    explicit-grid: "define rows and columns"
    named-areas: "permitted"
    asymmetric-cells: "spans create visual interest"
  typography:
    family: "sans-serif"
    modular-type: "type scale matches grid"
  spacing:
    grid-gaps: "consistent (16, 24, or 32px)"
    alignment-to-grid: "strict"

description: >
  CSS Grid as the primary composition tool. The page is built on an explicit
  grid with named areas and intentional cell spans. Grid gaps are consistent.
   Elements align strictly to grid lines. The grid is visible in the composition
  — it's the structure, not a hidden constraint. Modular and systematic.

character:
  - structured
  - modular
  - systematic
  - grid-native
  - precise
  - architectural
