import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { usePointerCoarse } from "../hooks/usePointerCoarse";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** RGB triplet for the spotlight + sheen, e.g. "232,161,92". */
  spotlightColor?: string;
  /**
   * Adds a second, tighter border-level glow that tracks the pointer
   * (on top of the default ambient spotlight). Default false.
   */
  sheen?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "232,161,92",
  sheen = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const coarse = usePointerCoarse();
  const disabled = reduced || coarse;

  // Pointer position as motion values — no re-render per mousemove.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}px ${my}px, rgba(${spotlightColor},0.12), transparent 40%)`;
  const sheenRing = useMotionTemplate`radial-gradient(220px circle at ${mx}px ${my}px, rgba(${spotlightColor},0.22), transparent 60%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  const showGlow = hovered && !disabled;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden rounded-2xl border border-white/[0.08] bg-surface ${className}`}
      whileHover={reduced ? {} : { y: -4, borderColor: `rgba(${spotlightColor},0.3)` }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px"
        style={{ background: spotlight }}
        animate={{ opacity: showGlow ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      {sheen && (
        <motion.div
          className="pointer-events-none absolute -inset-px"
          style={{ background: sheenRing }}
          animate={{ opacity: showGlow ? 1 : 0 }}
          transition={{ duration: 0.35 }}
        />
      )}
      {children}
    </motion.div>
  );
}
