import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import type { ComponentRef } from "react";
import * as THREE from "three";
import { usePointerCoarse } from "../hooks/usePointerCoarse";

interface HeroSceneProps {
  reducedMotion?: boolean;
}

/** Mutable refs shared with the R3F render loop (no react re-renders). */
type MutRef<T> = { current: T };

const WARM = {
  fog: "#0c0a09",
  amber: "#e8a15c",
  copper: "#d4a373",
  bronze: "#b07d4f",
  ember: "#f0c08a",
} as const;

const SHARD_TINTS = ["#e8a15c", "#d4a373", "#b07d4f", "#6e523a", "#f0c08a"];

type Shard = {
  dir: THREE.Vector3;
  dist: number;
  axis: THREE.Vector3;
  spin: number;
  scale: number;
  phase: number;
};

const dummy = new THREE.Object3D();

/**
 * Instanced field of geometric shards orbiting the core.
 * Scroll progress (0 → hero pinned, 1 → hero scrolled past) drives
 * separation, upward drift, shrink and fade — the "camera pull-back" exit.
 */
function ShardField({
  count,
  progress,
  reducedMotion,
}: {
  count: number;
  progress: MutRef<number>;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  const shards = useMemo<Shard[]>(() => {
    const rng = (min: number, max: number) => min + Math.random() * (max - min);
    return Array.from({ length: count }, () => ({
      dir: new THREE.Vector3().randomDirection(),
      dist: rng(2.1, 4.4),
      axis: new THREE.Vector3().randomDirection(),
      spin: rng(0.15, 0.7) * (Math.random() > 0.5 ? 1 : -1),
      scale: rng(0.05, 0.24),
      phase: rng(0, Math.PI * 2),
    }));
  }, [count]);

  // One-time per-instance warm tinting.
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const palette = SHARD_TINTS.map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      mesh.setColorAt(i, palette[i % palette.length]);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    const p = progress.current;
    const spread = 1 + p * 1.9;

    for (let i = 0; i < shards.length; i++) {
      const s = shards[i];
      const bob = reducedMotion ? 0 : Math.sin(t * 0.6 + s.phase) * 0.12;
      dummy.position.copy(s.dir).multiplyScalar(s.dist * spread + bob);
      dummy.position.y += p * 1.4;
      const rot = reducedMotion ? s.phase : t * s.spin + s.phase;
      dummy.quaternion.setFromAxisAngle(s.axis, rot);
      dummy.scale.setScalar(s.scale * (1 - p * 0.25));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;

    if (materialRef.current) {
      materialRef.current.opacity = 1 - p * 0.55;
    }
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[
        undefined as unknown as THREE.BufferGeometry,
        undefined as unknown as THREE.Material,
        count,
      ]}
      frustumCulled={false}
    >
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        ref={materialRef}
        color="#ffffff"
        metalness={0.75}
        roughness={0.3}
        flatShading
        transparent
      />
    </instancedMesh>
  );
}

/** Central signature torus-knot — dark bronze metal with a warm ember sheen. */
function CoreKnot({
  progress,
  reducedMotion,
}: {
  progress: MutRef<number>;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    const p = progress.current;

    if (!reducedMotion) {
      mesh.rotation.x = t * 0.16 + p * 1.2;
      mesh.rotation.y = t * 0.22 + p * 2.2;
    } else {
      mesh.rotation.set(0.4, 0.8, 0);
    }
    mesh.position.y = -p * 1.8;
    mesh.scale.setScalar(1 - p * 0.2);

    if (materialRef.current) {
      materialRef.current.opacity = 1 - p * 0.7;
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1, 0.28, 180, 24]} />
      <meshStandardMaterial
        ref={materialRef}
        color="#171210"
        metalness={0.95}
        roughness={0.22}
        emissive={WARM.copper}
        emissiveIntensity={0.12}
        transparent
      />
    </mesh>
  );
}

/** Satellite orb of liquid amber — floating, slowly distorting geometry. */
function EmberOrb({
  progress,
  reducedMotion,
}: {
  progress: MutRef<number>;
  reducedMotion: boolean;
}) {
  const materialRef = useRef<ComponentRef<typeof MeshDistortMaterial>>(null);

  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.opacity = 0.85 * (1 - progress.current * 0.75);
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.5}
      floatIntensity={reducedMotion ? 0 : 1.4}
    >
      <mesh position={[-2.5, -1.35, -1.4]} scale={0.55}>
        <sphereGeometry args={[1, 48, 48]} />
        <MeshDistortMaterial
          ref={materialRef}
          color={WARM.amber}
          metalness={0.6}
          roughness={0.25}
          emissive={WARM.amber}
          emissiveIntensity={0.35}
          distort={reducedMotion ? 0.12 : 0.42}
          speed={reducedMotion ? 0 : 1.8}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

