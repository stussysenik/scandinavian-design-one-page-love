---
name: scandinavian-design
description: Apply a refined Scandinavian visual system with a neutral black-and-white foundation, restrained sans-serif typography, purposeful product imagery, generous spacing, clear page chapters, and minimal decoration. Use when the user invokes /scandinavian-design or requests a Nordic, monochrome, calm, spacious, restrained, or minimalist interface.
disable-model-invocation: true
---

# Scandinavian Design

## Core Direction

Create interfaces that feel calm, functional, refined, and intentionally simple. Use a neutral black-and-white foundation, functional restraint, and natural visual hierarchy. Build intermediate tones with alpha black over white, not warm or cool gray color casts. Let product imagery carry expression while the surrounding interface stays quiet.

Simplicity is not minimalism. Remove what is unnecessary so the primary task becomes obvious, but add context, labels, boundaries, or density when they make the interface easier to understand. Quiet must never mean empty, vague, or inert.

## Operating Posture

Act as a senior product designer with a bias toward restraint. Optimize in this order:

1. Comprehension and wayfinding
2. Task completion and accessibility
3. Information hierarchy and useful density
4. Brand and semantic meaning
5. Visual restraint and cohesion
6. Delight

Every element must earn its place. Every spacing, type, color, radius, and motion choice should be defensible in terms of the product rather than the style alone. Before making a visual change, confirm that it improves comprehension, hierarchy, efficiency, accessibility, or brand coherence; that it fits the surface's purpose, frequency of use, and required information density; that simplifying or reusing the existing system cannot achieve the same result; and that it preserves meaning, affordances, and semantic state. Reject changes whose only rationale is “it looks more Scandinavian.” A short list of high-confidence improvements is better than comprehensive restyling without purpose.

## Invocation Modes

Infer the mode from the request:

- **Apply** (default): inspect and redesign the requested surface, including its layout and composition when structure limits clarity, then verify it.
- **Review**: make no source edits; return prioritized findings, proposed changes, and important elements that should remain unchanged.
- **Prototype**: create three genuinely different Scandinavian directions in an isolated route or harness. Name each direction by its axis, such as Quiet, Editorial, or Utilitarian. Render one at a time at full size with realistic content and an instant switcher. Do not alter production UI until the user chooses.
- **Deep**: inspect the full relevant flow, including responsive states, interaction states, accessibility, and visual consistency.

Keep the requested product scope, but do not confuse scope control with layout preservation. A page redesign may change its grid, section order, grouping, hierarchy, and responsive composition without becoming a product-wide rebrand.

## Recon

Before designing or editing:

- Inspect the current interface in context, not only the target component.
- Identify the primary user task, common path, wayfinding, and escape routes.
- Map existing colors, typography, spacing, radii, borders, shadows, motion, components, and responsive conventions.
- Check installed UI primitives and dependencies. Reuse accessible existing components instead of hand-rolling dialogs, menus, selects, toasts, or focus behavior.
- Identify established brand elements and semantic colors that must survive.
- Decide whether the product is dense and operational, editorial, commercial, or expressive; restraint must fit its personality.
- Identify structural problems: weak page flow, repetitive card grids, fragmented hierarchy, poor text-to-media balance, or important content buried by the current layout.

## Visual System

Simplify the work into a clean, useful system:

- Preserve usability, accessibility, product meaning, and established brand identity.
- Prefer clear alignment and simple structure over decoration.
- Left-align text by default, including headings, labels, metadata, and footers. Centered text is a rare, deliberate exception, never a leftover from prior chrome, and never mixed with left-aligned siblings in the same group.
- Remove unnecessary color, heavy shadows, gradients, textures, containers, and ornamental chrome.
- Use one icon family with a single stroke weight and consistent optical size. Icons are monochrome ink on the same opacity ladder as text, not decoration.
- Keep layouts balanced, calm, and easy to scan.
- Build long pages as a sequence of distinct, spacious chapters rather than a stack of similar cards.
- Keep copy short, direct, and specific.
- Reuse existing design tokens and components before introducing new ones.
- Reduce visual complexity instead of adding layers.

## Color and Opacity

Use these neutral defaults when the product does not already have an appropriate palette:

