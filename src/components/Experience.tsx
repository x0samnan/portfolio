import { motion, type Variants } from "framer-motion";
import {
  Briefcase,
  Calendar,
  ArrowUpRight,
  Target,
  Users,
} from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePointerCoarse } from "../hooks/usePointerCoarse";
import { SectionHeading } from "./sections/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    company: "Everlabs Global",
    role: "Managing Director & Co-Founder",
    period: "Jul 2025 - Present",
    description:
      "Co-founded a tech and creative agency helping fashion startups scale into global brands. Lead engineering, automation, and creative strategy across client projects.",
    achievements: [
      { text: "Built a one-stop growth partner for fashion founders", icon: Target },
      { text: "Delivered 50+ projects spanning web, automation, and video", icon: ArrowUpRight },
      { text: "Scaled a remote-native team across engineering and creative", icon: Users },
    ],
    tech: ["Next.js", "React", "Node.js", "AI Automation", "AWS", "Tailwind CSS"],
  },
  {
    company: "Revup Agency",
    role: "Co-Founder & Head of Operations",
    period: "Jun 2023 - Jun 2025",
    description:
      "Ran operations and delivery for a remote digital agency, overseeing client projects, team workflows, and product execution.",
    achievements: [
      { text: "Co-founded and scaled agency operations for 2 years", icon: Target },
      { text: "Managed end-to-end project delivery and client relationships", icon: ArrowUpRight },
      { text: "Built systems and workflows that enabled remote async collaboration", icon: Users },
    ],
    tech: ["React", "Node.js", "MongoDB", "Firebase", "Automation Tools"],
  },
  {
    company: "Beamlab",
    role: "Full Stack Engineer Intern",
    period: "Nov 2024 - May 2025",
    description:
      "Built business solutions using React, Node.js, and AWS. Contributed to API design, frontend architecture, and cloud deployments.",
    achievements: [
      { text: "Implemented REST APIs documented in Postman collections", icon: Target },
      { text: "Migrated a WordPress site to a modern Next.js application", icon: ArrowUpRight },
      { text: "Collaborated with a team of 5 developers in an agile workflow", icon: Users },
    ],
    tech: ["React", "Node.js", "Vite", "JavaScript", "Tailwind CSS", "AWS"],
  },
  {
    company: "Shivam Group Nepal",
    role: "Full Stack Engineer",
    period: "Sep 2020 - Oct 2021",
    description:
      "Developed and maintained multiple client projects using modern web technologies across fintech, e-commerce, and internal operations.",
    achievements: [
      { text: "Built and delivered 12 client websites and applications", icon: ArrowUpRight },
      { text: "Improved test coverage and reduced bug regressions", icon: Target },
      { text: "Mentored junior developers and established code review practices", icon: Users },
    ],
    tech: ["React", "Node.js", "MongoDB", "Express", "Firebase", "AWS"],
  },
];

type Experience = (typeof experiences)[number];

const tagContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.4 },
  },
};

const tagItem: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.88 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

interface ExperienceCardProps {
  exp: Experience;
  index: number;
  isCurrent: boolean;
  reduced: boolean;
  coarse: boolean;
  cardRef: (el: HTMLElement | null) => void;
  watermarkRef: (el: HTMLSpanElement | null) => void;
}

