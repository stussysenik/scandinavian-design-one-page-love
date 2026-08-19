import React from "react";
import { Composition } from "remotion";
import { ScanRewrite } from "./ScanRewrite";
import { Showcase } from "./Showcase";
import {
  FPS,
  HEIGHT,
  SITE_FRAMES,
  SITES,
  TOTAL_FRAMES,
  WIDTH,
  type SiteId,
} from "./constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Showcase"
        component={Showcase}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      {SITES.map((siteId) => (
        <Composition
          id={siteId}
          key={siteId}
          component={ScanRewrite}
          durationInFrames={SITE_FRAMES}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{ siteId: siteId as SiteId }}
        />
      ))}
    </>
  );
};
