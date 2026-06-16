import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { memo, useRef, useMemo } from "react";
import * as THREE from "three";

interface HeroSceneProps {
  reducedMotion?: boolean;
}

const Scene = memo(function Scene({
  reducedMotion = false,
}: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.x = t * 0.08;
      groupRef.current.rotation.y = t * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.15;
      ringRef.current.rotation.x = Math.sin(t * 0.2) * 0.2;
    }
  });

  const accent = useMemo(() => new THREE.Color("#22d3ee"), []);

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 6]} intensity={1.5} color={accent} />
      <pointLight position={[-6, -4, -4]} intensity={0.8} color="#ffffff" />

      {/* Outer wireframe lattice */}
      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={reducedMotion ? 0 : 0.8}
        floatIntensity={reducedMotion ? 0 : 0.6}
      >
        <mesh scale={1.75}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
      </Float>

      {/* Distorted core */}
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={reducedMotion ? 0 : 0.4}
        floatIntensity={reducedMotion ? 0 : 0.8}
      >
        <mesh scale={1.05}>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial
            color="#050505"
            emissive="#22d3ee"
            emissiveIntensity={0.18}
            distort={0.45}
            speed={reducedMotion ? 0 : 2.5}
            roughness={0.15}
            metalness={0.85}
          />
        </mesh>
      </Float>

      {/* Rotating ring */}
      <mesh ref={ringRef} scale={2.4} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[1, 0.035, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
      </mesh>
    </group>
  );
});

const HeroScene = memo(function HeroScene({
  reducedMotion = false,
}: HeroSceneProps) {
  return (
    <div
      className="w-full h-full"
      style={{ willChange: "transform", contain: "paint layout" }}
    >
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reducedMotion ? "demand" : "always"}
        performance={{ min: 0.5 }}
      >
        <Scene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
});

export default HeroScene;
