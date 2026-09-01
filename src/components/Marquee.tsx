/**
 * Marquee — infinite marquee strip
 * --------------------------------
 * Seamless horizontal marquee for text strips, skill lists, or accent
 * dividers. Content is repeated enough to always overflow the container
 * and translated with the `animate-marquee` keyframes (see
 * tailwind.config.js), so the loop is seamless at any viewport width.
 * Respects reduced motion.
 *
 * Usage:
 *   <Marquee items={["React", "TypeScript", "Three.js"]} />
 *   <Marquee duration={40} reverse separator="/" items={[...]} />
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
  /** Separator glyph between items. Default "/". */
  separator?: string;
  /** Pause animation on hover. Default false. */
  pauseOnHover?: boolean;
  className?: string;
}

/** Repeat the items until there are enough to overflow any viewport. */
function fillItems(items: string[]): string[] {
  const out = [...items];
  // ~6 repeats covers ultra-wide screens for typical short lists
  while (out.length < items.length * 6) out.push(...items);
  return out;
}

export default function Marquee({
  items,
  children,
  duration = 30,
  reverse = false,
  separator = "/",
  pauseOnHover = false,
  className = "",
}: MarqueeProps) {
  const row =
    children === undefined ? (
      fillItems(items ?? []).map((item, i) => (
        <span key={i} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap">{item}</span>
          <span className="mx-6 text-accent/60" aria-hidden>
            {separator}
          </span>
        </span>
      ))
    ) : (
      children
    );

  return (
    <div
      className={`group flex overflow-hidden ${className}`}
      aria-hidden={children === undefined}
    >
      <div
        className={`flex w-max shrink-0 items-center ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{row}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {row}
        </div>
      </div>
    </div>
  );
}
