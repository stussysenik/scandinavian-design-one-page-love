# Motion

## What it is

Motion is the animation of elements over time. It serves four purposes: feedback (confirming an action), spatial continuity (showing where things come from/go), state indication (showing change), and preventing jarring changes (smooth transitions).

## The motion test

Before adding animation, answer: **What does this communicate that a static change cannot not?**

If nothing — don't animate. Decorative motion (elements bouncing, spinning, or sliding for no reason) adds noise without information.

## Motion principles

1. **Be immediate** — UI feedback should feel instant. Under 300ms for most interactions.
2. **Be purposeful** — Every animation communicates something. If you can't name what it communicates, remove it.
3. **Be interruptible** — Rapidly-triggered motion must be cancellable. A user clicking fast shouldn't see five queued animations.
4. **Respect preference** — Honor `prefers-reduced-motion`. Keep useful color/opacity feedback, remove movement.

## Easing as emotion

- **ease-out** (fast start, slow end) — Entrances. Elements arriving on screen. Feels responsive.
- **ease-in** (slow start, fast end) — Exits. Elements leaving screen. Feels decisive.
- **ease-in-out** (slow start and end) — Movement already on screen. Feels smooth.
- **linear** — Progress indicators, continuous motion. Feels mechanical.

Avoid bounce, elastic, or spring easing in UI — they feel playful at best, sluggish at worst. Save them for deliberate brand moments.

## Duration as signal

- **100-160ms** — Micro-interactions: button press, toggle, hover
- **200-300ms** — Standard transitions: menu open, modal appear, tab switch
- **300-500ms** — Large transitions: page changes, complex reveals
- **500ms+** — Rare explanatory moments only. Anything longer feels broken.

## Motion and hierarchy

Motion creates temporal hierarchy — the first thing to move is perceived as most important. Use this deliberately: animate the primary action first, supporting elements follow.

## Common failures

- **Animating layout properties** — Animating `width`, `height`, `top`, `left` triggers layout recalculation. Use `transform` and `opacity` instead (compositor-only).
- **Entrances from scale(0)** — Feels like popping. Use `scale(0.95)` with opacity fade.
- **Motion without rest** — Perpetual animation (spinning, bouncing, marquee) is noise. If you stop decorative motion, return to a clean resting state.
- **Ignoring reduced-motion** — Some users get dizzy from animation. Always provide a static fallback.
