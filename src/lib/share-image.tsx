import { ImageResponse } from "next/og";
import {
  DRAWING,
  FRONT,
  LEFT,
  ORIGIN,
  RIGHT,
  slabs,
  STEP,
  THICKNESS,
  TILT,
  type Tone,
} from "@/components/home/layer-drawing";
import { colors, fonts } from "./image-theme";
import { shareImageSize } from "./share-image-size";

const fills: Record<Tone, string> = {
  bar: `fill="${colors.blueLight}"`,
  accent: `fill="${colors.blueLight}"`,
  soft: `fill="${colors.blueLight}" fill-opacity="0.7"`,
  faint: `fill="${colors.blueLight}" fill-opacity="0.25"`,
  blue: `fill="${colors.blue}"`,
  raised: `fill="${colors.inkRaised}"`,
};

/** Without the space that the homepage drawing keeps for its leader lines. */
const drawing = { width: ORIGIN.x + RIGHT.x + 4, height: DRAWING.height };

/**
 * The drawing from layer-stack.tsx, with the top slab active. It is written as
 * a string because generated images support neither class names nor nested SVG
 * components.
 */
function layerStackSvg() {
  const bottom = (y: number) => y + THICKNESS;
  const side = (a: typeof LEFT, b: typeof LEFT) =>
    `<path fill="${colors.ink}" d="M${a.x} ${a.y}L${b.x} ${b.y}V${bottom(b.y)}L${a.x} ${bottom(a.y)}Z"/>`;

  const groups = slabs.map(({ boxes, lines, discs }, i) => {
    const active = i === 0;
    const fill = (tone: Tone) =>
      tone === "accent" && active ? `fill="${colors.amber}"` : fills[tone];
    const edge = active
      ? `stroke="${colors.amber}"`
      : `stroke="${colors.blueLight}" stroke-opacity="0.5"`;
    const connectors =
      i < slabs.length - 1
        ? `<path fill="none" stroke="${colors.textInverseMuted}" stroke-opacity="0.6" stroke-dasharray="4 6" d="${[
            LEFT,
            RIGHT,
          ]
            .map(({ x, y }) => `M${x} ${bottom(y)}V${y + STEP}`)
            .join("")}"/>`
        : "";

    return `<g transform="translate(${ORIGIN.x} ${ORIGIN.y + i * STEP})">
      ${connectors}
      <g stroke-linejoin="round" stroke-width="1.5" ${edge}>
        ${side(LEFT, FRONT)}${side(FRONT, RIGHT)}
        <path fill="${colors.inkRaised}" d="M0 0L${RIGHT.x} ${RIGHT.y}L${FRONT.x} ${FRONT.y}L${LEFT.x} ${LEFT.y}Z"/>
      </g>
      <g transform="${TILT}">
        <path fill="none" stroke="${colors.blueLight}" stroke-opacity="0.5" stroke-width="2" d="${lines
          .map(([x1, y1, x2, y2]) => `M${x1} ${y1}L${x2} ${y2}`)
          .join("")}"/>
        ${boxes
          .map(
            ({ x, y, width, height, tone }) =>
              `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="2" ${fill(tone)}/>`,
          )
          .join("")}
        ${discs
          .map(
            ({ x, y, radius, tone }) =>
              `<circle cx="${x}" cy="${y}" r="${radius}" ${fill(tone)}/>`,
          )
          .join("")}
      </g>
    </g>`;
  });

  // Drawn from the bottom up, so each slab covers the one below it.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${drawing.width}" height="${drawing.height}" viewBox="0 0 ${drawing.width} ${drawing.height}">${groups.reverse().join("")}</svg>`;
}

const drawingSrc = `data:image/svg+xml;base64,${Buffer.from(layerStackSvg()).toString("base64")}`;
const drawingHeight = 566;

/** The image shown when a page is shared: a title, one line and the four slabs. */
export function shareImage({ title, line }: { title: string; line: string }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 44px 0 64px",
        backgroundColor: colors.ink,
        color: colors.textInverse,
        fontFamily: "Hanken Grotesk",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 104,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 28,
            whiteSpace: "nowrap",
            color: colors.textInverseMuted,
          }}
        >
          {line}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not work in generated images. */}
      <img
        src={drawingSrc}
        alt=""
        width={Math.round((drawingHeight * drawing.width) / drawing.height)}
        height={drawingHeight}
        style={{ flexShrink: 0 }}
      />
    </div>,
    { ...shareImageSize, fonts },
  );
}
