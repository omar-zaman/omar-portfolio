"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMotionValueEvent, type MotionValue } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  EdgesGeometry,
  ExtrudeGeometry,
  type Group,
  type InstancedMesh,
  MathUtils,
  Object3D,
  Shape,
} from "three";
import {
  DRAWING,
  ORIGIN,
  SLAB,
  slabs,
  STEP,
  THICKNESS,
  type SlabDetails,
  type Tone,
} from "@/components/home/layer-drawing";
import { useCanvasStatus, type CanvasStatus } from "./use-canvas-status";

/*
 * The camera copies the SVG's tilt, matrix(0.8 0.3 -0.8 0.3), so the separated
 * slabs cover the SVG exactly. It is orthographic, 45° around the slabs, and
 * raised by the angle whose sine is 0.3 / 0.8.
 */
const SIN = 0.3 / 0.8;
const COS = Math.sqrt(1 - SIN * SIN);
const SCALE = 0.8 * Math.SQRT2;
const DISTANCE = 2000;
const CAMERA = {
  position: [
    (DISTANCE * COS) / Math.SQRT2,
    DISTANCE * SIN,
    (DISTANCE * COS) / Math.SQRT2,
  ] as [number, number, number],
  near: 1,
  far: DISTANCE * 2,
};

/** Turns a distance down the drawing into a height in the scene. */
const toHeight = (y: number) => y / (SCALE * COS);
const DEPTH = toHeight(THICKNESS);

/** The middle of the first slab, measured from the middle of the drawing. */
const CENTRE = {
  x: ORIGIN.x + 0.8 * (SLAB.width / 2 - SLAB.depth / 2) - DRAWING.width / 2,
  y: ORIGIN.y + 0.3 * (SLAB.width / 2 + SLAB.depth / 2) - DRAWING.height / 2,
};
const SIDEWAYS = CENTRE.x / 1.6;

const heights = slabs.map((_, i) => ({
  closed: DEPTH * (slabs.length / 2 - i),
  open: -toHeight(CENTRE.y + i * STEP),
}));

/** Opens quickly at first, so the second slab shows by the time it is active. */
const easeOut = (progress: number) => 1 - (1 - progress) ** 2;

/** How long the slabs take to leave the SVG's position after the swap. */
const INTRO_SECONDS = 0.5;

/** Reads the design tokens, so the hex values stay in globals.css. */
function readPalette() {
  const styles = getComputedStyle(document.documentElement);
  const token = (name: string) =>
    new Color(styles.getPropertyValue(`--color-${name}`).trim());
  const ink = token("ink");
  const raised = token("ink-raised");
  const light = token("blue-light");
  const mix = (amount: number) => raised.clone().lerpHSL(light, amount);
  return {
    ink,
    amber: token("amber"),
    edge: mix(0.5),
    line: mix(0.45),
    tones: {
      bar: light,
      accent: light,
      soft: mix(0.7),
      faint: mix(0.25),
      blue: token("blue"),
      raised,
    } satisfies Record<Tone, Color>,
  };
}
type Palette = ReturnType<typeof readPalette>;

/** Shared by all four slabs. */
function createGeometry() {
  const { width, depth } = SLAB;
  const radius = 8;
  const outline = new Shape()
    .moveTo(-width / 2 + radius, -depth / 2)
    .lineTo(width / 2 - radius, -depth / 2)
    .absarc(width / 2 - radius, -depth / 2 + radius, radius, -Math.PI / 2, 0)
    .lineTo(width / 2, depth / 2 - radius)
    .absarc(width / 2 - radius, depth / 2 - radius, radius, 0, Math.PI / 2)
    .lineTo(-width / 2 + radius, depth / 2)
    .absarc(-width / 2 + radius, depth / 2 - radius, radius, Math.PI / 2, Math.PI)
    .lineTo(-width / 2, -depth / 2 + radius)
    .absarc(-width / 2 + radius, -depth / 2 + radius, radius, Math.PI, Math.PI * 1.5);
  const slab = new ExtrudeGeometry(outline, {
    depth: DEPTH,
    bevelEnabled: false,
    curveSegments: 6,
  });
  // Lay it flat, with the top face at height 0.
  slab.rotateX(-Math.PI / 2).translate(0, -DEPTH, 0);

  return {
    slab,
    edges: new EdgesGeometry(slab, 30),
    // Both stand on height 0 and are 1 unit big, so a scale sets their size.
    box: new BoxGeometry(1, 1, 1).translate(0, 0.5, 0),
    disc: new CylinderGeometry(1, 1, 1, 40).translate(0, 0.5, 0),
  };
}
type Geometry = ReturnType<typeof createGeometry>;

const helper = new Object3D();

