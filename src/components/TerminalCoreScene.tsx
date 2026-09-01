/**
 * TerminalCoreScene
 * -----------------
 * Fixed-position, pointer-events-none react-three-fiber canvas behind the
 * page content. Replaces the old solar-system orbital scene.
 *
 * Concept — "Terminal Core":
 *   - a wireframe icosahedron core (cyan, low opacity), slowly rotating
 *   - data-node satellites orbiting on visible thin rings
 *   - node-to-node connection lines that flicker on/off — packets
 *   - overall page scroll progress rotates the system, shrinks the core
 *     and expands the node orbits (system "boots up" toward the footer)
 *   - sparse static star points, no nebula shader — clean onyx void
 *
 * Accessibility / performance:
 *   - renders nothing for prefers-reduced-motion users
 *   - single static frame (frameloop="demand") on coarse pointers
 *   - DPR capped, basic materials only (no lights), pauses when hidden
 */
import { memo, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMotionValueEvent, useScroll } from "framer-motion";
import * as THREE from "three";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePointerCoarse } from "../hooks/usePointerCoarse";

type MutRef<T> = { current: T };

const CYAN = new THREE.Color("#00f0ff");
const DIM = new THREE.Color("#3f3f46"); // zinc-700
const WHITE = new THREE.Color("#ffffff");
const tmpColor = new THREE.Color();

/** Node orbit specs — radius, speed, phase, tilt. */
type NodeSpec = {
  ring: number;
  radius: number;
  speed: number;
  phase: number;
  tilt: number;
  scale: number;
};

const NODES: NodeSpec[] = [
  { ring: 0, radius: 1.7, speed: 0.42, phase: 0.4, tilt: 0.35, scale: 0.055 },
  { ring: 0, radius: 1.7, speed: 0.42, phase: 3.5, tilt: 0.35, scale: 0.04 },
  { ring: 1, radius: 2.5, speed: -0.27, phase: 1.2, tilt: -0.5, scale: 0.07 },
  { ring: 1, radius: 2.5, speed: -0.27, phase: 4.4, tilt: -0.5, scale: 0.045 },
  { ring: 2, radius: 3.3, speed: 0.18, phase: 2.1, tilt: 0.9, scale: 0.06 },
  { ring: 2, radius: 3.3, speed: 0.18, phase: 5.3, tilt: 0.9, scale: 0.05 },
  { ring: 2, radius: 3.3, speed: 0.18, phase: 0.9, tilt: 0.9, scale: 0.038 },
  { ring: 1, radius: 2.5, speed: -0.27, phase: 2.8, tilt: -0.5, scale: 0.05 },
];

const RING_RADII = [1.7, 2.5, 3.3] as const;
const RING_TILTS = [0.35, -0.5, 0.9] as const;

/** Wireframe icosahedron core — rotates and breathes with scroll. */
function Core({ progress }: { progress: MutRef<number> }) {
  const meshRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    const g = meshRef.current;
    if (!g) return;
    const p = progress.current;
    const t = state.clock.elapsedTime;
    g.rotation.x = t * 0.12;
    g.rotation.y = t * 0.18 + p * 2.2;
    // core shrinks as the system "boots up"
    const s = 0.85 * (1 - p * 0.45) + 0.05 * Math.sin(t * 1.4);
    g.scale.setScalar(s);
    if (matRef.current) {
      tmpColor.copy(DIM).lerp(CYAN, 0.25 + p * 0.65);
      matRef.current.color.copy(tmpColor);
      matRef.current.opacity = 0.35 + p * 0.35;
    }
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshBasicMaterial
          ref={matRef}
          wireframe
          transparent
          opacity={0.35}
          color="#00f0ff"
        />
      </mesh>
      {/* solid inner kernel so the wireframe reads as a volume */}
      <mesh>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

/** One thin orbit ring + its satellites. */
function OrbitRing({
  radius,
  tilt,
  progress,
}: {
  radius: number;
  tilt: number;
  progress: MutRef<number>;
}) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    if (matRef.current) {
      const p = progress.current;
      tmpColor.copy(DIM).lerp(CYAN, 0.15 + p * 0.7);
      matRef.current.color.copy(tmpColor);
      matRef.current.opacity = 0.12 + p * 0.25;
    }
  });

  return (
    <mesh rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.006, 8, 140]} />
      <meshBasicMaterial ref={matRef} transparent opacity={0.12} color="#00f0ff" />
    </mesh>
  );
}

