import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PUSH_FRAMES, SCAN_FRAMES, SITE_FRAMES, type SiteId } from "./constants";

const magneticEase = Easing.inOut(Easing.poly(8));

export const ScanRewrite: React.FC<{
  siteId: SiteId;
  enter?: boolean;
  exit?: boolean;
}> = ({ siteId, enter = false, exit = false }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const enterFrames = enter ? PUSH_FRAMES : 0;
  const exitStart = enterFrames + SITE_FRAMES;

  const scanX = interpolate(frame - enterFrames, [0, SCAN_FRAMES], [0, width], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: magneticEase,
  });
  const scanEdge = Math.round(scanX);

  let translateY = 0;
  if (enter && frame < enterFrames) {
    translateY = interpolate(frame, [0, enterFrames], [height, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: magneticEase,
    });
  } else if (exit && frame >= exitStart) {
    translateY = interpolate(
      frame,
      [exitStart, exitStart + PUSH_FRAMES],
      [0, -height],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: magneticEase,
      },
    );
  }

  const beforeSrc = staticFile(`${siteId}/desktop-before.png`);
  const afterSrc = staticFile(`${siteId}/desktop-after.png`);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
        overflow: "hidden",
        transform: `translateY(${translateY}px)`,
      }}
    >
      <Img
        src={beforeSrc}
        style={{
          position: "absolute",
          inset: 0,
          width,
          height,
          objectFit: "fill",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: scanEdge,
          height: "100%",
          overflow: "hidden",
        }}
      >
        <Img
          src={afterSrc}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width,
            height,
            objectFit: "fill",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
