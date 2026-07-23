import { OrthographicCamera } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
uniform vec2 uMouse;
varying vec2 vUv;

// Simplex noise functions
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * snoise(p);
    p *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

// One twinkling star per grid cell.
float starLayer(vec2 uv, float scale, float t) {
  vec2 gv = fract(uv * scale) - 0.5;
  vec2 id = floor(uv * scale);
  float h = hash21(id);
  vec2 offs = vec2(hash21(id + 1.3), hash21(id + 2.7)) - 0.5;
  float d = length(gv - offs * 0.7);
  float twinkle = 0.5 + 0.5 * sin(t * (0.6 + h * 2.4) + h * 6.2831);
  return smoothstep(0.06, 0.0, d) * step(0.82, h) * twinkle;
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.08;

  // Slow drifting nebula clouds
  float n1 = fbm(uv * 2.5 + vec2(t * 0.3, t * 0.2));
  float n2 = fbm(uv * 4.0 - vec2(t * 0.2, t * 0.4));
  float n3 = snoise(uv * 6.0 + t * 0.1);

  float cloud = smoothstep(0.1, 0.8, n1);
  float wisps = smoothstep(0.45, 0.75, n2);

  float mouseDist = distance(uv, uMouse);
  float mouseGlow = smoothstep(0.45, 0.0, mouseDist) * 0.18;

  // Ultra-dark obsidian void base + Electric Cyan + Violet + Lime accents
  vec3 bg = vec3(0.027, 0.035, 0.055);
  vec3 cyan = vec3(0.0, 0.949, 0.996);       // #00f2fe
  vec3 violet = vec3(0.475, 0.157, 0.792);     // #7928ca
  vec3 lime = vec3(0.220, 0.937, 0.490);       // #38ef7d

  vec3 color = bg;
  color += violet * cloud * 0.14;
  color += cyan * wisps * 0.08;
  color += lime * n3 * 0.02;
  color += cyan * mouseGlow;

  // Two parallax star layers with subtle pointer drift
  vec2 drift = vec2(t * 0.15, t * 0.05);
  float starsNear = starLayer(uv + drift * 0.02 + uMouse * 0.01, 26.0, uTime);
  float starsFar = starLayer(uv - drift * 0.01, 54.0, uTime * 0.7);
  color += cyan * starsNear * 0.65;
  color += vec3(0.85, 0.75, 1.0) * starsFar * 0.5;

  float vignette = 1.0 - smoothstep(0.4, 1.3, length(uv - 0.5) * 1.5);
  color *= 0.82 + 0.18 * vignette;

  gl_FragColor = vec4(color, 1.0);
}
`;

function ShaderPlane({ reducedMotion }: { reducedMotion: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { pointer } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    []
  );

  useFrame(({ clock }) => {
    if (reducedMotion || !materialRef.current) return;

    const elapsed = clock.getElapsedTime();
    const uniforms = materialRef.current.uniforms;
    uniforms.uTime.value = elapsed;
    uniforms.uMouse.value.x = THREE.MathUtils.lerp(
      uniforms.uMouse.value.x,
      (pointer.x + 1) * 0.5,
      0.08
    );
    uniforms.uMouse.value.y = THREE.MathUtils.lerp(
      uniforms.uMouse.value.y,
      (-pointer.y + 1) * 0.5,
      0.08
    );
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export const ShaderBackground = memo(function ShaderBackground({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  // Pause the render loop entirely while the tab is hidden.
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const frameloop = reducedMotion ? "demand" : hidden ? "never" : "always";

  return (
    <div
      className="fixed inset-0 -z-30 pointer-events-none"
      style={{ willChange: "transform" }}
    >
      <Canvas
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.5]}
        frameloop={frameloop}
        performance={{ min: 0.5 }}
      >
        <OrthographicCamera
          makeDefault
          left={-1}
          right={1}
          top={1}
          bottom={-1}
          near={0.1}
          far={1000}
          position={[0, 0, 1]}
        />
        <ShaderPlane reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
});
