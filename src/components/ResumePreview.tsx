import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { Expand } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePointerCoarse } from "../hooks/usePointerCoarse";

interface ResumePreviewProps {
  url: string;
}

export function ResumePreview({ url }: ResumePreviewProps) {
  const reduced = useReducedMotion();
  const coarse = usePointerCoarse();
  const interactive = !reduced && !coarse;
  const ref = useRef<HTMLDivElement>(null);
  const imageUrl = `${import.meta.env.BASE_URL}resume.jpg`;

  // Pointer position (0–1) with spring smoothing for the 3D tilt
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 140, damping: 16, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 140, damping: 16, mass: 0.4 });

  const rotateX = useTransform(sy, [0, 1], [9, -9]);
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  // Paper shadow shifts opposite the tilt so the card feels afloat
  const shadowX = useTransform(sx, [0, 1], [16, -16]);
  const shadowY = useTransform(sy, [0, 1], [20, -20]);
  // Warm glare that follows the pointer
  const glareX = useTransform(sx, [0, 1], [20, 80]);
  const glareY = useTransform(sy, [0, 1], [15, 85]);
  const glare = useMotionTemplate`radial-gradient(480px circle at ${glareX}% ${glareY}%, rgba(232,161,92,0.16), transparent 60%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      className="relative w-full max-w-2xl mx-auto"
      style={{ transformPerspective: 1400 }}
      initial={
        reduced
          ? false
          : { opacity: 0, y: 90, rotateX: 22, filter: "blur(10px)" }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Floating paper shadow — breathes and counters the tilt */}
      <motion.div
        aria-hidden
        className="absolute inset-x-8 -bottom-8 h-24 rounded-[50%] bg-black/70 blur-2xl"
        style={interactive ? { x: shadowX, y: shadowY } : undefined}
        animate={
          reduced
            ? undefined
            : { scaleX: [1, 1.06, 1], opacity: [0.5, 0.36, 0.5] }
        }
        transition={
          reduced
            ? undefined
            : { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* 3D tilt stage */}
      <div style={{ perspective: 1200 }} className="relative">
        <motion.div
          ref={ref}
          onMouseMove={handleMove}
          onMouseLeave={reset}
          style={
            interactive
              ? { rotateX, rotateY, transformStyle: "preserve-3d" }
              : undefined
          }
          className="relative"
        >
          {/* Faux stacked pages behind the card for paper depth */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-2xl bg-surface border border-white/[0.06] -rotate-2 translate-y-2 scale-[0.98]"
          />
          <div
            aria-hidden
            className="absolute inset-0 rounded-2xl bg-bg-soft border border-white/[0.04] rotate-[1.2deg] translate-y-3.5 scale-[0.96]"
          />

          <button
            type="button"
            onClick={() => window.open(url, "_blank")}
            aria-label="Open full resume PDF in a new tab"
            className="group relative block w-full rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/[0.12] shadow-2xl transition-colors duration-300 hover:border-accent/40"
          >
            {/* Resume image */}
            <div className="relative aspect-[1/1.294] w-full overflow-hidden">
              <img
                src={imageUrl}
                alt="Preview of Samnan Siddique's resume"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />

              {/* Shine sweep on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <span className="absolute inset-y-0 left-0 w-1/3 -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent -translate-x-[160%] transition-transform duration-[900ms] ease-out group-hover:translate-x-[420%]" />
              </span>

              {/* Spotlight sheen */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/0 via-accent/0 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Bottom vignette + CTA */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pt-16">
                <span className="text-left text-sm font-medium text-white/90">
                  Samnan Siddique — Resume
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-bg opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <Expand className="w-3.5 h-3.5" />
                  Open PDF
                </span>
              </div>
            </div>
          </button>

          {/* Pointer-tracking warm glare */}
          {interactive && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{ background: glare }}
            />
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
