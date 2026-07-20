/**
 * Reveal — scroll reveal with optional variants
 * ---------------------------------------------
 * Shared staggered scroll-reveal wrapper for other builders. Default
 * behavior is unchanged: blur + fade + upward translate on entering the
 * viewport, static content under reduced motion.
 *
 * Variants (opt-in via `variant`):
 *   "blur-fade" (default) — blur + fade + directional offset
 *   "mask-up"             — content slides up from behind an overflow mask
 *   "scale-in"            — soft scale + blur settle
 *   "fade"                — opacity only
 *
 * Usage:
 *   <Reveal>…content…</Reveal>
 *   <Reveal delay={0.15} y={32} duration={0.9}>…</Reveal>
 *   <Reveal as="h2" variant="mask-up" className="…">…</Reveal>
 *   <Reveal variant="blur-fade" direction="left">…</Reveal>
 */
import { motion, type Variants } from "framer-motion";
import type { ComponentType, CSSProperties, ElementType, ReactNode } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export type RevealVariant = "blur-fade" | "mask-up" | "scale-in" | "fade";
export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export interface RevealProps {
  children: ReactNode;
  /** Extra delay in seconds before the reveal starts. */
  delay?: number;
  /** Initial vertical offset in px (used by blur-fade up/down). Default 40. */
  y?: number;
  /** Animation duration in seconds. Default 0.8. */
  duration?: number;
  /** Trigger only once (default true). */
  once?: boolean;
  /** Amount of viewport that must be visible before triggering (0–1). Default 0.2. */
  amount?: number;
  /** Element type to render. Default "div". */
  as?: ElementType;
  /** Motion variant. Default "blur-fade" (identical to previous behavior). */
  variant?: RevealVariant;
  /** Offset direction for blur-fade / fade. Default "up". */
  direction?: RevealDirection;
  className?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function directionOffset(direction: RevealDirection, y: number) {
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
}

type StaticTagProps = {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

const asStaticTag = (tag: ElementType) =>
  tag as ComponentType<StaticTagProps>;

export function Reveal({
  children,
  delay = 0,
  y = 40,
  duration = 0.8,
  once = true,
  amount = 0.2,
  as = "div",
  variant = "blur-fade",
  direction = "up",
  className,
}: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    const StaticTag = asStaticTag(as);
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const transition = { duration, delay, ease: EASE };

  // Mask-up: content rises from behind an overflow-hidden mask.
  if (variant === "mask-up") {
    const MaskTag = asStaticTag(as);
    return (
      <MaskTag
        className={className}
        style={{ overflow: "hidden" } as CSSProperties}
      >
        <motion.span
          className="block will-change-transform"
          initial={{ y: "110%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once, amount }}
          transition={transition}
        >
          {children}
        </motion.span>
      </MaskTag>
    );
  }

  const Tag = motion(as);
  const offset = directionOffset(direction, y);

  const hidden =
    variant === "scale-in"
      ? { opacity: 0, scale: 0.92, filter: "blur(8px)" }
      : variant === "fade"
        ? { opacity: 0, x: offset.x, y: offset.y }
        : { opacity: 0, x: offset.x, y: offset.y, filter: "blur(12px)" };

  const visible =
    variant === "scale-in"
      ? { opacity: 1, scale: 1, filter: "blur(0px)", transition }
      : variant === "fade"
        ? { opacity: 1, x: 0, y: 0, transition }
        : { opacity: 1, x: 0, y: 0, filter: "blur(0px)", transition };

  const variants: Variants = { hidden, visible };

  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
