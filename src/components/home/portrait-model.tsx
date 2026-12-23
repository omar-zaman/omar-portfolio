"use client";

import { useInView } from "motion/react";
import dynamic from "next/dynamic";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { CanvasBoundary } from "@/components/three/canvas-boundary";
import type { ModelConfig } from "@/components/three/model-portrait";
import { useCanRender3D } from "@/components/three/use-can-render-3d";
import { useNearAndIdle } from "@/components/three/use-near-and-idle";
import { PortraitFrame } from "./portrait-frame";

/** Rendering this is what downloads Three.js and the model. */
const ModelPortrait = dynamic(
  () => import("@/components/three/model-portrait"),
  { ssr: false },
);

const fade = "transition-opacity duration-500 ease-out";

/**
 * Shows the photo, then fades to the model once it is drawn. The photo sets
 * the size and keeps its alt text, so only the picture changes. It stays if
 * the visitor should not get 3D, or if anything about the model fails.
 */
export function PortraitModel({
  children,
  ...model
}: ModelConfig & { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const able = useCanRender3D(useNearAndIdle(ref));
  const onScreen = useInView(ref);
  /** Stays true, so the greeting plays once and is not missed. */
  const seen = useInView(ref, { amount: 0.5, once: true });

  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const fail = useCallback(() => setFailed(true), []);
  const show3D = able && !failed;
  const showModel = show3D && ready;

  return (
    <PortraitFrame frontRef={ref}>
      <div className={`${fade} ${showModel ? "opacity-0" : ""}`}>{children}</div>
      {show3D && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${fade} ${showModel ? "" : "opacity-0"}`}
        >
          <CanvasBoundary onError={fail}>
            <ModelPortrait
              {...model}
              onScreen={onScreen}
              greet={seen}
              onReadyChange={setReady}
              onContextLost={fail}
            />
          </CanvasBoundary>
        </div>
      )}
    </PortraitFrame>
  );
}
