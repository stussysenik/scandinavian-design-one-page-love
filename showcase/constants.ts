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

export const SCAN_FRAMES = Math.round(SCAN_SECONDS * FPS);
export const HOLD_FRAMES = Math.round(HOLD_SECONDS * FPS);
export const SITE_FRAMES = SCAN_FRAMES + HOLD_FRAMES;
export const TOTAL_FRAMES = SITE_FRAMES * SITES.length;
