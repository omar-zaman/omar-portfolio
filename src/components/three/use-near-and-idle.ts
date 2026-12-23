import { useEffect, useState, type RefObject } from "react";

/**
 * True once the visitor has scrolled, `ref` is less than half a screen away,
 * and the browser is idle. Waiting for the first scroll keeps the 3D code out
 * of the page load even on tall screens.
 */
export function useNearAndIdle(ref: RefObject<Element | null>) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let cancelIdle = () => {};
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Safari has no requestIdleCallback.
        if ("requestIdleCallback" in window) {
          const id = requestIdleCallback(() => setReady(true), { timeout: 2000 });
          cancelIdle = () => cancelIdleCallback(id);
        } else {
          const id = setTimeout(() => setReady(true), 200);
          cancelIdle = () => clearTimeout(id);
        }
      },
      { rootMargin: "50% 0px" },
    );
    const observe = () => observer.observe(element);

    // A reload can restore a scroll position before this runs.
    if (window.scrollY > 0) observe();
    else window.addEventListener("scroll", observe, { once: true, passive: true });

    return () => {
      window.removeEventListener("scroll", observe);
      observer.disconnect();
      cancelIdle();
    };
  }, [ref]);

  return ready;
}
