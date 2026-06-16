import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState<{ x: number; y: number } | null>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || reduced) return;
    const rect = ref.current.getBoundingClientRect();
    setGlow({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setGlow(null)}
      className={`relative overflow-hidden rounded-2xl border border-white/[0.08] bg-surface ${className}`}
      whileHover={reduced ? {} : { y: -4, borderColor: "rgba(34,211,238,0.25)" }}
      transition={{ duration: 0.25 }}
    >
      {glow && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${glow.x}px ${glow.y}px, rgba(34,211,238,0.12), transparent 40%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}
