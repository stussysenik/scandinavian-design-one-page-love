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
import { FLIP_FRAMES, SCAN_FRAMES, SLABS, type SiteId } from "./constants";

export const ScanRewrite: React.FC<{ siteId: SiteId }> = ({ siteId }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const scanX = interpolate(frame, [0, SCAN_FRAMES], [0, width], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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

      {SLABS.map((slab, index) => {
        const top = Math.round(slab.top * height);
        const bottom =
          index === SLABS.length - 1
            ? height
            : Math.round((slab.top + slab.height) * height);
        const bandHeight = bottom - top;
        const flipStart = slab.flipAt * SCAN_FRAMES;
        const flip = interpolate(frame, [flipStart, flipStart + FLIP_FRAMES], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });

        if (flip <= 0) {
          return null;
        }

        return (
          <div
            key={slab.id}
            style={{
              position: "absolute",
              top,
              left: 0,
              width: scanX,
              height: bandHeight * flip,
              overflow: "hidden",
            }}
          >
            <Img
              src={afterSrc}
              style={{
                position: "absolute",
                top: -top,
                left: 0,
                width,
                height,
                objectFit: "fill",
              }}
            />
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: Math.round(scanX),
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
