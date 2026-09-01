/**
 * Preloader — terminal boot sequence
 * ----------------------------------
 * Full-screen onyx curtain styled as a booting terminal: traffic-light
 * dots, `$ samnan --init` prompt, typed status lines, mono percentage
 * counter and a cyan progress rule. On 100 the curtain lifts in two
 * staggered layers, then the component unmounts itself. Dispatches a
 * "preloader:done" window event the moment the exit starts so the
 * Navbar can slide in on cue. Skips instantly for reduced-motion users.
 *
 * Mount once in App: <Preloader />
 */
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const DURATION_MS = 2000;
const HOLD_MS = 300;
const EXIT_EASE = [0.76, 0, 0.24, 1] as const;

const BOOT_LINES = [
  "$ samnan --init portfolio",
  "loading modules ... ok",
  "mounting core systems ... ok",
  "establishing uplink ... ok",
];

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
      // ease-out so the counter slows near 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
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

  // how many boot lines are visible at this progress
  const linesShown = Math.max(
    1,
    Math.ceil((progress / 100) * BOOT_LINES.length)
  );

  return (
    <AnimatePresence onExitComplete={() => setGone(true)}>
      {!done && (
        <motion.div className="fixed inset-0 z-[100]" role="status" aria-label="Loading">
          {/* trailing cyan sliver — lifts just after the main panel */}
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-accent"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: EXIT_EASE, delay: 0.16 }}
          />
          {/* secondary soft layer */}
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-onyx-surface"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.75, ease: EXIT_EASE, delay: 0.07 }}
          />

          {/* main panel */}
          <motion.div
            className="absolute inset-0 flex flex-col bg-onyx"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: EXIT_EASE }}
          >
            {/* faint blueprint grid */}
            <div aria-hidden className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />

            <div className="flex flex-1 flex-col items-center justify-center px-6">
              {/* boot terminal window */}
              <div className="w-full max-w-md rounded-lg border border-white/[0.08] bg-onyx-soft/80 backdrop-blur-sm overflow-hidden">
                {/* title bar */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                  <span className="ml-2 font-mono text-[10px] text-muted-dark">
                    samnan@portfolio: ~
                  </span>
                </div>

                {/* boot lines */}
                <div className="px-4 py-4 font-mono text-[11px] md:text-xs leading-relaxed min-h-[7.5rem]">
                  {BOOT_LINES.slice(0, linesShown).map((line, i) => (
                    <motion.p
                      key={line}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={
                        line.startsWith("$")
                          ? "text-white"
                          : "text-muted-dark"
                      }
                    >
                      {line.startsWith("ok") ? line : line}
                      {i === linesShown - 1 && progress < 100 && (
                        <span className="ml-1 inline-block w-2 h-3.5 bg-accent animate-blink align-middle" />
                      )}
                    </motion.p>
                  ))}
                  {progress === 100 && (
                    <p className="text-signal">system ready</p>
                  )}
                </div>
              </div>
            </div>

            {/* bottom band: status + mono counter */}
            <div className="relative flex items-end justify-between px-6 pb-6 md:px-10 md:pb-8">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-dark">
                Kathmandu / Worldwide
              </p>

              <div className="flex items-baseline font-mono leading-none text-white">
                <span className="text-[16vw] md:text-[8rem] font-medium tabular-nums tracking-tighter">
                  {String(progress).padStart(3, "0")}
                </span>
                <span className="ml-2 text-sm md:text-base text-accent">%</span>
              </div>
            </div>

            {/* progress rule along the very bottom */}
            <div className="absolute inset-x-0 bottom-0 h-px bg-white/[0.08]">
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
