import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

export type CanvasStatus = {
  /** True once the first frame is drawn, false when the scene is removed. */
  onReadyChange: (ready: boolean) => void;
  /** Called if the browser takes the WebGL context away. */
  onContextLost: () => void;
};

/** Tells the page when to swap its fallback for the canvas, and back. */
export function useCanvasStatus({ onReadyChange, onContextLost }: CanvasStatus) {
  const get = useThree((state) => state.get);
  const drawn = useRef(false);

  useFrame(() => {
    if (drawn.current) return;
    drawn.current = true;
    onReadyChange(true);
  });
  useEffect(() => () => onReadyChange(false), [onReadyChange]);

  useEffect(() => {
    const canvas = get().gl.domElement;
    // React Three Fiber also drops the context after it removes the canvas.
    // That is a normal clean-up, so only a canvas still on the page counts.
    const handleLost = () => {
      if (canvas.isConnected) onContextLost();
    };
    canvas.addEventListener("webglcontextlost", handleLost);
    return () => canvas.removeEventListener("webglcontextlost", handleLost);
  }, [get, onContextLost]);
}
