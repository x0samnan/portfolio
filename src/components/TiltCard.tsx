import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { usePointerCoarse } from "../hooks/usePointerCoarse";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees at the card edges. Default 9. */
  maxTilt?: number;
  /** Render the pointer-tracking glare overlay. Default true. */
  glare?: boolean;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 9,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const coarse = usePointerCoarse();
  const disabled = reduced || coarse;

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { damping: 24, stiffness: 200, mass: 0.5 };
  const sx = useSpring(x, springConfig);
  const sy = useSpring(y, springConfig);

  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);
  const glareOpacity = useTransform(
    [sx, sy],
    ([latestX, latestY]) => {
      const dx = (latestX as number) - 0.5;
      const dy = (latestY as number) - 0.5;
      return 0.08 + 0.12 * Math.sqrt(dx * dx + dy * dy);
    }
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{
          rotateX: disabled ? 0 : rotateX,
          rotateY: disabled ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full"
      >
        {children}
        {!disabled && glare && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-tr from-white/20 to-transparent"
            style={{ opacity: glareOpacity }}
          />
        )}
      </motion.div>
    </div>
  );
}