- Canvas: `#FFFFFF`
- Surface: `#FFFFFF`
- Primary ink: `#000000`
- Secondary ink: `rgb(0 0 0 / 64%)`
- Tertiary ink: `rgb(0 0 0 / 44%)`
- Border: `rgb(0 0 0 / 10%)`
- Strong border: `rgb(0 0 0 / 18%)`
- Hover fill: `rgb(0 0 0 / 5%)`
- Pressed fill: `rgb(0 0 0 / 9%)`
- Scrim: `rgb(0 0 0 / 44%)`

Use opacity to create hierarchy, not decoration:

- 90–100%: primary text and critical icons
- 60–70%: supporting text
- 40–50%: metadata and nonessential icons
- 8–12%: borders and separators
- 4–6%: hover surfaces
- 8–10%: pressed or selected surfaces

Never apply `opacity` to a parent container when it would fade its descendants; use alpha colors instead. Do not introduce beige, cream, blue-gray, green-gray, or other tinted neutrals into interface chrome. Validate contrast rather than assuming these ranges are accessible in every context.

For dark-canvas products, invert the system with the same discipline: a near-black canvas such as `#0A0A0A`, white primary ink, and alpha-white equivalents of the same ladder, for example `rgb(255 255 255 / 64%)` secondary ink and `rgb(255 255 255 / 12%)` borders. Do not mix alpha-black and alpha-white neutrals on one surface, and do not introduce tinted dark grays.

Keep interface chrome, typography, dividers, logos, and data visualization neutral by default. Product photography, screenshots, video, and narrative imagery may use expressive color; contain that color inside the media rather than leaking it into surrounding chrome. A single established brand accent may be used sparingly for the primary action when it materially improves focus. Omit the accent when the user requests strict monochrome. Do not invent multiple decorative accents.

## Typography

Use one sans-serif family:

1. Preserve an existing well-made sans-serif product typeface.
2. Use the platform system font for native interfaces.
3. For the web, default to `Inter Variable`.
4. If already licensed, `Scto Grotesk A` may provide a more distinctive Nordic character.

Do not introduce serif display type. Replace serif typography with the chosen sans-serif family unless the user explicitly asks to preserve it. Do not introduce a paid font without confirming it is licensed.

- Body: 16–18px, weight 400, line-height 1.5–1.6
- Labels and controls: weight 500
- Headings: weight 500–600; avoid weights 700–900
- Large headings: line-height 1.05–1.15 with slight negative tracking
- Body copy: neutral tracking
- Never use all-caps or forced uppercase text, including logos, labels, buttons, navigation, badges, and metadata. Use sentence case or natural title case.
- Limit each screen to three or four clearly distinct text styles
- Create hierarchy primarily through size and whitespace, not many weights
- Keep prose widths near 55–68 characters

## Surfaces and Structure

- Use an 8px spacing rhythm, with 4px adjustments when necessary.
- Prefer 24px mobile margins and 40–64px desktop margins when the surrounding system permits.
- Give major editorial section transitions 96–144px on desktop and 64–96px on mobile when density permits; keep spacing inside related groups much tighter.
- Let whitespace separate sections before adding borders or backgrounds.
- Prefer thin dividers over boxed cards when grouping remains clear.
- In segmented data regions, make shared borders meet cleanly. Dividers should span their intended container and adjacent cells should share edges without near-miss gaps caused by inconsistent padding.
- Keep corner radii restrained, usually 6–12px.
- Fully rounded pill buttons are allowed, but they are not the default. Choose the button shape as part of a component system, not per instance: equivalent primary CTAs must share the same radius, height, padding, and weight across the page. If the primary button is a pill, all primary buttons use that pill treatment; if it uses a restrained 6–10px radius, repeat that treatment consistently. Tags and filters may use a separate pill family because their role is distinct. Do not use pills for quantity controls, large fields, panels, or dense operational controls.
- Avoid shadows unless elevation communicates behavior.
- When a shadow is necessary, use a barely visible neutral shadow rather than a large blur.

## Structural Redesign

Layout and composition are in scope whenever the existing structure prevents the skill's hierarchy, clarity, or chapter rhythm. Preserve product meaning, content, capabilities, and interaction outcomes—not the existing DOM or arrangement.

Structural permission is not an obligation to rearrange everything. Preserve an effective composition when it already makes the primary task and content relationship obvious. Do not replace a strong, familiar product layout merely to make the redesign look more dramatic.

