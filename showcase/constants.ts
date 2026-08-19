export const SITES = [
  "hn",
  "craigslist",
  "wikipedia",
  "github",
  "stripe",
  "ikea",
  "yahoo-finance",
  "discord",
  "imdb",
  "aws",
] as const;

export type SiteId = (typeof SITES)[number];

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1200;

export const SCAN_SECONDS = 1.05;
export const HOLD_SECONDS = 1.5;
export const FLIP_SECONDS = 0.32;

export const SCAN_FRAMES = Math.round(SCAN_SECONDS * FPS);
export const HOLD_FRAMES = Math.round(HOLD_SECONDS * FPS);
export const FLIP_FRAMES = Math.round(FLIP_SECONDS * FPS);
export const SITE_FRAMES = SCAN_FRAMES + HOLD_FRAMES;
export const TOTAL_FRAMES = SITE_FRAMES * SITES.length;

// Shared three-band layout: header, hero/masthead, remaining column.
// Even-ish on purpose so the rewrite rhythm stays the same on every site.
export const SLABS = [
  { id: "header", top: 0, height: 0.16, flipAt: 0 },
  { id: "hero", top: 0.16, height: 0.34, flipAt: 0.24 },
  { id: "body", top: 0.5, height: 0.5, flipAt: 0.5 },
] as const;
