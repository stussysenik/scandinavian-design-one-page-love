import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { ScanRewrite } from "./ScanRewrite";
import {
  PUSH_FRAMES,
  SITE_FRAMES,
  SITES,
  siteDuration,
  siteFrom,
} from "./constants";

const PushBlur: React.FC<{
  enter: boolean;
  exit: boolean;
  children: React.ReactNode;
}> = ({ enter, exit, children }) => {
  const frame = useCurrentFrame();
  const enterFrames = enter ? PUSH_FRAMES : 0;
  const exitStart = enterFrames + SITE_FRAMES;
  const pushing =
    (enter && frame < enterFrames) || (exit && frame >= exitStart);

  if (!pushing) {
    return children;
  }

  return (
    <CameraMotionBlur shutterAngle={180} samples={8}>
      {children}
    </CameraMotionBlur>
  );
};

export const Showcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#ffffff" }}>
      {SITES.map((siteId, index) => {
        const enter = index > 0;
        const exit = index < SITES.length - 1;
        return (
          <Sequence
            key={siteId}
            from={siteFrom(index)}
            durationInFrames={siteDuration(index)}
            name={siteId}
          >
            <AbsoluteFill style={{ zIndex: SITES.length - index }}>
              <PushBlur enter={enter} exit={exit}>
                <ScanRewrite siteId={siteId} enter={enter} exit={exit} />
              </PushBlur>
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
