# Scroll Effects Style

extends:
  - _base

provides:
  - scroll-driven-animation
  - parallax
  - reveal-on-scroll
  - narrative-pacing
  - interactive-moments

conflicts:
  - minimal
  - corporate

constraints:
  motion:
    scroll-triggered: true
    parallax: "subtle (0.2-0.5x speed)"
    reveal: "fade + slide on scroll"
    pinning: "permitted for narrative sections"
    max-animation-per-section: 3
  typography:
    family: "modern sans"
    dynamic-sizing: "clamp() for fluid type"
  performance:
    use-transform-opacity: true
    avoid-layout-thrashing: true
    intersection-observer: true
  accessibility:
    reduced-motion: "disable all scroll effects, show static content"

description: >
  The scroll is the interaction. Elements animate in as you scroll, parallax
  creates depth, and the page unfolds as a narrative. But every animation
  must serve the story — decorative motion is forbidden. Performance is critical:
  transform and opacity only, IntersectionObserver-driven, GPU-accelerated.

character:
  - dynamic
  - immersive
  - narrative
  - modern
  - interactive
  - performant
