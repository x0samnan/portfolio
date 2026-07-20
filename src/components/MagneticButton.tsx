/**
 * MagneticButton — magnetic hover wrapper
 * ---------------------------------------
 * Wraps a link or button and makes it gently gravitate toward the
 * pointer with a spring, snapping back on leave. Renders an <a> when
 * `href` is provided, otherwise a <button>. Skips the effect for
 * reduced-motion users and coarse pointers (renders plain element).
 *
 * Optional `sheen` adds a soft radial highlight that follows the
 * pointer across the surface on hover (adds overflow-hidden).
 *
 * Usage:
 *   <MagneticButton href="mailto:samnan@everlabsglobal.com">Email me</MagneticButton>
 *   <MagneticButton onClick={() => ...} strength={0.4}>Menu</MagneticButton>
 *   <MagneticButton href="/resume.pdf" sheen>Download CV</MagneticButton>
 */
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePointerCoarse } from "../hooks/usePointerCoarse";

interface MagneticButtonProps {
  children: ReactNode;
  /** Renders an anchor when provided. */
  href?: string;
  /** Click handler (button mode; anchors may use it too). */
  onClick?: () => void;
  /** Pull strength 0–1. Default 0.35. */
  strength?: number;
  /** Soft pointer-tracking highlight on hover. Default false. */
  sheen?: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  className?: string;
}

const MAGNETIC_SPRING = { stiffness: 160, damping: 15, mass: 0.28 };

export default function MagneticButton({
  children,
  href,
  onClick,
  strength = 0.35,
  sheen = false,
  target,
  rel,
  ariaLabel,
  className = "",
}: MagneticButtonProps) {
  const reducedMotion = useReducedMotion();
  const coarsePointer = usePointerCoarse();
  const ref = useRef<HTMLElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, MAGNETIC_SPRING);
  const springY = useSpring(y, MAGNETIC_SPRING);

  // Sheen: pointer-local radial highlight (motion values, no re-renders).
  const sheenX = useMotionValue(0);
  const sheenY = useMotionValue(0);
  const sheenBackground = useMotionTemplate`radial-gradient(140px circle at ${sheenX}px ${sheenY}px, rgba(232, 161, 92, 0.18), transparent 70%)`;
  const [sheenVisible, setSheenVisible] = useState(false);

  const magnetic = !reducedMotion && !coarsePointer;
  const showSheen = sheen && magnetic;

  const handleMove = (e: MouseEvent) => {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
    if (showSheen) {
      sheenX.set(e.clientX - rect.left);
      sheenY.set(e.clientY - rect.top);
    }
  };

  const handleEnter = () => {
    if (showSheen) setSheenVisible(true);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
    if (showSheen) setSheenVisible(false);
  };

  const Tag = href ? motion.a : motion.button;

  return (
    <Tag
      ref={ref as never}
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={magnetic ? { x: springX, y: springY } : undefined}
      className={`inline-block ${showSheen ? "relative overflow-hidden" : ""} ${className}`}
    >
      {showSheen && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ background: sheenBackground }}
          animate={{ opacity: sheenVisible ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
      {children}
    </Tag>
  );
}
