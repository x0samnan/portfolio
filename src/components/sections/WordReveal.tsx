import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface WordProps {
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
  children: string;
}

function Word({ progress, range, accent, children }: WordProps) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const filter = useTransform(progress, range, ["blur(5px)", "blur(0px)"]);
  const y = useTransform(progress, range, [8, 0]);

  return (
    <motion.span
      style={{ opacity, filter, y }}
      className={`inline-block mr-[0.28em] ${
        accent ? "text-accent" : ""
      }`}
    >
      {children}
    </motion.span>
  );
}

interface WordRevealProps {
  text: string;
  className?: string;
  /** Words (exact match, case-insensitive) rendered in the accent color. */
  accentWords?: string[];
}

/**
 * Scroll-linked word-by-word reveal: words sharpen from a blurred,
 * dimmed state as the paragraph travels through the viewport.
 */
export function WordReveal({
  text,
  className = "",
  accentWords = [],
}: WordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = text.split(" ");
  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        const isAccent = accentSet.has(
          word.replace(/[^a-zA-Z0-9@.]/g, "").toLowerCase()
        );
        return (
          <Word
            key={`${word}-${i}`}
            progress={scrollYProgress}
            range={[start, end]}
            accent={isAccent}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
}
