import { memo, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ORBS = [
  { size: 320, top: "10%", left: "-5%", color: "rgba(232,161,92,0.16)" },
  { size: 240, top: "55%", left: "60%", color: "rgba(212,163,115,0.12)" },
  { size: 180, top: "20%", left: "75%", color: "rgba(232,161,92,0.10)" },
];

const orbTransition = (i: number) => ({
  duration: 10 + i * 2.5,
  repeat: Infinity,
  ease: "easeInOut" as const,
});

interface FloatingOrbsProps {
  className?: string;
}

export const FloatingOrbs = memo(function FloatingOrbs({
  className = "",
}: FloatingOrbsProps) {
  const reduced = useReducedMotion();
  const orbs = useMemo(() => ORBS, []);

  if (reduced) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ contain: "paint layout" }}
    >
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-[90px]"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            background: orb.color,
            willChange: "transform, opacity",
          }}
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={orbTransition(i)}
        />
      ))}
    </div>
  );
});
