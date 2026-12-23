import { useCallback, useSyncExternalStore } from "react";

/** False on the server and during hydration, then the real answer. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** A mouse or trackpad, not a finger. */
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
