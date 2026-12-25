import {
  closedTops,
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
} from "./layer-drawing";

const fills: Record<Tone, string> = {
  bar: "fill-blue-light",
  accent: "fill-blue-light",
  soft: "fill-blue-light/70",
  faint: "fill-blue-light/25",
  blue: "fill-blue",
  raised: "fill-ink-raised",
};

const points = (...corners: { x: number; y: number }[]) =>
  corners.map(({ x, y }) => `${x},${y}`).join(" ");
const down = ({ x, y }: { x: number; y: number }) => ({ x, y: y + THICKNESS });

/**
 * The four slabs from section 7 of the brief, for dark sections. The CSS
 * variable --open separates them: 0 is one closed panel, 1 is fully open.
 * Decorative: the text next to it explains each layer. It is also the
 * fallback for the 3D version, so it must not depend on JavaScript.
 */
export function LayerStack({
  active = 0,
  className = "",
}: {
  /** The slab with the amber edge, counted from the top. */
  active?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${DRAWING.width} ${DRAWING.height}`}
      aria-hidden="true"
      focusable="false"
      className={`block h-auto w-full ${className}`}
    >
      {/* Drawn from the bottom up, so each slab covers the one below it. */}
      {slabs
        .map(({ boxes, lines, discs }, i) => {
          const fill = (tone: Tone) =>
            tone === "accent" && i === active ? "fill-amber" : fills[tone];
          return (
            <g
              key={i}
              transform={`translate(${ORIGIN.x} ${ORIGIN.y + i * STEP})`}
            >
              <g
                style={{
                  transform: `translateY(calc((1 - var(--open, 1)) * ${closedTops[i] - ORIGIN.y - i * STEP}px))`,
                }}
              >
                {i < slabs.length - 1 && (
                  <path
                    d={[LEFT, RIGHT]
                      .map(({ x, y }) => `M${x} ${y + THICKNESS}V${y + STEP}`)
                      .join("")}
                    strokeDasharray="4 6"
                    className="fill-none stroke-text-inverse-muted/60 pinned:hidden"
                  />
                )}
                <path
                  d={`M${RIGHT.x} ${RIGHT.y}H${DRAWING.width - ORIGIN.x}`}
                  className="hidden stroke-text-inverse-muted/40 lg:block pinned:lg:hidden"
                />
                <g
                  strokeLinejoin="round"
                  className={
                    i === active ? "stroke-amber" : "stroke-blue-light/50"
                  }
                >
                  <polygon
                    points={points(LEFT, FRONT, down(FRONT), down(LEFT))}
                    className="fill-ink"
                  />
                  <polygon
                    points={points(FRONT, RIGHT, down(RIGHT), down(FRONT))}
                    className="fill-ink"
                  />
                  <polygon
                    points={points({ x: 0, y: 0 }, RIGHT, FRONT, LEFT)}
                    className="fill-ink-raised"
                  />
                </g>
                <g transform={TILT}>
                  <path
                    d={lines
                      .map(([x1, y1, x2, y2]) => `M${x1} ${y1}L${x2} ${y2}`)
                      .join("")}
                    strokeWidth="2"
                    className="fill-none stroke-blue-light/50"
                  />
                  {boxes.map(({ tone, ...box }, key) => (
                    <rect key={key} {...box} rx="2" className={fill(tone)} />
                  ))}
                  {discs.map(({ x, y, radius, tone }, key) => (
                    <circle key={key} cx={x} cy={y} r={radius} className={fill(tone)} />
                  ))}
                </g>
              </g>
            </g>
          );
        })
        .reverse()}
    </svg>
  );
}
