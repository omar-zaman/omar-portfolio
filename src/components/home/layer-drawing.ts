/*
 * The four slabs from section 7 of the brief, as plain numbers. The SVG and
 * the 3D scene both draw from this file, so one can replace the other in place.
 *
 * Every slab is a flat 400 × 260 sheet, with x to the right and y down.
 */
export const SLAB = { width: 400, depth: 260 };

/** The slab's tilted corners, measured from its back corner. */
export const LEFT = { x: -208, y: 78 };
export const FRONT = { x: 112, y: 198 };
export const RIGHT = { x: 320, y: 120 };
export const THICKNESS = 16;
/** The SVG transform that tilts a flat slab. The corners follow from it. */
export const TILT = "matrix(0.8 0.3 -0.8 0.3 0 0)";

/** Where the first slab's back corner sits in the drawing. */
export const ORIGIN = { x: 210, y: 4 };
/** Distance from one separated slab to the next. */
export const STEP = 160;
/** The first leader line is 124 units down, which is 20% of the width. */
export const DRAWING = { width: 620, height: ORIGIN.y + RIGHT.y + STEP * 4 };

/** `accent` is amber on the active slab and blue on the others. */
export type Tone = "bar" | "accent" | "soft" | "faint" | "blue" | "raised";

export type Box = {
  x: number;
  y: number;
  width: number;
  height: number;
  tone: Tone;
};
export type Disc = { x: number; y: number; radius: number; tone: Tone };
export type Line = [x1: number, y1: number, x2: number, y2: number];
export type SlabDetails = { boxes: Box[]; lines: Line[]; discs: Disc[] };

const chart = [34, 58, 44, 76, 62, 88];
const nodes = [
  [70, 130],
  [165, 65],
  [165, 195],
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

const dashboard: SlabDetails = {
  boxes: [
    { x: 20, y: 20, width: 360, height: 30, tone: "faint" },
    { x: 318, y: 28, width: 50, height: 14, tone: "accent" },
    ...chart.map(
      (value, i): Box => ({
        x: 28 + i * 32,
        y: 228 - value * 1.6,
        width: 20,
        height: value * 1.6,
        tone: i === chart.length - 1 ? "accent" : "bar",
      }),
    ),
    ...[0, 1, 2, 3].flatMap((i): Box[] => [
      { x: 244, y: 78 + i * 42, width: 22, height: 22, tone: "faint" },
      { x: 276, y: 84 + i * 42, width: i % 2 ? 72 : 98, height: 10, tone: "bar" },
    ]),
  ],
  lines: [[20, 236, 216, 236]],
  discs: [{ x: 38, y: 35, radius: 6, tone: "bar" }],
};

const connectedNodes: SlabDetails = {
  boxes: [],
  lines: [
    [70, 130, 165, 65],
    [165, 65, 265, 130],
    [265, 130, 345, 65],
    [70, 130, 165, 195],
    [165, 195, 265, 130],
    [265, 130, 345, 195],
    [165, 65, 165, 195],
  ],
  discs: [
    // A smaller disc on top turns each node into a ring.
    ...nodes.flatMap(([x, y]): Disc[] => [
      { x, y, radius: 20.5, tone: "bar" },
      { x, y, radius: 17.5, tone: "raised" },
    ]),
    { x: 265, y: 130, radius: 27, tone: "accent" },
  ],
};

const requestBars: SlabDetails = {
  boxes: requests.map(({ offset, width }, i) => ({
    x: 24 + offset,
    y: 32 + i * 44,
    width,
    height: 20,
    tone: i === 2 ? "accent" : i % 2 ? "blue" : "bar",
  })),
  lines: requests.map((_, i) => [24, 42 + i * 44, 376, 42 + i * 44]),
  discs: [],
};

const table: SlabDetails = {
  boxes: [
    { x: 24, y: 24, width: 352, height: 32, tone: "accent" },
    ...[0, 1, 2, 3, 4].flatMap((row): Box[] => [
      ...(row % 2
        ? [{ x: 24, y: 56 + row * 36, width: 352, height: 36, tone: "faint" as const }]
        : []),
      ...[36, 142, 276].map(
        (x, column): Box => ({
          x,
          y: 69 + row * 36,
          width: column === 1 ? 104 - (row % 3) * 18 : 56,
          height: 10,
          tone: "soft",
        }),
      ),
    ]),
  ],
  lines: [
    [24, 24, 376, 24],
    [376, 24, 376, 236],
    [376, 236, 24, 236],
    [24, 236, 24, 24],
    [130, 24, 130, 236],
    [264, 24, 264, 236],
  ],
  discs: [],
};

/** From the top of the stack down, in the same order as the text. */
export const slabs = [dashboard, connectedNodes, requestBars, table];

/** How far down each slab's back corner sits when the stack is closed. */
export const closedTops = slabs.map(
  (_, i) =>
    DRAWING.height / 2 -
    (LEFT.y + RIGHT.y) / 2 -
    THICKNESS * (slabs.length / 2 - i),
);

/**
 * How far open the stack is, from 0 to 1, for a scroll position. It opens
 * quickly at first, so the second slab shows by the time it is active.
 */
export const openness = (progress: number) => 1 - (1 - progress) ** 2;