const ExperienceCard = ({
  exp,
  index,
  isCurrent,
  reduced,
  coarse,
  cardRef,
  watermarkRef,
}: ExperienceCardProps) => {
  const [glow, setGlow] = useState<{ x: number; y: number } | null>(null);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced || coarse) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setGlow({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      initial={
        reduced
          ? false
          : { opacity: 0, y: 64, rotateX: 9, filter: "blur(8px)" }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformPerspective: 1200, transformOrigin: "center top" }}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={() => setGlow(null)}
        className={`group relative overflow-hidden rounded-3xl border bg-surface/90 backdrop-blur-xl p-7 md:p-10 transition-colors duration-300 ${
          isCurrent
            ? "border-cyan-400/50 shadow-[0_0_30px_rgba(0,242,254,0.2)]"
            : "border-white/10 hover:border-cyan-400/30"
        }`}
      >
        {/* Cursor spotlight glow */}
        {glow && (
          <div
            className="pointer-events-none absolute -inset-px z-10 transition-opacity duration-300"
            style={{
              background: `radial-gradient(560px circle at ${glow.x}px ${glow.y}px, rgba(0,242,254,0.15), transparent 45%)`,
            }}
          />
        )}

        {/* Border-sheen sweep on hover */}
        {!reduced && (
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent -translate-x-[250%] transition-transform duration-[1100ms] ease-out group-hover:translate-x-[450%]" />
          </div>
        )}

        {/* Giant index watermark */}
        <span
          ref={watermarkRef}
          className="absolute -top-6 -right-2 text-[7rem] md:text-[9rem] font-bold text-white/[0.04] select-none pointer-events-none leading-none"
        >
          0{index + 1}
        </span>

        {/* Cyan/Violet sheen on current role */}
        {isCurrent && (
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-violet-500/5 to-transparent pointer-events-none" />
        )}

        <div className="relative">
          {/* Stack line: role, company, dates */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                {/* Role title */}
                <div className="overflow-hidden">
                  <motion.h3
                    initial={reduced ? false : { y: "115%" }}
                    whileInView={{ y: "0%" }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.75,
                      delay: 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-2xl md:text-3xl font-bold tracking-tight text-white"
                  >
                    {exp.role}
                  </motion.h3>
                </div>
                {isCurrent && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-[11px] font-semibold uppercase tracking-wider text-cyan-400 shadow-[0_0_12px_rgba(0,242,254,0.3)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    Current
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                  <Briefcase className="w-4 h-4 text-cyan-400" />
                  {exp.company}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-600" />
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  {exp.period}
                </span>
              </div>
            </div>
          </div>

          <p className="text-slate-300 leading-relaxed mb-7 max-w-2xl">
            {exp.description}
          </p>

          <div className="space-y-3 mb-7">
            {exp.achievements.map(({ text, icon: Icon }) => (
              <div
                key={text}
                className="flex items-start gap-3 text-sm text-slate-300"
              >
                <div className="p-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-400/20 mt-0.5 shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span>{text}</span>
              </div>
            ))}
          </div>

          {/* Tech tags stagger in */}
          <motion.div
            variants={tagContainer}
            initial={reduced ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="flex flex-wrap gap-2"
          >
            {exp.tech.map((tech) => (
              <motion.span
                key={tech}
                variants={tagItem}
                className="px-3 py-1 text-xs font-medium rounded-full bg-white/[0.04] border border-white/10 text-slate-300 transition-all duration-300 hover:text-cyan-300 hover:border-cyan-400/40 hover:bg-cyan-500/10"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </article>
    </motion.div>
  );
};

const Experience = () => {
  const reduced = useReducedMotion();
  const coarse = usePointerCoarse();
  const containerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const wrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const watermarkRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      if (reduced) return;

      // Timeline progress line draws downward as you scroll the list.
      if (lineRef.current && listRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 70%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }

      // As the next card scrolls up to cover a stacked card, the covered
      // card scales down, dims and blurs — a cinematic "deck" depth effect.
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const nextWrap = wrapRefs.current[i + 1];
        if (!nextWrap) return;

        gsap.to(card, {
          scale: 0.92,
          filter: "brightness(0.45) blur(3px)",
          transformOrigin: "center top",
          ease: "none",
          scrollTrigger: {
            trigger: nextWrap,
            start: "top 85%",
            end: "top 30%",
            scrub: true,
          },
        });
      });

      // Subtle parallax drift on the giant index watermarks.
      watermarkRefs.current.forEach((wm) => {
        if (!wm) return;
        gsap.fromTo(
          wm,
          { yPercent: -18 },
          {
            yPercent: 18,
            ease: "none",
            scrollTrigger: {
              trigger: wm,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // Track which timeline node is active for the pulsing indicator.
      wrapRefs.current.forEach((wrap, i) => {
        if (!wrap) return;
        ScrollTrigger.create({
          trigger: wrap,
          start: "top 60%",
          onEnter: () => setActiveIndex(i),
          onLeaveBack: () => setActiveIndex(Math.max(0, i - 1)),
        });
      });
    },
    { scope: containerRef, dependencies: [reduced] }
  );

  return (
    <section
      ref={containerRef}
      id="experience"
      className="section-padding relative overflow-hidden"
    >
      {/* Ambient warm glow */}
      <div className="absolute top-1/3 right-0 w-[35%] h-[50%] rounded-full bg-accent/5 blur-[140px] pointer-events-none" />

      <div className="container-main relative">
        <SectionHeading
          kicker="Experience"
          title={
            <>
              Where I&apos;ve worked{" "}
              <span className="text-gradient">and what I&apos;ve shipped.</span>
            </>
          }
        />

        {/* Timeline + sticky stacking deck */}
        <div ref={listRef} className="relative max-w-4xl mx-auto md:pl-14">
          {/* Timeline rail: track + scroll-progress fill */}
          <div className="hidden md:block absolute left-0 top-2 bottom-8 w-px bg-white/[0.08]">
            <div
              ref={lineRef}
              className="absolute inset-0 origin-top bg-gradient-to-b from-accent via-accent to-accent/40"
              style={reduced ? undefined : { transform: "scaleY(0)" }}
            />
          </div>

          {experiences.map((exp, index) => {
            const isCurrent = exp.period.includes("Present");
            const isActive = index === activeIndex;
            return (
              <div
                key={exp.company}
                ref={(el) => {
                  wrapRefs.current[index] = el;
                }}
                className={reduced ? "mb-8" : "sticky mb-8"}
                style={
                  reduced
                    ? undefined
                    : { top: `calc(6rem + ${index * 2}rem)` }
                }
              >
                {/* Timeline node (pulses when its card is active) */}
                <div
                  className="hidden md:block absolute top-11 w-4"
                  style={{ left: "-3.5rem", transform: "translateX(-50%)" }}
                >
                  <span className="relative flex h-3.5 w-3.5 mx-auto">
                    {isActive && !reduced && (
                      <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
                    )}
                    <span
                      className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 transition-all duration-500 ${
                        isActive
                          ? "bg-accent border-accent shadow-glow scale-110"
                          : "bg-bg border-white/25"
                      }`}
                    />
                  </span>
                </div>

                <ExperienceCard
                  exp={exp}
                  index={index}
                  isCurrent={isCurrent}
                  reduced={reduced}
                  coarse={coarse}
                  cardRef={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  watermarkRef={(el) => {
                    watermarkRefs.current[index] = el;
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
