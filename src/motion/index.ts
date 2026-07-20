/**
 * src/motion — shared motion shell exports
 * ----------------------------------------
 * Other builders should import from here:
 *
 *   import { SmoothScroll, CursorFX, Grain, Reveal } from "../motion";
 *
 * - SmoothScroll : lenis smooth scrolling + GSAP ScrollTrigger sync (App-level)
 * - CursorFX     : custom dot + trailing-ring cursor w/ hover labels (App-level)
 * - Grain        : animated film-grain overlay (mounted via Atmosphere)
 * - Reveal       : scroll-reveal wrapper — variants: "blur-fade" (default),
 *                  "mask-up", "scale-in", "fade" + direction/delay/y props
 *
 * Scroll-linked helpers live in hooks:
 *   import { useScrollProgress, useParallax } from "../hooks/useScrollProgress";
 *
 * Marquee styles live in tailwind keyframes: use the shared
 * <Marquee /> component in components/Marquee.tsx, or the
 * `animate-marquee` / `animate-marquee-reverse` classes directly.
 */
export { SmoothScroll } from "./SmoothScroll";
export { CursorFX } from "./CursorFX";
export { Grain } from "./Grain";
export { Reveal } from "./Reveal";
export type { RevealProps, RevealVariant, RevealDirection } from "./Reveal";
