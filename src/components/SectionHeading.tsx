/**
 * SectionHeading — animated section header
 * ----------------------------------------
 * Consistent header for every section: mono index number ("01"), an
 * eyebrow label, and a big display title with a staggered word-by-word
 * reveal, plus an accent line that draws itself in on scroll. Falls
 * back to static text under reduced motion.
 *
 * New optional props (all backward compatible — defaults match the
 * previous behavior):
 *   wordReveal   — set false to render the title as one block (default true)
 *   showLine     — set false to hide the accent rule (default true)
 *   accentWords  — words (case-insensitive) rendered in the accent color
 *
 * Usage:
 *   <SectionHeading index="01" eyebrow="About me" title="Engineer of quiet systems" />
 *   <SectionHeading index="02" eyebrow="Work" title="Experience" align="center" />
 *   <SectionHeading eyebrow="Craft" title="Built with care" accentWords={["care"]} />
 */
import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface SectionHeadingProps {
  /** Section number, e.g. "01". */
  index?: string;
  /** Small uppercase label above the title. */
  eyebrow: string;
  /** Big display title; split into words and staggered on reveal. */
  title: string;
  /** Horizontal alignment. Default "left". */
  align?: "left" | "center";
  /** Per-word mask reveal for the title. Default true. */
  wordReveal?: boolean;
  /** Draw the animated accent line under the title. Default true. */
  showLine?: boolean;
  /** Words (exact match, case-insensitive) rendered in the accent color. */
  accentWords?: string[];
  className?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SectionHeading({
  index,
  eyebrow,
  title,
  align = "left",
  wordReveal = true,
  showLine = true,
  accentWords = [],
  className = "",
}: SectionHeadingProps) {
  const reducedMotion = useReducedMotion();
  const words = title.split(" ");
  const centered = align === "center";
  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));
  const isAccent = (word: string) =>
    accentSet.has(word.replace(/[^a-zA-Z0-9@.]/g, "").toLowerCase());

  if (reducedMotion) {
    return (
      <div className={`${centered ? "text-center" : ""} ${className}`}>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
          {index ? `${index} — ` : ""}
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
          {title}
        </h2>
        {showLine && (
          <div
            className={`mt-6 h-[2px] w-28 bg-gradient-to-r from-cyan-400 via-violet-500 to-transparent ${centered ? "mx-auto" : ""}`}
          />
        )}
      </div>
    );
  }

  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400"
      >
        {index ? `${index} — ` : ""}
        {eyebrow}
      </motion.p>

      {wordReveal ? (
        <h2
          className={`mt-4 flex flex-wrap gap-x-[0.28em] overflow-hidden font-display text-4xl font-bold tracking-tight text-white md:text-6xl ${
            centered ? "justify-center" : ""
          }`}
        >
          {words.map((word, i) => (
            <span key={i} className="overflow-hidden pb-1">
              <motion.span
                className={`inline-block ${isAccent(word) ? "text-gradient-cyber" : ""}`}
                initial={{ y: "110%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08 + i * 0.06,
                  ease: EASE,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>
      ) : (
        <motion.h2
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
          className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-6xl"
        >
          {title}
        </motion.h2>
      )}

      {showLine && (
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          className={`mt-6 h-[2px] w-28 bg-gradient-to-r from-cyan-400 via-violet-500 to-transparent ${
            centered ? "mx-auto origin-center" : "origin-left"
          }`}
        />
      )}
    </div>
  );
}
