import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ScanRewrite } from "./ScanRewrite";
import { SITES, siteDuration, siteFrom } from "./constants";

export const Showcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#ffffff" }}>
      {SITES.map((siteId, index) => (
        <Sequence
          key={siteId}
          from={siteFrom(index)}
          durationInFrames={siteDuration(index)}
          name={siteId}
        >
          <AbsoluteFill style={{ zIndex: SITES.length - index }}>
            <ScanRewrite
              siteId={siteId}
              enter={index > 0}
              exit={index < SITES.length - 1}
            />
          </AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
