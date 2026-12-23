import { ImageResponse } from "next/og";
import { colors, fonts } from "./image-theme";

/** "OZ" on ink, as a square icon. */
export function iconImage(size: number, { rounded }: { rounded: boolean }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: rounded ? size * 0.18 : 0,
        backgroundColor: colors.ink,
        color: colors.textInverse,
        fontFamily: "Hanken Grotesk",
        fontSize: size * 0.62,
        fontWeight: 600,
        letterSpacing: "-0.04em",
      }}
    >
      OZ
    </div>,
    { width: size, height: size, fonts },
  );
}
