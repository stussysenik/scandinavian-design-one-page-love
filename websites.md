# Websites Without Source Access

The Scandinavian design skill is written for codebases where markup, styles, scripts, and components can all change; structural redesign assumes that control. When the target is a shipped or third-party site — a before/after demonstration, a quick restyle — deliver an injected override stylesheet as a constrained fallback and say plainly that this mode has a lower ceiling: composition can only be bent as far as the existing DOM allows, and a source-level redesign would go further.

## Rules for the fallback mode

- Decolorizing is not redesigning. Recolored tokens on an unchanged composition produce a grayscale copy of the same site; the recognition test in SKILL.md Verification still applies.
- Structure remains partially in scope through grid, flex, spacing, size, and alignment overrides: establish a real type scale, rebuild chapter spacing, left-align text, frame a restrained measure, and keep exactly one primary action.
- Probe the live DOM for real selectors and computed styles before writing rules. Clickable elements may be buttons rather than anchors, `!important` on an element selector loses to `!important` on a class selector, and utility class names are often reused across unrelated regions.
- Centering can come from `text-align`, from flex `align-items` or `justify-content` on containers, from flex layout inside the buttons themselves, or from auto margins. Identify the mechanism actually in use instead of stacking blind overrides.
- Set the type family on `body` and form controls only and let inheritance carry it, so icon fonts keep rendering.
- Verify with the standard browser loop at desktop and mobile widths, scrolling the full page.

## Harness scripts

Execute these with Node. They require `playwright-core` (`npm i playwright-core` in the working directory) and a locally installed Google Chrome; they launch Chrome with CSP bypass so injected styles and web fonts load on strict sites.

- `node scripts/snap.js <url> <cssFile> <outPrefix> [width] [height]` — capture before/after screenshots of a URL with the override stylesheet injected. Defaults to 1440×900 at 2x; use `390 844` for the mobile pass.
- `node scripts/recon.js <url> <outPrefix>` — run before writing any rules: captures a screenshot and prints a DOM digest (ids, class frequency, body font and colors, heading sample, and a layout container tree with sizes).
- `node scripts/probe.js <url> "text one,text two"` — run when rules do not take effect: prints computed color, background, font, and border plus the ancestor chain for elements matched by exact visible text.
