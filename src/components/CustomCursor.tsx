import { memo, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePointerCoarse } from "../hooks/usePointerCoarse";
import { useReducedMotion } from "../hooks/useReducedMotion";

const MAGNETIC_ELEMENT_STRENGTH = 0.25;
const CURSOR_MAGNETIC_RADIUS = 90;
const CURSOR_MAGNETIC_STRENGTH = 0.35;
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, .magnetic, [data-magnetic], [data-cursor]';

const CURSOR_SPRING = { stiffness: 500, damping: 28, mass: 0.5 };
const TRAIL_SPRING = { stiffness: 120, damping: 18, mass: 0.7 };
const HOVER_SPRING = { type: "spring" as const, stiffness: 400, damping: 20 };
const RING_SPRING = { type: "spring" as const, stiffness: 250, damping: 22 };

export const CustomCursor = memo(function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const coarse = usePointerCoarse();

  const [hovered, setHovered] = useState(false);
  const [clicking, setClicking] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, CURSOR_SPRING);
  const springY = useSpring(cursorY, CURSOR_SPRING);
  // Subtle trailing dot that lags behind the main cursor.
  const trailX = useSpring(cursorX, TRAIL_SPRING);
  const trailY = useSpring(cursorY, TRAIL_SPRING);

  const magneticTarget = useRef<HTMLElement | null>(null);
  const hoverTarget = useRef<HTMLElement | null>(null);

  const rafId = useRef<number | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const magneticOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || coarse) return;

    document.body.classList.add("custom-cursor-active");

    const scheduleUpdate = () => {
      if (rafId.current != null) return;
      rafId.current = requestAnimationFrame(() => {
        rafId.current = null;
        cursorX.set(targetPos.current.x);
        cursorY.set(targetPos.current.y);

        if (magneticTarget.current) {
          magneticTarget.current.style.transform = `translate(${magneticOffset.current.x}px, ${magneticOffset.current.y}px)`;
          magneticTarget.current.style.transition = "transform 0.1s ease-out";
        }
      });
    };

    const getMagneticPosition = (event: MouseEvent) => {
      if (!hoverTarget.current) return { x: event.clientX, y: event.clientY };

      const rect = hoverTarget.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - event.clientX;
      const dy = cy - event.clientY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const strength = Math.max(
        0,
        Math.min(1, 1 - distance / CURSOR_MAGNETIC_RADIUS)
      );

      return {
        x: event.clientX + dx * strength * CURSOR_MAGNETIC_STRENGTH,
        y: event.clientY + dy * strength * CURSOR_MAGNETIC_STRENGTH,
      };
    };

    const handleMove = (event: MouseEvent) => {
      const pos = getMagneticPosition(event);
      targetPos.current = pos;

      if (magneticTarget.current) {
        const rect = magneticTarget.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        magneticOffset.current = {
          x: (event.clientX - cx) * MAGNETIC_ELEMENT_STRENGTH,
          y: (event.clientY - cy) * MAGNETIC_ELEMENT_STRENGTH,
        };
      }

      scheduleUpdate();
    };

    const handleOver = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest(
        INTERACTIVE_SELECTOR
      ) as HTMLElement | null;
      if (!target) return;

      hoverTarget.current = target;
      setHovered(true);

      if (
        target.classList.contains("magnetic") ||
        target.hasAttribute("data-magnetic")
      ) {
        magneticTarget.current = target;
      }
    };

    const handleOut = (event: MouseEvent) => {
      const related = event.relatedTarget as HTMLElement | null;
      if (related && related.closest(INTERACTIVE_SELECTOR)) return;

      hoverTarget.current = null;
      setHovered(false);

      if (magneticTarget.current) {
        magneticTarget.current.style.transform = "";
        magneticTarget.current.style.transition = "transform 0.25s ease-out";
        magneticTarget.current = null;
      }
    };

    const handleDown = () => setClicking(true);
    const handleUp = () => setClicking(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseout", handleOut, { passive: true });
    window.addEventListener("mousedown", handleDown, { passive: true });
    window.addEventListener("mouseup", handleUp, { passive: true });

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      if (rafId.current != null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [reducedMotion, coarse, cursorX, cursorY]);

  if (reducedMotion || coarse) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[100] pointer-events-none mix-blend-difference will-change-transform"
        style={{ x: springX, y: springY }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(0,242,254,0.8)]"
          animate={{
            scale: hovered ? 2.2 : 1,
            opacity: clicking ? 0.7 : 1,
          }}
          transition={HOVER_SPRING}
        />
      </motion.div>

      {/* Trailing dot — lags behind with a looser spring */}
      <motion.div
        className="fixed top-0 left-0 z-[98] pointer-events-none will-change-transform"
        style={{ x: trailX, y: trailY }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400/60 shadow-[0_0_8px_rgba(0,242,254,0.5)]"
          animate={{
            scale: hovered ? 0.6 : 1,
            opacity: hovered ? 0.4 : 0.8,
          }}
          transition={RING_SPRING}
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 z-[99] pointer-events-none will-change-transform"
        style={{ x: springX, y: springY }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-cyan-400/50 shadow-[0_0_20px_rgba(0,242,254,0.3)]"
          animate={{
            scale: hovered ? 1.6 : 1,
            opacity: hovered ? 0.6 : 0,
          }}
          transition={RING_SPRING}
        />
      </motion.div>
    </>
  );
});
