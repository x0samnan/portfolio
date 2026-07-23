import { memo, useEffect, useRef } from "react";
import { usePointerCoarse } from "../hooks/usePointerCoarse";

interface CosmicSceneProps {
  reducedMotion?: boolean;
}

/** Mutable refs shared with the render loop (no react re-renders). */
type MutRef<T> = { current: T };

const PALETTE = {
  cyan: [0, 242, 254] as const,        // Electric Cyan #00f2fe
  violet: [121, 40, 202] as const,     // Electric Violet #7928ca
  lime: [56, 239, 125] as const,       // Neon Lime #38ef7d
  white: [248, 250, 252] as const,     // Bright white
  ice: [186, 230, 253] as const,       // Cyan ice #bae6fd
  quasar: [192, 132, 252] as const,    // Fuchsia glow
};

const rgba = (c: readonly [number, number, number], a: number) =>
  `rgba(${c[0]},${c[1]},${c[2]},${a})`;

type Star = {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  cool: boolean;
};

type DiskParticle = {
  angle: number;
  radius: number; // 0..1 normalized between inner/outer disk edge
  size: number;
  heat: number;
};

type SpiralArmDot = { angle: number; dist: number; size: number; arm: number };

type Comet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
};

const rng = (min: number, max: number) => min + Math.random() * (max - min);

/** Disk inclination — how flat the accretion disk appears. */
const INCLINE = 0.38;

function drawScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  pointer: MutRef<{ x: number; y: number }>,
  stars: Star[],
  disk: DiskParticle[],
  spiral: SpiralArmDot[],
  comets: Comet[],
  spawnComet: () => void,
  animated: boolean
) {
  ctx.clearRect(0, 0, w, h);

  const px = animated ? pointer.current.x : 0;
  const py = animated ? pointer.current.y : 0;
  const cx = w * 0.5 + px * 14;
  const cy = h * 0.52 + py * 10;
  const holeR = Math.min(w, h) * 0.105;
  const rIn = holeR * 1.45;
  const rOut = holeR * 3.4;

  // --- Starfield (slight counter-parallax for depth) ---
  for (const s of stars) {
    const twinkle = animated
      ? 0.35 + 0.65 * Math.abs(Math.sin(t * s.speed + s.phase))
      : 0.6;
    const sx = s.x * w - px * 6 * s.r;
    const sy = s.y * h - py * 4 * s.r;
    ctx.fillStyle = rgba(s.cool ? PALETTE.ice : PALETTE.white, 0.75 * twinkle);
    ctx.beginPath();
    ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- Background spiral galaxy (upper-left, faint) ---
  const gx = w * 0.15 - px * 10;
  const gy = h * 0.2 - py * 8;
  const gScale = Math.min(w, h) * 0.16;
  const gRot = animated ? t * 0.03 : 0.6;
  for (const d of spiral) {
    const a = d.angle + gRot;
    const x = gx + Math.cos(a) * d.dist * gScale;
    const y = gy + Math.sin(a) * d.dist * gScale * 0.55;
    const fade = 1 - d.dist;
    ctx.fillStyle = rgba(PALETTE.ice, 0.16 * fade);
    ctx.beginPath();
    ctx.arc(x, y, d.size, 0, Math.PI * 2);
    ctx.fill();
  }
  // galactic core
  const coreGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gScale * 0.22);
  coreGrad.addColorStop(0, rgba(PALETTE.cyan, 0.25));
  coreGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(gx, gy, gScale * 0.22, 0, Math.PI * 2);
  ctx.fill();

  // --- Quasar (right side, bright distant beacon with jets + spikes) ---
  const qx = w * 0.86 - px * 18;
  const qy = h * 0.28 - py * 14;
  const pulse = animated ? 0.8 + 0.2 * Math.sin(t * 1.4) : 1;
  const qGlow = ctx.createRadialGradient(qx, qy, 0, qx, qy, 26 * pulse);
  qGlow.addColorStop(0, rgba(PALETTE.white, 0.85));
  qGlow.addColorStop(0.25, rgba(PALETTE.quasar, 0.4));
  qGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = qGlow;
  ctx.beginPath();
  ctx.arc(qx, qy, 26 * pulse, 0, Math.PI * 2);
  ctx.fill();
  // relativistic jet
  const jet = ctx.createLinearGradient(qx, qy - 60, qx, qy + 60);
  jet.addColorStop(0, "rgba(0,0,0,0)");
  jet.addColorStop(0.5, rgba(PALETTE.cyan, 0.4 * pulse));
  jet.addColorStop(1, "rgba(0,0,0,0)");
  ctx.strokeStyle = jet;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(qx, qy - 60);
  ctx.lineTo(qx, qy + 60);
  ctx.stroke();
  // diffraction spike
  const spike = ctx.createLinearGradient(qx - 40, qy, qx + 40, qy);
  spike.addColorStop(0, "rgba(0,0,0,0)");
  spike.addColorStop(0.5, rgba(PALETTE.white, 0.3 * pulse));
  spike.addColorStop(1, "rgba(0,0,0,0)");
  ctx.strokeStyle = spike;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(qx - 40, qy);
  ctx.lineTo(qx + 40, qy);
  ctx.stroke();

  // --- Accretion disk: far half (behind the hole) ---
  ctx.globalCompositeOperation = "lighter";
  const project = (p: DiskParticle, angle: number) => {
    const r = rIn + p.radius * (rOut - rIn);
    return {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r * INCLINE,
      z: Math.sin(angle),
      r,
    };
  };
  const drawParticle = (p: DiskParticle, far: boolean) => {
    const a = p.angle;
    const pos = project(p, a);
    if (far ? pos.z >= 0 : pos.z < 0) return;
    // Keplerian-ish streak: inner particles move faster
    const streak = 0.55 / (0.35 + p.radius);
    const prev = project(p, a - streak * 0.12);
    const heat = p.heat;
    const col =
      heat > 0.66 ? PALETTE.cyan : heat > 0.33 ? PALETTE.violet : PALETTE.lime;
    const alpha = (0.15 + heat * 0.55) * (far ? 0.55 : 0.95);
    ctx.strokeStyle = rgba(col, alpha);
    ctx.lineWidth = p.size;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };
  for (const p of disk) drawParticle(p, true);

  // ambient disk glow
  const diskGlow = ctx.createRadialGradient(cx, cy, holeR, cx, cy, rOut);
  diskGlow.addColorStop(0, rgba(PALETTE.cyan, 0.2));
  diskGlow.addColorStop(0.5, rgba(PALETTE.violet, 0.08));
  diskGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = diskGlow;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rOut, rOut * INCLINE, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  // --- Event horizon + photon ring ---
  // gravitational glow behind the horizon
  const halo = ctx.createRadialGradient(cx, cy, holeR * 0.8, cx, cy, holeR * 2.6);
  halo.addColorStop(0, rgba(PALETTE.violet, 0.4));
  halo.addColorStop(0.45, rgba(PALETTE.cyan, 0.18));
  halo.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, holeR * 2.6, 0, Math.PI * 2);
  ctx.fill();

  // the black hole itself
  ctx.fillStyle = "#04060a";
  ctx.beginPath();
  ctx.arc(cx, cy, holeR, 0, Math.PI * 2);
  ctx.fill();

  // photon ring
  ctx.strokeStyle = rgba(PALETTE.cyan, 0.95);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, holeR * 1.08, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = rgba(PALETTE.violet, 0.35);
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, holeR * 1.16, 0, Math.PI * 2);
  ctx.stroke();

  // --- Accretion disk: near half (in front of the hole) ---
  ctx.globalCompositeOperation = "lighter";
  for (const p of disk) drawParticle(p, false);
  ctx.globalCompositeOperation = "source-over";

  // --- Comets ---
  if (animated && Math.random() < 0.004 && comets.length < 3) spawnComet();
  for (let i = comets.length - 1; i >= 0; i--) {
    const c = comets[i];
    if (animated) {
      c.x += c.vx;
      c.y += c.vy;
      c.life -= 1;
    }
    if (c.life <= 0 || c.x < -80 || c.x > w + 80 || c.y > h + 80) {
      if (animated) comets.splice(i, 1);
      continue;
    }
    const fade = Math.min(1, c.life / (c.maxLife * 0.4));
    const tailX = c.x - c.vx * 16;
    const tailY = c.y - c.vy * 16;
    const tail = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
    tail.addColorStop(0, rgba(PALETTE.white, 0.9 * fade));
    tail.addColorStop(0.3, rgba(PALETTE.cyan, 0.4 * fade));
    tail.addColorStop(1, "rgba(0,0,0,0)");
    ctx.strokeStyle = tail;
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
    // glowing head
    const head = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 5);
    head.addColorStop(0, rgba(PALETTE.white, 0.9 * fade));
    head.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = head;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

