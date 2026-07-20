/**
 * Preloader — cinematic intro
 * ---------------------------
 * Full-screen warm-black curtain: masked display-type name reveal,
 * oversized 0→100 counter, cycling status line, and a thin accent
 * progress rule. On 100 the curtain lifts in two staggered layers
 * (an accent sliver trails the main panel), then the component
 * unmounts itself. Dispatches a "preloader:done" window event the
 * moment the exit starts so the Navbar can slide in on cue.
 * Skips instantly for reduced-motion users.
 *
 * Mount once in App: <Preloader />
 */
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const DURATION_MS = 2000;
const HOLD_MS = 300;
const EXIT_EASE = [0.76, 0, 0.24, 1] as const;

const STATUS_LINES = ["Warming up the stage", "Polishing pixels", "Almost there"];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Preloader() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(prefersReduced);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reducedMotion) setDone(true);
  }, [reducedMotion]);

  useEffect(() => {
    if (done) return;

    const start = performance.now();
    let raf = 0;
    let holdTimer = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      // ease-out so the counter slows near 100 — feels more filmic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        // brief hold at 100 before the curtain lifts
        holdTimer = window.setTimeout(() => {
          window.dispatchEvent(new Event("preloader:done"));
          setDone(true);
        }, HOLD_MS);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(holdTimer);
    };
  }, [done]);

  if (gone) return null;

  const status = STATUS_LINES[Math.min(STATUS_LINES.length - 1, Math.floor((progress / 100) * STATUS_LINES.length))];

  return (
    <AnimatePresence onExitComplete={() => setGone(true)}>
      {!done && (
        <motion.div className="fixed inset-0 z-[100]" role="status" aria-label="Loading">
          {/* trailing accent sliver — lifts just after the main panel */}
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-accent"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: EXIT_EASE, delay: 0.16 }}
          />
          {/* secondary soft layer */}
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-surface"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.75, ease: EXIT_EASE, delay: 0.07 }}
          />

          {/* main panel */}
          <motion.div
            className="absolute inset-0 flex flex-col bg-bg"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: EXIT_EASE }}
          >
            {/* center: masked name reveal */}
            <div className="flex flex-1 flex-col items-center justify-center">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                  className="font-display text-4xl md:text-6xl font-light tracking-tight text-cream"
                >
                  Samnan<span className="text-accent">.</span>
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
                  className="font-display text-4xl md:text-6xl font-light italic tracking-tight text-muted"
                >
                  Siddique
                </motion.p>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted"
              >
                Portfolio — Kathmandu / Worldwide
              </motion.p>
            </div>

            {/* bottom band: status + oversized counter */}
            <div className="flex items-end justify-between px-6 pb-6 md:px-10 md:pb-8">
              <div className="mb-2">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={status}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] text-muted"
                  >
                    {status}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="flex items-start font-display leading-none text-cream">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="text-[22vw] md:text-[11rem] font-light tabular-nums tracking-tighter"
                >
                  {progress}
                </motion.span>
                <span className="mt-3 md:mt-6 font-mono text-sm md:text-base text-accent">
                  %
                </span>
              </div>
            </div>

            {/* progress rule along the very bottom */}
            <div className="absolute inset-x-0 bottom-0 h-px bg-cream/[0.08]">
              <div
                className="h-px bg-accent transition-[width] duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