/** One instanced mesh for the bars, rows and lines, and one for the discs. */
function Details({
  details: { boxes, lines, discs },
  active,
  geometry,
  palette,
}: {
  details: SlabDetails;
  active: boolean;
  geometry: Geometry;
  palette: Palette;
}) {
  const boxMesh = useRef<InstancedMesh>(null);
  const discMesh = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const place = (mesh: InstancedMesh | null, index: number, x: number, y: number) => {
      helper.position.set(x - SLAB.width / 2, 0, y - SLAB.depth / 2);
      helper.updateMatrix();
      mesh?.setMatrixAt(index, helper.matrix);
    };

    // Different heights stop overlapping shapes from flickering.
    boxes.forEach(({ x, y, width, height, tone }, i) => {
      helper.rotation.set(0, 0, 0);
      helper.scale.set(width, tone === "faint" ? 1.5 : 4, height);
      place(boxMesh.current, i, x + width / 2, y + height / 2);
    });
    lines.forEach(([x1, y1, x2, y2], i) => {
      helper.rotation.set(0, -Math.atan2(y2 - y1, x2 - x1), 0);
      helper.scale.set(Math.hypot(x2 - x1, y2 - y1), 2.5, 2);
      place(boxMesh.current, boxes.length + i, (x1 + x2) / 2, (y1 + y2) / 2);
    });
    discs.forEach(({ x, y, radius, tone }, i) => {
      helper.rotation.set(0, 0, 0);
      helper.scale.set(radius, tone === "raised" ? 6 : 5, radius);
      place(discMesh.current, i, x, y);
    });
  }, [boxes, lines, discs]);

  useLayoutEffect(() => {
    const colorOf = (tone: Tone) =>
      tone === "accent" && active ? palette.amber : palette.tones[tone];
    boxes.forEach(({ tone }, i) => boxMesh.current?.setColorAt(i, colorOf(tone)));
    lines.forEach((_, i) =>
      boxMesh.current?.setColorAt(boxes.length + i, palette.line),
    );
    discs.forEach(({ tone }, i) => discMesh.current?.setColorAt(i, colorOf(tone)));
    for (const mesh of [boxMesh.current, discMesh.current]) {
      if (mesh?.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }, [boxes, lines, discs, active, palette]);

  return (
    <>
      <instancedMesh
        ref={boxMesh}
        args={[geometry.box, undefined, boxes.length + lines.length]}
        // The bounds would come from one unplaced box, so skip that check.
        frustumCulled={false}
      >
        <meshLambertMaterial />
      </instancedMesh>
      {discs.length > 0 && (
        <instancedMesh
          ref={discMesh}
          args={[geometry.disc, undefined, discs.length]}
          frustumCulled={false}
        >
          <meshLambertMaterial />
        </instancedMesh>
      )}
    </>
  );
}

type SceneProps = CanvasStatus & {
  /** 0 is one closed panel, 1 is four evenly separated slabs. */
  progress: MotionValue<number>;
  /** The slab with the amber edge, counted from the top. */
  active: number;
};

function Scene({ progress, active, ...status }: SceneProps) {
  useCanvasStatus(status);
  const get = useThree((state) => state.get);
  const width = useThree((state) => state.size.width);
  const groups = useRef<(Group | null)[]>([]);
  const intro = useRef(1);
  const [palette] = useState(readPalette);
  const [geometry] = useState(createGeometry);

  useEffect(
    () => () => Object.values(geometry).forEach((item) => item.dispose()),
    [geometry],
  );

  useLayoutEffect(() => {
    const { camera } = get();
    camera.zoom = (SCALE * width) / DRAWING.width;
    camera.updateProjectionMatrix();
  }, [get, width]);

  useMotionValueEvent(progress, "change", () => get().invalidate());

  useFrame(({ invalidate }, delta) => {
    // The first frame matches the separated SVG, so the swap cannot be seen.
    // The slabs then move to where the scroll position says they should be.
    const scrolled = easeOut(progress.get());
    const open = MathUtils.lerp(scrolled, 1, easeOut(intro.current));
    groups.current.forEach((group, i) => {
      const { closed, open: separated } = heights[i];
      group?.position.setY(MathUtils.lerp(closed, separated, open));
    });
    if (intro.current > 0) {
      // Capped, because the first delta includes the time before this scene.
      intro.current = Math.max(0, intro.current - Math.min(delta, 0.05) / INTRO_SECONDS);
      invalidate();
    }
  });

  return (
    <>
      <ambientLight intensity={0.55 * Math.PI} />
      <directionalLight position={[0.05, 0.85, 0.52]} intensity={0.45 * Math.PI} />
      <directionalLight position={[0.9, 0.4, 0]} intensity={0.16 * Math.PI} />
      {slabs.map((details, i) => {
        const isActive = i === active;
        return (
          <group
            key={i}
            ref={(group) => {
              groups.current[i] = group;
            }}
            position={[SIDEWAYS, heights[i].open, -SIDEWAYS]}
          >
            <mesh geometry={geometry.slab}>
              {/* An extruded shape has two materials: its faces, then its sides. */}
              <meshLambertMaterial attach="material-0" color={palette.tones.raised} />
              <meshLambertMaterial
                attach="material-1"
                color={isActive ? palette.amber : palette.ink}
              />
            </mesh>
            <lineSegments geometry={geometry.edges}>
              <lineBasicMaterial color={isActive ? palette.amber : palette.edge} />
            </lineSegments>
            <Details
              details={details}
              active={isActive}
              geometry={geometry}
              palette={palette}
            />
          </group>
        );
      })}
    </>
  );
}

/**
 * The 3D version of LayerStack. It fills its parent, which must have the same
 * shape as the SVG. Import it with next/dynamic only: it brings in Three.js.
 */
export default function LayerScene(props: SceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      orthographic
      flat
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={CAMERA}
      // By default this measures, and sets state, while the page scrolls.
      resize={{ scroll: false }}
      style={{ pointerEvents: "none" }}
    >
      <Scene {...props} />
    </Canvas>
  );
}
