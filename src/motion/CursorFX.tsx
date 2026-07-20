/**
 * CursorFX — custom cursor
 * ------------------------
 * Warm amber dot + trailing ring. The dot tracks the pointer directly;
 * the ring follows with a spring (framer-motion). The ring scales up and
 * shows a contextual label when hovering interactive elements
 * (a, button, [role="button"], [data-cursor]). An element can set
 * data-cursor="view" | "drag" | "link" (or any string) to control the
 * label; data-cursor with no value just scales the ring.
 *
 * Hidden entirely on coarse pointers and for reduced-motion users.
 * Renderless overlay: mount once in App — <CursorFX />
 */
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePointerCoarse } from "../hooks/usePointerCoarse";

const INTERACTIVE_SELECTOR = "a, button, [role='button'], [data-cursor]";

export function CursorFX() {
  const reducedMotion = useReducedMotion();
  const coarsePointer = usePointerCoarse();

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 350, damping: 32, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 350, damping: 32, mass: 0.6 });

  useEffect(() => {
    if (reducedMotion || coarsePointer) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(INTERACTIVE_SELECTOR) as HTMLElement | null;
      if (target) {
        setHovering(true);
        setLabel(target.dataset.cursor || null);
      } else {
        setHovering(false);
        setLabel(null);
      }
    };

    const onLeave = () => {
      setVisible(false);
      setHovering(false);
      setLabel(null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      root.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion, coarsePointer, dotX, dotY, visible]);

  if (reducedMotion || coarsePointer) return null;

  return (
    <>
      {/* Center dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-accent mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
      />
      {/* Trailing ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full border border-accent/60"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: label ? 72 : hovering ? 52 : 32,
          height: label ? 72 : hovering ? 52 : 32,
          opacity: visible ? 1 : 0,
          backgroundColor: hovering ? "rgba(232, 161, 92, 0.08)" : "rgba(232, 161, 92, 0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {label && (
          <span className="select-none text-[10px] font-medium uppercase tracking-[0.15em] text-accent">
            {label}
          </span>
        )}
      </motion.div>
    </>
  );
}

export default CursorFX;
