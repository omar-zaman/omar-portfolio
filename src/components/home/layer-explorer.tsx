"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import dynamic from "next/dynamic";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { CanvasBoundary } from "@/components/three/canvas-boundary";
import { useCanRender3D } from "@/components/three/use-can-render-3d";
import { useNearAndIdle } from "@/components/three/use-near-and-idle";
import { useMediaQuery } from "@/lib/use-media-query";
import { openness } from "./layer-drawing";
import { LayerStack } from "./layer-stack";

/** Rendering this is what downloads Three.js. */
const LayerScene = dynamic(() => import("@/components/three/layer-scene"), {
  ssr: false,
});

/** The same condition as the `pinned` variant in globals.css. */
const PINNED =
  "(prefers-reduced-motion: no-preference) and (((width < 64rem) and (height >= 30rem)) or ((width >= 64rem) and (height >= 40rem)))";
/** Tailwind's `lg`, where the drawing sits beside the text. */
const WIDE = "(width >= 64rem)";

/**
 * The drawing and text of the "One screen, four layers" section. Scrolling
 * separates the slabs and moves the emphasis from one text to the next.
 *
 * On wide screens the whole section stays in place while the page scrolls. On
 * phones only the drawing does, and the text passes below it. With reduced
 * motion, or when the window is too short, nothing is pinned.
 */
export function LayerExplorer({
  intro,
  items,
}: {
  /** The heading and introduction. */
  intro: ReactNode;
  items: { name: string; text: string }[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const drawingRef = useRef<HTMLDivElement>(null);
  const pinned = useMediaQuery(PINNED);
  const wide = useMediaQuery(WIDE);

  const { scrollYProgress } = useScroll({
    target: wide ? trackRef : stageRef,
    // 64px is --header-height, where the pinned part stops.
    offset: ["start 64px", "end end"],
  });

  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = Math.min(items.length - 1, Math.floor(progress * items.length));
    if (next !== active) setActive(next);
    drawingRef.current?.style.setProperty("--scrolled", `${openness(progress)}`);
  });

  const near = useNearAndIdle(drawingRef);
  const able = useCanRender3D(near && pinned);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const fail = useCallback(() => setFailed(true), []);
  const show3D = able && !failed;

  return (
    <div ref={trackRef} className="pinned:lg:h-[200svh]">
      {/*
       * 7 of the 12 page columns including their gap, so the lines reach the
       * text. When pinned, the drawing is sized to fit the window's height.
       */}
      <div className="lg:grid lg:grid-cols-[calc((100%+clamp(0.75rem,2vw,1.5rem))*7/12)_1fr] pinned:lg:sticky pinned:lg:top-(--header-height) pinned:lg:min-h-[calc(100svh-var(--header-height))] pinned:lg:grid-cols-[min(42rem,42vw,(100svh-var(--header-height)-11rem)/1.032)_1fr] pinned:lg:content-center">
        <div className="lg:col-start-2 lg:pb-12 pinned:lg:pb-5">{intro}</div>
        <div ref={stageRef} className="lg:contents">
          {/*
           * On wide screens the drawing moves up by 20% of its width. Each line
           * in it then meets the top border of the matching text block.
           */}
          <div className="mt-10 max-w-xl lg:col-start-1 lg:row-start-2 lg:-mt-[20%] lg:max-w-none pinned:max-lg:sticky pinned:max-lg:top-(--header-height) pinned:max-lg:z-1 pinned:max-lg:mt-4 pinned:max-lg:h-[42svh] pinned:max-lg:max-w-none pinned:max-lg:bg-ink pinned:max-lg:py-4">
            <div
              ref={drawingRef}
              aria-hidden="true"
              className="relative aspect-620/764 [--open:1] pinned:[--open:var(--scrolled,0)] pinned:noscript:[--open:1] pinned:max-lg:mx-auto pinned:max-lg:h-full"
            >
              <LayerStack
                active={pinned ? active : 0}
                className={show3D && ready ? "invisible" : ""}
              />
              {show3D && (
                <div className="absolute inset-0">
                  <CanvasBoundary onError={fail}>
                    <LayerScene
                      progress={scrollYProgress}
                      active={active}
                      onReadyChange={setReady}
                      onContextLost={fail}
                    />
                  </CanvasBoundary>
                </div>
              )}
            </div>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:row-start-2 lg:grid-cols-1 lg:grid-rows-4 lg:gap-0 pinned:grid-cols-1 pinned:gap-0">
            {items.map(({ name, text }, i) => (
              <li
                key={name}
                data-active={i === active || undefined}
                className="group border-t border-(--tone-muted)/40 pt-4 transition-colors duration-300 ease-out lg:pb-3 pinned:data-active:border-amber pinned:max-lg:min-h-[min(28svh,14rem)] pinned:lg:pt-3 pinned:lg:pb-0"
              >
                <h3 className="transition-colors duration-300 ease-out pinned:text-(--tone-muted) pinned:group-data-active:text-text-inverse pinned:lg:text-h4">
                  {name}
                </h3>
                <p className="mt-1 max-w-copy text-(--tone-muted) transition-colors duration-300 ease-out pinned:group-data-active:text-text-inverse">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
