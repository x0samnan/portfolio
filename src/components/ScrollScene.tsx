/**
 * ScrollScene
 * -----------
 * Fixed-position, pointer-events-none react-three-fiber canvas that sits
 * behind the page content (between the Atmosphere background layers and
 * the sections). Overall page scroll progress (hero → footer) drives:
 *   - rotation / drift of a wireframe torus-knot + icosahedron satellites
 *   - color intensity shift (dim bronze → bright amber)
 *   - a subtle camera pull-in
 *
 * Accessibility / performance:
 *   - renders nothing for prefers-reduced-motion users
 *   - renders a single static frame (frameloop="demand") on coarse pointers
 *   - DPR capped, low-opacity materials, no lights (cheap basic materials)
 */
import { memo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useMotionValueEvent, useScroll } from "framer-motion";
import * as THREE from "three";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePointerCoarse } from "../hooks/usePointerCoarse";

/** Mutable ref shared with the R3F render loop (no react re-renders). */
type MutRef<T> = { current: T };

const DIM = new THREE.Color("#6e523a"); // deep bronze
const BRIGHT = new THREE.Color("#e8a15c"); // warm amber accent
const tmpColor = new THREE.Color();

/** Central wireframe torus-knot — rotates, drifts and brightens with scroll. */
function WireKnot({
  progress,
  animated,
}: {
  progress: MutRef<number>;
  animated: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const p = progress.current;

    if (animated) {
      const t = state.clock.elapsedTime;
      mesh.rotation.x = t * 0.12 + p * 1.6;
      mesh.rotation.y = t * 0.18 + p * 2.4;
      mesh.position.x = Math.cos(t * 0.3) * 0.3;
      mesh.position.y = Math.sin(t * 0.4) * 0.25 - p * 1.2;
    } else {
      mesh.rotation.set(0.5, 0.9, 0);
      mesh.position.set(0, 0, 0);
    }
    mesh.scale.setScalar(1 + p * 0.35);

    if (matRef.current) {
      tmpColor.copy(DIM).lerp(BRIGHT, 0.25 + p * 0.75);
      matRef.current.color.copy(tmpColor);
      matRef.current.opacity = 0.14 + p * 0.2;
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1.5, 0.42, 160, 20]} />
      <meshBasicMaterial
        ref={matRef}
        wireframe
        transparent
        opacity={0.14}
        color="#6e523a"
      />
    </mesh>
  );
}

/** Small wireframe icosahedron satellite drifting around the knot. */
function WireShape({
  position,
  scale,
  drift,
  progress,
  animated,
}: {
  position: [number, number, number];
  scale: number;
  drift: number;
  progress: MutRef<number>;
  animated: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const p = progress.current;

    if (animated) {
      const t = state.clock.elapsedTime;
      mesh.rotation.x = t * 0.1 * drift + p * drift;
      mesh.rotation.y = t * 0.14 * drift + p * drift * 1.4;
      mesh.position.y =
        position[1] + Math.sin(t * 0.5 + drift) * 0.3 + p * drift * 2.0;
    }

    if (matRef.current) {
      tmpColor.copy(DIM).lerp(BRIGHT, 0.2 + p * 0.6);
      matRef.current.color.copy(tmpColor);
      matRef.current.opacity = 0.1 + p * 0.14;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale} rotation={[0.6, 0.4, 0]}>
      <icosahedronGeometry args={[1, 0]} />
      <meshBasicMaterial
        ref={matRef}
        wireframe
        transparent
        opacity={0.1}
        color="#6e523a"
      />
    </mesh>
  );
}

/** Scroll-smoothed camera pull-in. */
function CameraRig({ progress }: { progress: MutRef<number> }) {
  useFrame(({ camera }) => {
    const p = progress.current;
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      7.5 - p * 1.8,
      0.06
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      -0.2 + p * 0.8,
      0.06
    );
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export const ScrollScene = memo(function ScrollScene() {
  const reducedMotion = useReducedMotion();
  const coarse = usePointerCoarse();
  const progress = useRef(0);

  // Overall page scroll progress (0 = hero top, 1 = footer bottom).
  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });

  // Fully disabled for reduced-motion users.
  if (reducedMotion) return null;

  const animated = !coarse;

  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 pointer-events-none opacity-70"
      style={{ contain: "paint layout" }}
    >
      <Canvas
        camera={{ position: [0, -0.2, 7.5], fov: 45 }}
        dpr={coarse ? 1 : [1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop={animated ? "always" : "demand"}
        performance={{ min: 0.5 }}
      >
        <fog attach="fog" args={["#0c0a09", 7, 16]} />

        <CameraRig progress={progress} />

        <WireKnot progress={progress} animated={animated} />
        <WireShape
          position={[-3.6, 1.4, -2]}
          scale={0.9}
          drift={1}
          progress={progress}
          animated={animated}
        />
        <WireShape
          position={[3.8, -1.2, -3]}
          scale={1.2}
          drift={-1}
          progress={progress}
          animated={animated}
        />

        <Sparkles
          count={coarse ? 40 : 110}
          scale={[14, 9, 8]}
          size={2}
          speed={animated ? 0.35 : 0}
          color="#e8a15c"
          opacity={0.5}
          noise={2}
        />
      </Canvas>
    </div>
  );
});

export default ScrollScene;
