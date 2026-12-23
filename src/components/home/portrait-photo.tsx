"use client";

import {
  useMotionTemplate,
  useMotionValueEvent,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { FINE_POINTER } from "@/lib/use-media-query";
import { PortraitFrame } from "./portrait-frame";

const MAX_DEGREES = 4;
/** How far the frame behind turns, compared with the photo. */
const BACK = 0.6;
/** Enough damping to settle without swinging past the target. */
const SPRING = { stiffness: 150, damping: 26 };

const canTilt = () =>
  matchMedia(FINE_POINTER).matches &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Turns the photo to face the pointer. */
export function PortraitPhoto({ children }: { children: ReactNode }) {
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const backX = useTransform(rotateX, (degrees) => degrees * BACK);
  const backY = useTransform(rotateY, (degrees) => degrees * BACK);
  const front = useMotionTemplate`perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const back = useMotionTemplate`perspective(900px) rotateX(${backX}deg) rotateY(${backY}deg)`;

  // Written straight to the elements. A <motion.div> would do the same, but
  // adds its gesture and layout code to the first page load.
  useMotionValueEvent(front, "change", (transform) => {
    if (frontRef.current) frontRef.current.style.transform = transform;
  });
  useMotionValueEvent(back, "change", (transform) => {
    if (backRef.current) backRef.current.style.transform = transform;
  });

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !canTilt()) return;
    const box = event.currentTarget.getBoundingClientRect();
    // From -1 to 1 on each axis, measured from the middle.
    const x = ((event.clientX - box.left) / box.width) * 2 - 1;
    const y = ((event.clientY - box.top) / box.height) * 2 - 1;
    // Keeps the total at 4 degrees in the corners too.
    const degrees = MAX_DEGREES / Math.max(1, Math.hypot(x, y));
    rotateX.set(-y * degrees);
    rotateY.set(x * degrees);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <PortraitFrame
      backRef={backRef}
      frontRef={frontRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
    >
      {children}
    </PortraitFrame>
  );
}
