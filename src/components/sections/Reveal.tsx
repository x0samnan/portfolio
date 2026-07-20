import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

type SectionRevealVariant = "blur-fade" | "fade" | "scale-in" | "mask-up";
type SectionRevealDirection = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  /** Motion variant. Default "blur-fade" (identical to previous behavior). */
  variant?: SectionRevealVariant;
  /** Offset direction for blur-fade / fade. Default "up". */
  direction?: SectionRevealDirection;
  /** Animation duration in seconds. Default 0.75. */
  duration?: number;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Signature entrance: blur + fade + rise on scroll into view.
 * Falls back to a static render when reduced motion is preferred.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  once = true,
  variant = "blur-fade",
  direction = "up",
  duration = 0.75,
}: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const transition = { duration, delay, ease: EASE };

  if (variant === "mask-up") {
    return (
      <div className={className} style={{ overflow: "hidden" }}>
        <motion.div
          className="will-change-transform"
          initial={{ y: "110%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once, margin: "-80px" }}
          transition={transition}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  const offset = (() => {
    switch (direction) {
      case "down":
        return { x: 0, y: -y };
      case "left":
        return { x: y, y: 0 };
      case "right":
        return { x: -y, y: 0 };
      case "none":
        return { x: 0, y: 0 };
      case "up":
      default:
        return { x: 0, y };
    }
  })();

  const initial =
    variant === "scale-in"
      ? { opacity: 0, scale: 0.92, filter: "blur(8px)" }
      : variant === "fade"
        ? { opacity: 0, x: offset.x, y: offset.y }
        : { opacity: 0, x: offset.x, y: offset.y, filter: "blur(10px)" };

  const animate =
    variant === "scale-in"
      ? { opacity: 1, scale: 1, filter: "blur(0px)" }
      : { opacity: 1, x: 0, y: 0, filter: "blur(0px)" };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once, margin: "-80px" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
