/**
 * SmoothScroll (lenis)
 * --------------------
 * Wraps the app in a Lenis smooth-scroll instance and syncs it with
 * GSAP ScrollTrigger (lenis scroll events drive ScrollTrigger.update,
 * gsap.ticker drives lenis.raf). Automatically disabled for users who
 * prefer reduced motion. Renderless — just wraps children.
 *
 * Usage: <SmoothScroll>{children}</SmoothScroll>
 */
import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Expose globally so Navbar/Footer can use lenis.scrollTo for anchors
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, [reducedMotion]);

  return <>{children}</>;
}

export default SmoothScroll;
