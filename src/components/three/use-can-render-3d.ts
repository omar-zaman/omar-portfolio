import { useSyncExternalStore } from "react";

const queries = [
  "(prefers-reduced-motion: reduce)",
  "(prefers-reduced-data: reduce)",
];

/** Chromium only, so TypeScript's DOM types leave it out. */
type Connection = EventTarget & { saveData?: boolean };
const getConnection = () =>
  (navigator as Navigator & { connection?: Connection }).connection;

let webGL: boolean | undefined;

/** Three.js needs WebGL 2. The answer is kept, because the test is slow. */
function hasWebGL() {
  if (webGL === undefined) {
    try {
      const context = document.createElement("canvas").getContext("webgl2");
      webGL = context !== null;
      // Browsers allow only a few contexts at once, so give this one back.
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webGL = false;
    }
  }
  return webGL;
}

function subscribe(onChange: () => void) {
  const targets = [...queries.map((query) => matchMedia(query)), getConnection()];
  for (const target of targets) target?.addEventListener("change", onChange);
  return () => {
    for (const target of targets) target?.removeEventListener("change", onChange);
  };
}

const check = () =>
  !queries.some((query) => matchMedia(query).matches) &&
  !getConnection()?.saveData &&
  hasWebGL();
const no = () => false;

/**
 * Whether this visitor should get 3D: no reduced motion, no data saver, and
 * WebGL works. It follows changes to those settings while the page is open.
 *
 * Pass `false` until the answer matters, so page load never waits for the
 * WebGL test. The hook returns false until then.
 */
export function useCanRender3D(enabled: boolean): boolean {
  return useSyncExternalStore(subscribe, enabled ? check : no, no);
}
