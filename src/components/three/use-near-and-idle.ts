import { useEffect, useState, type RefObject } from "react";

/** How long the visitor must pause, in milliseconds. */
const PAUSE = 500;
const ACTIVITY = ["scroll", "pointerdown", "touchmove", "keydown"];

/**
 * True once the visitor has scrolled, `ref` is less than half a screen away,
 * and both the visitor and the browser are idle. Waiting for the first scroll
 * keeps the 3D code out of the page load even on tall screens. Waiting for a
 * pause matters because starting 3D freezes slow phones for a moment.
 */
export function useNearAndIdle(ref: RefObject<Element | null>) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || ready) return;

    let near = false;
    let pause: ReturnType<typeof setTimeout> | undefined;
    let idle: number | undefined;

    const cancel = () => {
      clearTimeout(pause);
      if (idle !== undefined) cancelIdleCallback(idle);
      idle = undefined;
    };
    const handlePause = () => {
      // Safari has no requestIdleCallback.
      if ("requestIdleCallback" in window) {
        idle = requestIdleCallback(() => setReady(true), { timeout: 2000 });
      } else {
        setReady(true);
      }
    };
    const restart = () => {
      cancel();
      if (near) pause = setTimeout(handlePause, PAUSE);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        restart();
      },
      { rootMargin: "50% 0px" },
    );
    const observe = () => observer.observe(element);

    // A reload can restore a scroll position before this runs.
    if (window.scrollY > 0) observe();
    else window.addEventListener("scroll", observe, { once: true, passive: true });
    for (const type of ACTIVITY) {
      window.addEventListener(type, restart, { passive: true });
    }

    return () => {
      window.removeEventListener("scroll", observe);
      for (const type of ACTIVITY) window.removeEventListener(type, restart);
      observer.disconnect();
      cancel();
    };
  }, [ref, ready]);

  return ready;
}