const CosmicScene = memo(function CosmicScene({
  reducedMotion = false,
}: CosmicSceneProps) {
  const coarse = usePointerCoarse();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const animated = !reducedMotion;
    const starCount = coarse ? 110 : 200;
    const diskCount = coarse ? 140 : 260;
    const spiralCount = coarse ? 120 : 220;

    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: rng(0.4, 1.4),
      phase: rng(0, Math.PI * 2),
      speed: rng(0.4, 1.6),
      cool: Math.random() > 0.6,
    }));

    const disk: DiskParticle[] = Array.from({ length: diskCount }, () => {
      const radius = Math.pow(Math.random(), 0.7); // denser toward inner edge
      return {
        angle: rng(0, Math.PI * 2),
        radius,
        size: rng(0.5, 1.8),
        heat: 1 - radius,
      };
    });

    const spiral: SpiralArmDot[] = Array.from({ length: spiralCount }, () => {
      const arm = Math.floor(Math.random() * 2);
      const dist = Math.pow(Math.random(), 0.8);
      return {
        angle: arm * Math.PI + dist * 4.6 + rng(-0.22, 0.22),
        dist,
        size: rng(0.4, 1.2),
        arm,
      };
    });

    const comets: Comet[] = [];
    const spawnComet = () => {
      const fromLeft = Math.random() > 0.5;
      const speed = rng(3.2, 6);
      const angle = rng(Math.PI * 0.12, Math.PI * 0.3);
      comets.push({
        x: fromLeft ? rng(-40, canvas.width * 0.4) : rng(canvas.width * 0.6, canvas.width + 40),
        y: rng(-30, canvas.height * 0.25),
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
        vy: Math.sin(angle) * speed,
        life: 160,
        maxLife: 160,
      });
    };

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.75);
    const redrawStatic = () =>
      drawScene(ctx, w, h, 0, pointer, stars, disk, spiral, comets, spawnComet, false);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!animated) redrawStatic();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // Pause the loop when offscreen.
    let inView = true;
    const io = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), {
      threshold: 0.02,
    });
    io.observe(wrap);

    // Pointer parallax.
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    if (!coarse && animated) {
      window.addEventListener("mousemove", onMove, { passive: true });
    }

    let raf = 0;
    let last = performance.now();
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!inView || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (now - start) / 1000;

      // Keplerian-ish orbit: inner particles sweep faster.
      for (const p of disk) {
        p.angle += (0.9 / (0.3 + p.radius)) * dt * 0.55;
      }
      // Smooth pointer toward target.
      drawScene(ctx, w, h, t, pointer, stars, disk, spiral, comets, spawnComet, true);
    };

    if (animated) {
      raf = requestAnimationFrame(frame);
    } else {
      redrawStatic();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("mousemove", onMove);
    };
  }, [reducedMotion, coarse]);

  return (
    <div
      ref={wrapRef}
      className="w-full h-full"
      style={{ contain: "paint layout" }}
      aria-hidden
    >
      <canvas ref={canvasRef} className="block" />
    </div>
  );
});

export default CosmicScene;
