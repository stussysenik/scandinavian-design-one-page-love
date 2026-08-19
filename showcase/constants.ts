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

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1200;

export const SCAN_SECONDS = 1.05;
export const HOLD_SECONDS = 1.5;
export const PUSH_SECONDS = 0.38;

export const SCAN_FRAMES = Math.round(SCAN_SECONDS * FPS);
export const HOLD_FRAMES = Math.round(HOLD_SECONDS * FPS);
export const PUSH_FRAMES = Math.round(PUSH_SECONDS * FPS);
export const SITE_FRAMES = SCAN_FRAMES + HOLD_FRAMES;
export const TOTAL_FRAMES =
  SITE_FRAMES * SITES.length + PUSH_FRAMES * (SITES.length - 1);

export const siteFrom = (index: number) =>
  index * SITE_FRAMES + Math.max(0, index - 1) * PUSH_FRAMES;

export const siteDuration = (index: number) => {
  const enter = index > 0;
  const exit = index < SITES.length - 1;
  return (
    (enter ? PUSH_FRAMES : 0) + SITE_FRAMES + (exit ? PUSH_FRAMES : 0)
  );
};