/** Warm drifting ember particles; fade + drift up as the hero scrolls out. */
function EmberSparkles({
  count,
  progress,
  reducedMotion,
}: {
  count: number;
  progress: MutRef<number>;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame(() => {
    const points = pointsRef.current;
    if (!points) return;
    const material = points.material as THREE.ShaderMaterial;
    if (material.uniforms && material.uniforms.opacity) {
      material.uniforms.opacity.value = 0.75 * (1 - progress.current * 0.8);
    }
  });

  return (
    <Sparkles
      ref={pointsRef}
      count={count}
      scale={[9, 6.5, 6]}
      position={[0, 0, -1]}
      size={2.4}
      speed={reducedMotion ? 0 : 0.35}
      color={WARM.ember}
      opacity={0.75}
    />
  );
}

/** Slow orbit of the whole composition, independent of scroll. */
function SlowOrbit({
  progress,
  reducedMotion,
  children,
}: {
  progress: MutRef<number>;
  reducedMotion: boolean;
  children: React.ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const g = groupRef.current;
    if (!g || reducedMotion) return;
    const t = state.clock.elapsedTime;
    g.rotation.y = t * 0.05 + progress.current * 0.9;
  });

  return (
    <group ref={groupRef} rotation={[0.15, 0, -0.08]}>
      {children}
    </group>
  );
}

/** Pointer-driven camera drift + scroll pull-back, smoothed with lerp. */
function CameraRig({
  pointer,
  progress,
  enabled,
}: {
  pointer: MutRef<{ x: number; y: number }>;
  progress: MutRef<number>;
  enabled: boolean;
}) {
  useFrame(({ camera }) => {
    const p = progress.current;
    const targetX = enabled ? pointer.current.x * 0.55 : 0;
    const targetY = enabled ? pointer.current.y * 0.35 : 0;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      targetY + p * 0.8,
      0.05
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      6.2 + p * 2.4,
      0.06
    );
    camera.lookAt(0, 0, 0);
  });
  return null;
}

const HeroScene = memo(function HeroScene({
  reducedMotion = false,
}: HeroSceneProps) {
  const coarse = usePointerCoarse();
  const wrapRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);

  // Hero scroll-out progress: 0 when hero top hits viewport top,
  // 1 when hero bottom leaves the viewport.
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end start"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });

  // Pause the render loop entirely when the hero is offscreen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Window-level pointer tracking (canvas sits under pointer-events-none overlay).
  useEffect(() => {
    if (coarse) return;
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [coarse]);

  const shardCount = coarse ? 26 : 64;
  const sparkCount = coarse ? 24 : 60;
  const frameloop = reducedMotion ? "demand" : inView ? "always" : "never";

  return (
    <div
      ref={wrapRef}
      className="w-full h-full"
      style={{ contain: "paint layout" }}
    >
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        dpr={coarse ? [1, 1.25] : [1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop={frameloop}
        performance={{ min: 0.5 }}
      >
        <fog attach="fog" args={[WARM.fog, 6.5, 15]} />

        {/* Warm cinematic lighting */}
        <ambientLight intensity={0.4} color="#f5e8d8" />
        <directionalLight position={[4, 6, 6]} intensity={1.6} color={WARM.amber} />
        <directionalLight
          position={[-6, -2, -4]}
          intensity={0.5}
          color={WARM.copper}
        />
        <pointLight position={[0, 2, 5]} intensity={30} color={WARM.ember} />

        <CameraRig
          pointer={pointer}
          progress={progress}
          enabled={!coarse && !reducedMotion}
        />

        <SlowOrbit progress={progress} reducedMotion={reducedMotion}>
          <CoreKnot progress={progress} reducedMotion={reducedMotion} />
          <ShardField
            count={shardCount}
            progress={progress}
            reducedMotion={reducedMotion}
          />
          <EmberOrb progress={progress} reducedMotion={reducedMotion} />
          <EmberSparkles
            count={sparkCount}
            progress={progress}
            reducedMotion={reducedMotion}
          />
        </SlowOrbit>
      </Canvas>
    </div>
  );
});

export default HeroScene;
