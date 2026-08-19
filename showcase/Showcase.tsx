import React from "react";
import { Sequence } from "remotion";
import { ScanRewrite } from "./ScanRewrite";
import { SITE_FRAMES, SITES } from "./constants";

export const Showcase: React.FC = () => {
  return (
    <>
      {SITES.map((siteId, index) => (
        <Sequence
          key={siteId}
          from={index * SITE_FRAMES}
          durationInFrames={SITE_FRAMES}
          name={siteId}
        >
          <ScanRewrite siteId={siteId} />
        </Sequence>
      ))}
    </>
  );
};
