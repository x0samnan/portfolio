/**
 * Marquee — infinite marquee strip
 * --------------------------------
 * Seamless horizontal marquee for text strips, skill lists, or accent
 * dividers. Duplicates its content and translates it with the
 * `animate-marquee` keyframes (see tailwind.config.js), so the loop is
 * seamless. Pauses on hover by default; respects reduced motion.
 *
 * Usage:
 *   <Marquee items={["React", "TypeScript", "Three.js"]} />
 *   <Marquee duration={40} reverse separator="✦" items={[...]} />
 *   <Marquee>…custom children…</Marquee>
 */
import type { ReactNode } from "react";

interface MarqueeProps {
  /** Strings to render; ignored when children are provided. */
  items?: string[];
  /** Custom content instead of items. */
  children?: ReactNode;
  /** Loop duration in seconds. Default 30 (lower = faster). */
  duration?: number;
  /** Scroll right-to-left instead of left-to-right. */
  reverse?: boolean;
  /** Separator glyph between items. Default "•". */
  separator?: string;
  /** Pause animation on hover. Default true. */
  pauseOnHover?: boolean;
  className?: string;
}

export default function Marquee({
  items,
  children,
  duration = 30,
  reverse = false,
  separator = "•",
  pauseOnHover = true,
  className = "",
}: MarqueeProps) {
  const content = children ?? (
    <>
      {(items ?? []).map((item, i) => (
        <span key={i} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap">{item}</span>
          <span className="mx-6 text-accent/60" aria-hidden>
            {separator}
          </span>
        </span>
      ))}
    </>
  );

  return (
    <div
      className={`group flex overflow-hidden ${className}`}
      aria-hidden={children === undefined}
    >
      <div
        className={`flex shrink-0 items-center ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{content}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {content}
        </div>
      </div>
    </div>
  );
}
