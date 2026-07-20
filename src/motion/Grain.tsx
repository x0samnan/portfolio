/**
 * Grain — animated film-grain overlay
 * -----------------------------------
 * Fixed, pointer-events-none SVG-noise layer that adds subtle cinematic
 * texture over the whole page. Uses the `animate-grain` keyframes from
 * tailwind.config. Frozen (static noise) for reduced-motion users.
 *
 * Usage: mount once in App — <Grain />
 * Optional: <Grain opacity={0.04} />
 */
import { useReducedMotion } from "../hooks/useReducedMotion";

interface GrainProps {
  /** Overlay opacity, 0–1. Defaults to 0.05. */
  opacity?: number;
}

const NOISE_SVG =
  "data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

export function Grain({ opacity = 0.05 }: GrainProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      <div
        className={`absolute -inset-[100%] ${reducedMotion ? "" : "animate-grain"}`}
        style={{
          backgroundImage: `url("${NOISE_SVG}")`,
          backgroundRepeat: "repeat",
          opacity,
        }}
      />
    </div>
  );
}

export default Grain;
