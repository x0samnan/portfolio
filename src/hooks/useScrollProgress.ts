/**
 * useScrollProgress / useParallax
 * --------------------------------
 * Shared scroll-linked helpers for section builders. Both return a ref
 * to attach to the tracked element plus framer-motion MotionValues you
 * can feed into `style` or further `useTransform` calls.
 *
 * Usage:
 *   const { ref, scrollYProgress } = useScrollProgress<HTMLDivElement>();
 *   const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
 *
 *   const { ref, y } = useParallax<HTMLDivElement>(80); // gentle parallax drift
 *
 * Pair with useReducedMotion: skip applying the transforms when the
 * user prefers reduced motion.
 */
import { useRef } from "react";
import {
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from "framer-motion";

type ScrollOffset = UseScrollOptions["offset"];

const DEFAULT_OFFSET: ScrollOffset = ["start end", "end start"];

interface ScrollProgressResult<T extends HTMLElement> {
  /** Attach to the element whose scroll progress should be tracked. */
  ref: React.RefObject<T | null>;
  /** Raw 0→1 progress of the element travelling through the offset range. */
  scrollYProgress: MotionValue<number>;
  /** Spring-smoothed progress (nice for parallax / progress bars). */
  smoothProgress: MotionValue<number>;
}

export function useScrollProgress<T extends HTMLElement = HTMLDivElement>(
  offset: ScrollOffset = DEFAULT_OFFSET
): ScrollProgressResult<T> {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  return { ref, scrollYProgress, smoothProgress };
}

interface ParallaxResult<T extends HTMLElement> extends ScrollProgressResult<T> {
  /** Vertical drift: +distance when entering, -distance when leaving. */
  y: MotionValue<number>;
}

/**
 * Gentle vertical parallax for decorative layers (headings, media,
 * glows). `distance` is the total px drift at each end of the range.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  distance = 60,
  offset: ScrollOffset = DEFAULT_OFFSET
): ParallaxResult<T> {
  const result = useScrollProgress<T>(offset);
  const y = useTransform(result.smoothProgress, [0, 1], [distance, -distance]);
  return { ...result, y };
}

export default useScrollProgress;
