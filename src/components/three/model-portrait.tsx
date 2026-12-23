"use client";

import { useAnimations, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import {
  type AnimationAction,
  type AnimationClip,
  AnimationMixer,
  Box3,
  type Group,
  LoopOnce,
  MathUtils,
  type Object3D,
  type SkinnedMesh,
  Vector3,
} from "three";
import type { Portrait } from "@/content/types";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";
import { useCanvasStatus, type CanvasStatus } from "./use-canvas-status";

export type ModelConfig = Omit<Portrait, "mode" | "photo" | "alt"> & {
  mode: Exclude<Portrait["mode"], "photo">;
};

type ModelProps = ModelConfig & {
  /** Nothing is drawn while this is false. */
  onScreen: boolean;
  /** Turns true once, when the greeting should play. */
  greet: boolean;
};

const FOV = 25;
/** The camera's distance makes the view 2 units high at the model. */
const VIEW_HEIGHT = 2;
const CAMERA = {
  fov: FOV,
  position: [0, 0, VIEW_HEIGHT / 2 / Math.tan(MathUtils.degToRad(FOV / 2))] as [
    number,
    number,
    number,
  ],
};
/** The part of the view that the model may fill. */
const FILL = 0.88;

/** The longest step of time to animate in one frame, after a pause. */
const MAX_DELTA = 0.05;

/**
 * The model's size and middle. A rigged model is often saved with its arms
 * stretched out, so it is measured in the first pose of `clip` instead.
 */
function measure(scene: Object3D, clip?: AnimationClip) {
  const mixer = new AnimationMixer(scene);
  if (clip) {
    mixer.clipAction(clip).play();
    mixer.update(0);
  }
  scene.updateMatrixWorld(true);
  scene.traverse((object) => {
    const mesh = object as SkinnedMesh;
    if (mesh.isSkinnedMesh) mesh.computeBoundingBox();
  });
  const box = new Box3().setFromObject(scene);
  mixer.stopAllAction();
  mixer.uncacheRoot(scene);
  return { size: box.getSize(new Vector3()), centre: box.getCenter(new Vector3()) };
}

/** Centres the model and fits it to the view, then applies the config. */
function Fitted({
  scene,
  pose,
  scale,
  position,
  rotationY,
}: Pick<ModelConfig, "scale" | "position" | "rotationY"> & {
  scene: Object3D;
  pose?: AnimationClip;
}) {
  const aspect = useThree(({ size }) => size.width / size.height);
  const { size, centre } = useMemo(() => measure(scene, pose), [scene, pose]);
  const turn = MathUtils.degToRad(rotationY);
  // The width as seen from the front, after the config has turned the model.
  const width =
    Math.abs(size.x * Math.cos(turn)) + Math.abs(size.z * Math.sin(turn));
  const fit =
    FILL * VIEW_HEIGHT * Math.min(1 / size.y, aspect / width);

  return (
    <group position={position} rotation-y={turn} scale={scale * fit}>
      <group position={[-centre.x, -centre.y, -centre.z]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

const MAX_YAW = MathUtils.degToRad(20);
const MAX_PITCH = MathUtils.degToRad(10);

/** Turns towards the pointer. Without a mouse it looks around by itself. */
function Turning({ onScreen, children }: { onScreen: boolean; children: ReactNode }) {
  const get = useThree((state) => state.get);
  const hasMouse = useMediaQuery(FINE_POINTER);
  const group = useRef<Group>(null);
  const target = useRef({ yaw: 0, pitch: 0 });
  const time = useRef(0);

  // Frames are drawn on demand, so ask for one after coming back into view.
  useEffect(() => {
    if (onScreen) get().invalidate();
  }, [get, onScreen, hasMouse]);

  useEffect(() => {
    if (!hasMouse || !onScreen) return;

    function look(yaw: number, pitch: number) {
      target.current = { yaw, pitch };
      get().invalidate();
    }
    function handleMove({ clientX, clientY, pointerType }: PointerEvent) {
      if (pointerType === "touch") return;
      const box = get().gl.domElement.getBoundingClientRect();
      const x = (clientX - box.left - box.width / 2) / (innerWidth / 2);
      const y = (clientY - box.top - box.height / 2) / (innerHeight / 2);
      look(
        MathUtils.clamp(x, -1, 1) * MAX_YAW,
        MathUtils.clamp(y, -1, 1) * MAX_PITCH,
      );
    }
    const handleLeave = () => look(0, 0);

    const root = document.documentElement;
    window.addEventListener("pointermove", handleMove, { passive: true });
    root.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", handleLeave);
    };
  }, [get, hasMouse, onScreen]);

  useFrame(({ invalidate }, delta) => {
    if (!group.current) return;
    const { rotation } = group.current;
    const step = Math.min(delta, MAX_DELTA);
    if (!hasMouse) {
      time.current += step;
      // One slow look from side to side takes about 12 seconds.
      target.current = { yaw: Math.sin(time.current / 2) * MAX_YAW, pitch: 0 };
    }
    const { yaw, pitch } = target.current;
    rotation.set(
      MathUtils.damp(rotation.x, pitch, 4, step),
      MathUtils.damp(rotation.y, yaw, 4, step),
      0,
    );
    const moving = Math.abs(rotation.x - pitch) + Math.abs(rotation.y - yaw) > 0.001;
    if (!hasMouse || moving) invalidate();
  });

  return (
    <group ref={group} rotation-order="YXZ">
      {children}
    </group>
  );
}

function Bust({ model, onScreen, ...config }: ModelProps) {
  // No Draco, whose decoder comes from another server. Meshopt is built in.
  const { scene } = useGLTF(model, false, true);
  return (
    <Turning onScreen={onScreen}>
      <Fitted scene={scene} {...config} />
    </Turning>
  );
}

const FADE_SECONDS = 0.4;

function playOnce(action: AnimationAction) {
  action.reset().setLoop(LoopOnce, 1).fadeIn(FADE_SECONDS).play();
  // Holds the last pose, so there is something to fade back from.
  action.clampWhenFinished = true;
}

function Body({ model, idleClip, greetClip, greet, ...config }: ModelProps) {
  const { scene, animations } = useGLTF(model, false, true);
  const { actions, mixer } = useAnimations(animations, scene);
  const greeted = useRef(false);

  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    for (const name of [idleClip, greetClip]) {
      if (animations.some((clip) => clip.name === name)) continue;
      const names = animations.map((clip) => `"${clip.name}"`).join(", ");
      console.warn(
        `Portrait: ${model} has no animation named "${name}". It has: ${names || "none"}.`,
      );
    }
  }, [animations, model, idleClip, greetClip]);

  useEffect(() => {
    const idle = actions[idleClip];
    const greeting = actions[greetClip];
    idle?.play();

    const handleFinished = ({ action }: { action: unknown }) => {
      if (!idle || action !== greeting) return;
      greeting?.fadeOut(FADE_SECONDS);
      idle.reset().fadeIn(FADE_SECONDS).play();
    };
    mixer.addEventListener("finished", handleFinished);
    return () => mixer.removeEventListener("finished", handleFinished);
  }, [actions, mixer, idleClip, greetClip]);

  useEffect(() => {
    const greeting = actions[greetClip];
    if (!greet || greeted.current || !greeting) return;
    greeted.current = true;
    playOnce(greeting);
    actions[idleClip]?.fadeOut(FADE_SECONDS);
  }, [actions, greet, idleClip, greetClip]);

  return (
    <Fitted
      scene={scene}
      pose={animations.find((clip) => clip.name === idleClip)}
      {...config}
    />
  );
}

/** Inside Suspense with the model, so the first frame it reports has the model. */
function Status(props: CanvasStatus) {
  useCanvasStatus(props);
  return null;
}

/**
 * The 3D portrait. It fills its parent. Import it with next/dynamic only: it
 * brings in Three.js. It throws if the model cannot be loaded, so wrap it in
 * a CanvasBoundary.
 */
export default function ModelPortrait({
  onReadyChange,
  onContextLost,
  ...props
}: ModelProps & CanvasStatus) {
  const { mode, onScreen } = props;
  const Model = mode === "bust" ? Bust : Body;

  return (
    <Canvas
      aria-hidden="true"
      flat
      frameloop={!onScreen ? "never" : mode === "body" ? "always" : "demand"}
      dpr={[1, 1.5]}
      camera={CAMERA}
      // By default this measures, and sets state, while the page scrolls.
      resize={{ scroll: false }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={1.4} />
      <directionalLight position={[-2, 3, 4]} intensity={2} />
      <directionalLight position={[3, 1, 2]} intensity={0.7} />
      <Suspense fallback={null}>
        <Model {...props} />
        <Status onReadyChange={onReadyChange} onContextLost={onContextLost} />
      </Suspense>
    </Canvas>
  );
}
