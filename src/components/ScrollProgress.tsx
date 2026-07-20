/**
 * ScrollProgress
 * --------------
 * Slim accent-gradient bar pinned to the top of the viewport.
 * framer-motion useScroll → spring-smoothed scaleX (GPU transform only).
 */
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-accent-soft via-accent to-[#f0c08a] shadow-glow"
      style={{ scaleX }}
    />
  );
}

export default ScrollProgress;
