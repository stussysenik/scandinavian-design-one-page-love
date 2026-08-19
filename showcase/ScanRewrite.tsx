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
import { SCAN_FRAMES, type SiteId } from "./constants";

export const ScanRewrite: React.FC<{ siteId: SiteId }> = ({ siteId }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const scanX = interpolate(frame, [0, SCAN_FRAMES], [0, width], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.poly(4)),
  });
  const scanEdge = Math.round(scanX);

  const scanOpacity = interpolate(
    frame,
    [SCAN_FRAMES - 4, SCAN_FRAMES],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const beforeSrc = staticFile(`${siteId}/desktop-before.png`);
  const afterSrc = staticFile(`${siteId}/desktop-after.png`);

  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff", overflow: "hidden" }}>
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

      <div
        style={{
          position: "absolute",
          left: scanEdge,
          top: 0,
          width: 2,
          height: "100%",
          backgroundColor: "#ffffff",
          mixBlendMode: "difference",
          opacity: scanOpacity,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
