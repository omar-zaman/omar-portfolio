import type { ReactNode } from "react";

/*
 * Each slab is drawn flat, 400 × 260, then tilted by one matrix. The numbers
 * below are the tilted corners, measured from the slab's back corner.
 */
const TILT = "matrix(0.8 0.3 -0.8 0.3 0 0)";
const LEFT = { x: -208, y: 78 };
const FRONT = { x: 112, y: 198 };
const RIGHT = { x: 320, y: 120 };
const THICKNESS = 16;

/** Where the first slab's back corner sits in the drawing. */
const ORIGIN = { x: 210, y: 4 };
/** Distance from one slab to the next. */
const STEP = 160;
const WIDTH = 620;
/** The first leader line is 124 units down, which is 20% of the width. */
const HEIGHT = ORIGIN.y + RIGHT.y + STEP * 4;

const bar = "fill-blue-light";
const faint = "fill-blue-light/25";
const wire = "fill-none stroke-blue-light/60";

const chart = [34, 58, 44, 76, 62, 88];
const nodes = [
  [70, 130],
  [165, 65],
  [165, 195],
  [265, 130],
  [345, 65],
  [345, 195],
];
const requests = [
  { offset: 0, width: 210 },
  { offset: 70, width: 260 },
  { offset: 30, width: 150 },
  { offset: 120, width: 210 },
  { offset: 50, width: 240 },
];
const tableRows = [0, 1, 2, 3, 4];

const slabs: { name: string; active?: boolean; details: ReactNode }[] = [
  {
    name: "interface",
    active: true,
    details: (
      <>
        <rect x="20" y="20" width="360" height="30" rx="4" className={faint} />
        <circle cx="38" cy="35" r="6" className={bar} />
        <rect x="318" y="28" width="50" height="14" rx="3" className="fill-amber" />
        {chart.map((height, i) => (
          <rect
            key={i}
            x={28 + i * 32}
            y={228 - height * 1.6}
            width="20"
            height={height * 1.6}
            rx="2"
            className={i === chart.length - 1 ? "fill-amber" : bar}
          />
        ))}
        <path d="M20 236H216" className={wire} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="244" y={78 + i * 42} width="22" height="22" rx="3" className={faint} />
            <rect x="276" y={84 + i * 42} width={i % 2 ? 72 : 98} height="10" rx="2" className={bar} />
          </g>
        ))}
      </>
    ),
  },
  {
    name: "logic",
    details: (
      <>
        <path
          d="M70 130L165 65L265 130L345 65M70 130L165 195L265 130L345 195M165 65V195"
          strokeWidth="3"
          className={wire}
        />
        {nodes.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === 3 ? 26 : 19}
            strokeWidth="3"
            className={
              i === 3 ? bar : "fill-ink-raised stroke-blue-light"
            }
          />
        ))}
      </>
    ),
  },
  {
    name: "api",
    details: requests.map(({ offset, width }, i) => (
      <g key={i}>
        <path d={`M24 ${42 + i * 44}H376`} className={wire} strokeOpacity="0.5" />
        <rect
          x={24 + offset}
          y={32 + i * 44}
          width={width}
          height="20"
          rx="3"
          className={i % 2 ? "fill-blue" : bar}
        />
      </g>
    )),
  },
  {
    name: "database",
    details: (
      <>
        <rect x="24" y="24" width="352" height="32" className={bar} />
        {tableRows.map((i) => (
          <g key={i}>
            {i % 2 === 1 && (
              <rect x="24" y={56 + i * 36} width="352" height="36" className={faint} />
            )}
            {[36, 142, 276].map((x, column) => (
              <rect
                key={x}
                x={x}
                y={69 + i * 36}
                width={column === 1 ? 104 - (i % 3) * 18 : 56}
                height="10"
                rx="2"
                className="fill-blue-light/70"
              />
            ))}
          </g>
        ))}
        <path d="M24 24H376V236H24ZM130 24V236M264 24V236" className={wire} />
      </>
    ),
  },
];

const points = (...corners: { x: number; y: number }[]) =>
  corners.map(({ x, y }) => `${x},${y}`).join(" ");
const down = ({ x, y }: { x: number; y: number }) => ({ x, y: y + THICKNESS });

/**
 * The four separated slabs from section 7 of the brief, for dark sections.
 * Decorative: the text next to it explains each layer. It is also the
 * fallback for the 3D version, so it must not depend on JavaScript.
 */
export function LayerStack({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      focusable="false"
      className={`block h-auto w-full ${className}`}
    >
      {/* Drawn from the bottom up, so each slab covers the one below it. */}
      {slabs
        .map((slab, i) => (
          <g
            key={slab.name}
            transform={`translate(${ORIGIN.x} ${ORIGIN.y + i * STEP})`}
          >
            {i < slabs.length - 1 && (
              <path
                d={[LEFT, RIGHT]
                  .map(({ x, y }) => `M${x} ${y + THICKNESS}V${y + STEP}`)
                  .join("")}
                strokeDasharray="4 6"
                className="fill-none stroke-text-inverse-muted/60"
              />
            )}
            <path
              d={`M${RIGHT.x} ${RIGHT.y}H${WIDTH - ORIGIN.x}`}
              className="hidden stroke-text-inverse-muted/40 lg:block"
            />
            <g
              strokeLinejoin="round"
              className={slab.active ? "stroke-amber" : "stroke-blue-light/50"}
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
            <g transform={TILT}>{slab.details}</g>
          </g>
        ))
        .reverse()}
    </svg>
  );
}
