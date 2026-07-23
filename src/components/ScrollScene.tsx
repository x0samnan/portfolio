/**
 * ScrollScene
 * -----------
 * Fixed-position, pointer-events-none react-three-fiber canvas that sits
 * behind the page content (between the Atmosphere background layers and
 * the sections). Overall page scroll progress (hero → footer) drives:
 *   - rotation / drift of a tilted orbital ring system + planet satellites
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

const DIM = new THREE.Color("#1e293b"); // deep slate
const BRIGHT = new THREE.Color("#00f2fe"); // electric cyan accent
const VIOLET = new THREE.Color("#7928ca"); // electric violet accent
const tmpColor = new THREE.Color();

const RING_RADII = [1.6, 2.3, 3.1] as const;

type PlanetSpec = {
  ring: number;
  speed: number;
  phase: number;
  scale: number;
};

const PLANETS: PlanetSpec[] = [
  { ring: 0, speed: 0.5, phase: 0.4, scale: 0.09 },
  { ring: 1, speed: -0.32, phase: 2.2, scale: 0.14 },
  { ring: 2, speed: 0.2, phase: 4.4, scale: 0.11 },
];

/** Thin orbital ring — brightens with scroll. */
function OrbitRing({
  radius,
  progress,
}: {
  radius: number;
  progress: MutRef<number>;
}) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    if (matRef.current) {
      const p = progress.current;
      tmpColor.copy(DIM).lerp(BRIGHT, 0.2 + p * 0.7);
      matRef.current.color.copy(tmpColor);
      matRef.current.opacity = 0.15 + p * 0.22;
    }
  });

  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.009, 8, 160]} />
      <meshBasicMaterial
        ref={matRef}
        transparent
        opacity={0.15}
        color="#00f2fe"
      />
    </mesh>
  );
}

/** Small planet satellite orbiting its ring. */
function Planet({
  spec,
  progress,
  animated,
}: {
  spec: PlanetSpec;
  progress: MutRef<number>;
  animated: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const p = progress.current;
    const r = RING_RADII[spec.ring];
    const a = animated
      ? state.clock.elapsedTime * spec.speed + spec.phase + p * spec.speed * 4
      : spec.phase;
    mesh.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    mesh.scale.setScalar(spec.scale * (1 + p * 0.4));

    if (matRef.current) {
      tmpColor.copy(VIOLET).lerp(BRIGHT, 0.45 + p * 0.55);
      matRef.current.color.copy(tmpColor);
      matRef.current.opacity = 0.65 + p * 0.35;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 20, 20]} />
      <meshBasicMaterial ref={matRef} transparent opacity={0.65} color="#00f2fe" />
    </mesh>
  );
}

/** The whole tilted orbital system — drifts and rotates with time + scroll. */
function OrbitalSystem({
  progress,
  animated,
}: {
  progress: MutRef<number>;
  animated: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    const p = progress.current;
    if (animated) {
      const t = state.clock.elapsedTime;
      g.rotation.z = t * 0.05 + p * 1.1;
      g.position.x = Math.cos(t * 0.25) * 0.25;
      g.position.y = Math.sin(t * 0.35) * 0.2 - p * 1.1;
    } else {
      g.position.set(0, 0, 0);
    }
    g.scale.setScalar(0.9 + p * 0.3);
  });

  return (
    <group ref={groupRef} rotation={[0.62, 0, 0.18]}>
      {RING_RADII.map((r) => (
        <OrbitRing key={r} radius={r} progress={progress} />
      ))}
      {PLANETS.map((spec, i) => (
        <Planet key={i} spec={spec} progress={progress} animated={animated} />
      ))}
      {/* glowing cyan/violet core star at the center */}
      <mesh>
        <sphereGeometry args={[0.34, 24, 24]} />
        <meshBasicMaterial color="#00f2fe" transparent opacity={0.6} />
      </mesh>
    </group>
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
      className="fixed inset-0 -z-10 pointer-events-none opacity-80"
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
        <fog attach="fog" args={["#07090e", 7, 16]} />

        <CameraRig progress={progress} />

        <OrbitalSystem progress={progress} animated={animated} />

        {/* Starfields: Cyan + Violet layers */}
        <Sparkles
          count={coarse ? 40 : 120}
          scale={[14, 9, 8]}
          size={2.2}
          speed={animated ? 0.35 : 0}
          color="#00f2fe"
          opacity={0.6}
          noise={2}
        />
        <Sparkles
          count={coarse ? 30 : 90}
          scale={[16, 10, 9]}
          size={1.8}
          speed={animated ? 0.2 : 0}
          color="#7928ca"
          opacity={0.5}
          noise={3}
        />
      </Canvas>
    </div>
  );
});

export default ScrollScene;
