import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface SectionHeadingProps {
  /** Section number, e.g. "01" — renders as `[ 01 — KICKER ]`. */
  index?: string;
  kicker: string;
  title: ReactNode;
  className?: string;
  /**
   * Opt-in: per-word mask reveal for the title. Only applies when
   * `title` is a plain string. Default false (previous behavior).
   */
  wordReveal?: boolean;
  /**
   * Opt-in: animate the accent rule drawing in on scroll instead of
   * rendering it statically. Default false (previous behavior).
   */
  animatedLine?: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Consistent terminal-flavored section header: marker, display title, rule. */
export function SectionHeading({
  index,
  kicker,
  title,
  className = "",
  wordReveal = false,
  animatedLine = false,
}: SectionHeadingProps) {
  const reduced = useReducedMotion();
  const canWordReveal = wordReveal && typeof title === "string" && !reduced;
  const words = canWordReveal ? (title as string).split(" ") : [];

  return (
    <Reveal className={`max-w-2xl mb-16 md:mb-20 ${className}`}>
      <span className="section-marker font-mono">
        <span className="text-muted-dark">[</span>{" "}
        <span className="text-accent">{index ? `${index} — ` : ""}{kicker.toUpperCase()}</span>{" "}
        <span className="text-muted-dark">]</span>
      </span>
      {canWordReveal ? (
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6 flex flex-wrap gap-x-[0.28em] overflow-hidden">
          {words.map((word, i) => (
            <span key={i} className="overflow-hidden pb-1">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: 0.05 + i * 0.05, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>
      ) : (
        <h2 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
          {title}
        </h2>
      )}
      {animatedLine && !reduced ? (
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          className="h-px w-24 origin-left bg-gradient-to-r from-accent/80 to-transparent"
        />
      ) : (
        <div className="h-px w-24 bg-gradient-to-r from-accent/80 to-transparent" />
      )}
    </Reveal>
  );
}