/** Data-node satellite — small glowing sphere on its ring. */
function DataNode({
  spec,
  progress,
  animated,
  positionRef,
}: {
  spec: NodeSpec;
  progress: MutRef<number>;
  animated: boolean;
  positionRef: THREE.Vector3;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const p = progress.current;
    const r = spec.radius * (1 + p * 0.22); // orbits expand as you scroll
    const a = animated
      ? state.clock.elapsedTime * spec.speed + spec.phase + p * spec.speed * 5
      : spec.phase;
    // position in the ring plane (torus lies in XZ, then tilted)
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const tilt = spec.tilt;
    const y = Math.sin(tilt) * -x;
    positionRef.set(x, y, z);
    mesh.position.copy(positionRef);
    mesh.scale.setScalar(spec.scale * (1 + p * 0.5));

    if (matRef.current) {
      tmpColor.copy(CYAN).lerp(WHITE, 0.2);
      matRef.current.color.copy(tmpColor);
      matRef.current.opacity = 0.55 + p * 0.45;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshBasicMaterial ref={matRef} transparent opacity={0.6} color="#00f0ff" />
    </mesh>
  );
}

/**
 * Packet lines — connections between the nodes that flicker on/off,
 * like data packets hopping through the network.
 */
function PacketLines({
  progress,
  animated,
  nodePositions,
}: {
  progress: MutRef<number>;
  animated: boolean;
  nodePositions: THREE.Vector3[];
}) {
  // Built imperatively — avoids the <line> SVG-intrinsic clash in R3F/TS.
  const { lineObj, geo, mat, pairs, positions } = useMemo(() => {
    const pairs = [
      [0, 2],
      [2, 4],
      [1, 3],
      [3, 5],
      [4, 6],
      [0, 7],
      [5, 2],
      [6, 1],
    ] as const;
    const positions = new Float32Array(pairs.length * 6);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({
      transparent: true,
      opacity: 0.1,
      color: new THREE.Color("#00f0ff"),
    });
    const lineObj = new THREE.LineSegments(geo, mat);
    lineObj.frustumCulled = false;
    return { lineObj, geo, mat, pairs, positions };
  }, []);

  useEffect(() => () => {
    geo.dispose();
    mat.dispose();
  }, [geo, mat]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = progress.current;

    // write current endpoints
    for (let i = 0; i < pairs.length; i++) {
      const [a, b] = pairs[i];
      const pa = nodePositions[a];
      const pb = nodePositions[b];
      positions[i * 6] = pa.x;
      positions[i * 6 + 1] = pa.y;
      positions[i * 6 + 2] = pa.z;
      positions[i * 6 + 3] = pb.x;
      positions[i * 6 + 4] = pb.y;
      positions[i * 6 + 5] = pb.z;
    }
    geo.attributes.position.needsUpdate = true;

    // flicker: pairs pulse on different phases — packets hopping
    let vis = 0;
    for (let i = 0; i < pairs.length; i++) {
      vis = Math.max(
        vis,
        animated ? 0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.7) : 0.5
      );
    }
    mat.opacity = (0.05 + 0.16 * vis) * (0.4 + p * 0.6);
  });

  return <primitive object={lineObj} />;
}

/** Sparse static star points — cheap dots, no shader nebula. */
function VoidDots({ count }: { count: number }) {
  const geoRef = useRef<THREE.BufferGeometry>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 4;
    }
    return arr;
  }, [count]);

  return (
    <points>
      <bufferGeometry ref={geoRef}>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#52525b"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

/** Whole system drift + camera rig. */
function SystemRig({
  progress,
  animated,
}: {
  progress: MutRef<number>;
  animated: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const nodePositions = useMemo(
    () => NODES.map(() => new THREE.Vector3()),
    []
  );

  useFrame(({ camera, clock }) => {
    const g = groupRef.current;
    if (!g) return;
    const p = progress.current;
    if (animated) {
      const t = clock.elapsedTime;
      g.rotation.z = Math.sin(t * 0.1) * 0.06;
      g.position.x = Math.cos(t * 0.18) * 0.2;
      g.position.y = Math.sin(t * 0.23) * 0.16 - p * 0.9;
    }
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7.5 - p * 1.6, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -0.1 + p * 0.7, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <Core progress={progress} />
      {RING_RADII.map((r, i) => (
        <OrbitRing key={r} radius={r} tilt={RING_TILTS[i]} progress={progress} />
      ))}
      {NODES.map((spec, i) => (
        <DataNode
          key={i}
          spec={spec}
          progress={progress}
          animated={animated}
          positionRef={nodePositions[i]}
        />
      ))}
      <PacketLines
        progress={progress}
        animated={animated}
        nodePositions={nodePositions}
      />
      <VoidDots count={90} />
    </group>
  );
}

export const TerminalCoreScene = memo(function TerminalCoreScene() {
  const reducedMotion = useReducedMotion();
  const coarse = usePointerCoarse();
  const progress = useRef(0);

  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });

  if (reducedMotion) return null;

  const animated = !coarse;

  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 pointer-events-none opacity-70"
      style={{ contain: "paint layout" }}
    >
      <Canvas
        camera={{ position: [0, -0.1, 7.5], fov: 45 }}
        dpr={coarse ? 1 : [1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop={animated ? "always" : "demand"}
        performance={{ min: 0.5 }}
      >
        <fog attach="fog" args={["#030303", 8, 18]} />
        <SystemRig progress={progress} animated={animated} />
      </Canvas>
    </div>
  );
});

export default TerminalCoreScene;