The skill may:

- Change page grids, column ratios, max widths, alignment, and section order.
- Move, merge, or split sections to create a clearer narrative and task flow.
- Replace repetitive card grids with dividers, feature rows, editorial chapters, or one dominant media composition.
- Recompose a hero, navigation, social-proof band, product demo, testimonial, comparison, or footer.
- Move supporting content closer to the control or outcome it explains.
- Turn a fragmented collection of small visuals into one large product screenshot, photograph, video, or illustration.
- Create or extract components when the new composition needs a cleaner implementation.
- Use different desktop and mobile compositions instead of preserving the same grid at smaller sizes.

Before making a large layout change, state the structural problem and the intended hierarchy. Prefer one coherent composition over many local rearrangements. Do not remove content or functionality merely to make the page look sparse.

For commerce and product-detail pages:

- Make the product media the dominant visual anchor.
- On desktop, default to a large gallery on the left and a compact product and purchasing column on the right when the reading direction supports it.
- Keep the product name, price, options, availability, and primary purchase action together; do not spread the buying path across separate chapters.
- Do not push the primary product image below a long purchasing preamble or reduce it to supporting decoration.
- On mobile, stack the gallery first, followed by product details, options, and the purchase action.
- Depart from this pattern only when another composition demonstrably improves product evaluation or task completion.

## Websites Without Source Access

This skill targets codebases where markup, styles, scripts, and components can all change; structural redesign assumes that control. When asked to restyle a shipped or third-party site instead, read [websites.md](websites.md) for the constrained CSS-override fallback and its harness scripts, and say plainly that this mode has a lower ceiling than a source-level redesign.

## Page Composition and Storytelling

For marketing, editorial, and product pages:

- Give each major chapter one clear idea. A useful recurring structure is: concise heading, one short explanation, three or four feature summaries, then one dominant product visual.
- Alternate white and very light neutral section fills such as `rgb(0 0 0 / 4%)` to create rhythm before adding borders or containers.
- Use one oversized screenshot, photograph, video, or physical product composition as the visual anchor of a chapter. Let it approach full width when the content deserves immersion.
- Prefer a few large chapter containers over many small cards. A large media chapter may use a restrained radius; its internal content should not become another card grid.
- Keep customer and partner logos monochrome and evenly spaced so social proof remains quiet.
- Use a large testimonial, case-study image, or editorial collage as an occasional break in the system. One expressive interruption creates more character than decoration in every section.
- Present feature summaries as icon, short verb, and one-line outcome when cards are unnecessary.
- Let the footer become denser, but preserve the same typography, alignment, and neutral treatment.
- On mobile, preserve the order and hierarchy of each chapter. Stack and simplify; do not merely shrink the desktop composition.

## Interaction and Motion

Motion should feel quiet, immediate, and purposeful. Add it only for feedback, spatial continuity, state indication, or preventing a jarring change.

- Do not animate keyboard-initiated or extremely frequent actions.
- Reduce motion on interactions users perform tens of times per day.
- Keep ordinary UI motion under 300ms; use longer motion only for rare explanatory moments.
- Use `ease-out` for entrances and exits, `ease-in-out` for movement already on screen, and `ease` for color or hover transitions. Avoid `ease-in` for responsive UI.
- Prefer `transform` and `opacity`; avoid animating layout properties when a composited alternative exists.
- Never animate entrances from `scale(0)`. Use a subtle `scale(0.95–0.98)` with opacity when scale is appropriate.
- Anchor popovers and menus to their trigger; centered modals may remain centered.
- If press feedback suits the product, use a subtle `scale(0.97)` for roughly 100–160ms.
- Make rapidly triggered and gesture-driven motion interruptible.
- Honor `prefers-reduced-motion`, keeping useful color or opacity feedback while removing unnecessary movement.
- Gate hover-only motion behind `(hover: hover) and (pointer: fine)`.

Do not add animation merely to make a static interface feel polished. When uncertain, remove or reduce it.

## Escalation Triggers

Correct these when they occur within scope, unless brand or function clearly requires them:

- Tinted warm or cool grays in place of neutral alpha-black tones
- Serif display typography or mixed serif/sans systems
- All-caps text or CSS `text-transform: uppercase`
- Decorative gradients, textures, glows, or saturated color without meaning
- Large or layered shadows used only to make surfaces look premium
- Every section boxed into a card
- Pills used for ordinary rectangular controls or containers
- Mixed radii, heights, or padding among equivalent buttons and CTAs
- Inconsistent spacing, alignment, radii, border opacity, or icon treatment
- More type styles or font weights than the hierarchy needs
- Oversized headings or whitespace that reduce useful density
- Low-contrast body text or controls
- Color removed from status, focus, warning, error, success, or destructive actions
- Motion without a functional purpose

## Remediation Order

Prefer earlier moves over later ones:

1. Repair page flow, hierarchy, wayfinding, grouping, and control-to-content mapping.
2. Restructure the layout when the current composition blocks those goals.
3. Remove ornament, redundant surfaces, and duplicated labels.
4. Normalize spacing, alignment, and information density.
5. Normalize typography, measure, tracking, and line height.
6. Consolidate color, borders, radii, and elevation into shared tokens.
7. Refine controls, affordances, focus, hover, pressed, disabled, loading, empty, and error states.
8. Add or tune motion only after the static hierarchy works.

## Workflow

1. Determine the invocation mode and exact scope.
2. Complete recon and identify the primary task and hierarchy.
3. Evaluate candidate changes against the Operating Posture.
4. Apply changes in the Remediation Order, reusing and extending the existing system rather than creating a parallel one.
5. Verify mechanically and visually.
6. Report what changed, why, and what was deliberately preserved.

## Verification

### Browser verification

If any browser, preview, screenshot, or computer-use tool exists, visual verification is required:

1. Start or locate the real application and open the exact changed route.
2. Capture fixed desktop and mobile screenshots before and after the change.
3. Inspect the rendered screenshots rather than relying on code or DOM structure.
4. Exercise the primary interaction, keyboard focus, hover or pressed states, and any changed responsive behavior.
5. Check the browser console for errors and the viewport for clipping or horizontal overflow.
6. For long pages, scroll through every chapter and capture the full page or multiple viewport segments; the first fold is insufficient.
7. Correct visible problems and recapture until the result passes.

If no browser tooling is available, state that visual verification was not possible. Never claim a design was visually verified from code inspection alone.

Inspect the result at realistic desktop and mobile sizes with realistic content. Verify:

- The primary task and next action are obvious.
- Navigation answers where the user is, where they can go, and how they can leave.
- Grouping follows proximity and controls sit near what they affect.
- Long copy, empty states, loading, errors, and dense data do not break the layout.
- Contrast, keyboard navigation, visible focus, touch targets, and semantic states remain accessible.
- Larger text and narrow screens do not collapse the hierarchy.
- Long pages have deliberate chapter rhythm and do not become repetitive stacks of cards.
- The result passes the recognition test: shown only the after state, a designer who never saw the original would read it as an intentionally designed Scandinavian surface, not the original with color removed.
- Every interactive capability of the original surface — actions, controls, navigation, inputs, toggles — is still present and reachable. Inventory features, not only content and links; quieting a control is fine, dropping it is not.
- Expressive color stays inside purposeful media or the single permitted primary accent.
- Hover, pressed, selected, disabled, and destructive states remain distinguishable.
- Reduced-motion behavior is present where movement exists.
- The console is clean and existing checks still pass.

If visual inspection reveals ambiguity, excessive emptiness, or reduced efficiency, restore the necessary context or density and inspect again.

## Guardrails

Do not:

- Make destructive and neutral actions visually indistinguishable.
- Remove labels or boundaries needed for comprehension.
- Replace an established product identity without being asked.
- Preserve a weak layout solely to minimize the code diff.
- Add dependencies when existing components can solve the problem well.
- Hide advanced functionality merely to create a cleaner screenshot.
- Confuse novelty with refinement.

## Review Output

For review mode:

1. Present findings in priority order.
2. For each finding, state the current condition, the proposed target, and why it improves the product.
3. Separate necessary corrections from optional polish.
4. Include a short **Preserve** section naming branding, semantic color, useful boundaries, density, or interaction patterns that should not change.
5. End with a verdict: already coherent, needs focused refinement, or needs structural redesign.

For apply mode, summarize the highest-impact changes, verification performed, and any limitation that could not be visually checked.

## Output Standard

The result should feel calm, functional, refined, and intentionally simple. When uncertain, make the interface quieter—not less usable.
