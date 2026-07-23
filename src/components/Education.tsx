import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, type Variants } from "framer-motion";
import { MapPin, Calendar, Award, GraduationCap } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePointerCoarse } from "../hooks/usePointerCoarse";
import { TiltCard } from "./TiltCard";
import { SpotlightCard } from "./SpotlightCard";
import { SectionHeading } from "./sections/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const educations = [
  {
    institution: "IU International University of Applied Sciences",
    degree: "Bachelor's Degree",
    period: "May 2024 - Oct 2025",
    location: "Berlin, Germany",
    gpa: "Graduated Oct 2025",
    highlights: [
      "Completed bachelor's degree via academic transfer",
      "International academic experience in Germany",
      "Cross-cultural collaboration & project work",
    ],
  },
  {
    institution: "Presidency University, Bangalore",
    degree: "Bachelor's Initial Program",
    period: "2021 - 2024",
    location: "Bangalore, India",
    gpa: "Credit Transfer to IU",
    highlights: [
      "Completed initial bachelor's coursework",
      "Prepared for international academic transfer",
    ],
  },
  {
    institution: "Kendriya Vidyalaya Kathmandu",
    degree: "High School Diploma",
    period: "Apr 2019 - Mar 2021",
    location: "Kathmandu, Nepal",
    gpa: "Mathematics & Computer Science",
    highlights: [
      "Strong foundation in mathematics and computer science",
      "Secondary education completion",
    ],
  },
];

/** Staggered masked-line reveal for honors / coursework items. */
const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};

const lineVariants: Variants = {
  hidden: { y: "120%" },
  visible: {
    y: "0%",
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Decorative theme piece: an animated gradient ring with a graduation cap
 * orbiting it, drifting gently. Purely ornamental.
 */
function OrbitBadge({ reduced }: { reduced: boolean }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -top-6 right-0 hidden lg:block w-44 h-44 select-none"
    >
      {/* Base ring */}
      <div className="absolute inset-4 rounded-full border border-cyan-400/20" />

      {/* Counter-rotating dashed ring */}
      <motion.div
        className="absolute inset-1 rounded-full border border-dashed border-cyan-400/15"
        animate={reduced ? undefined : { rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      {/* Rotating conic-gradient arc */}
      <motion.div
        className="absolute inset-4 rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(0,242,254,0.7) 70deg, transparent 140deg)",
          maskImage:
            "radial-gradient(farthest-side, transparent calc(100% - 2.5px), black calc(100% - 1.5px))",
          WebkitMaskImage:
            "radial-gradient(farthest-side, transparent calc(100% - 2.5px), black calc(100% - 1.5px))",
        }}
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating center emblem */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-surface/90 border border-cyan-400/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.3)]"
        animate={reduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <GraduationCap className="w-5 h-5 text-cyan-400" />
      </motion.div>

      {/* Orbiting satellite icon */}
      <motion.div
        className="absolute inset-4"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <motion.div
          className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-bg-soft border border-cyan-400/40 flex items-center justify-center"
          animate={reduced ? undefined : { rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        >
          <Award className="w-3.5 h-3.5 text-cyan-400" />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function Education() {
  const reduced = useReducedMotion();
  const coarse = usePointerCoarse();
  const containerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const tiltEnabled = !reduced && !coarse;

  useGSAP(
    () => {
      if (reduced) return;
      if (!progressRef.current || !containerRef.current) return;

      // Progress line draws down the timeline as you scroll through it.
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 70%",
            scrub: true,
          },
          transformOrigin: "top center",
        }
      );
    },
    { scope: containerRef, dependencies: [reduced] }
  );

  return (
    <section
      ref={containerRef}
      id="academics"
      className="section-padding relative overflow-hidden"
    >
      {/* subtle dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,242,254,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Drifting ambient glow */}
      <motion.div
        className="absolute top-1/4 left-0 w-[30%] h-[45%] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none"
        animate={reduced ? undefined : { x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-main relative">
        <OrbitBadge reduced={reduced} />

        <SectionHeading
          kicker="Academics"
          title={
            <>
              A path shaped by <span className="text-gradient-cyber">curiosity</span>{" "}
              and discipline.
            </>
          }
        />

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Base line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10" />

          {/* Animated progress line */}
          <div
            ref={progressRef}
            className={`absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400 via-violet-500 to-transparent ${
              reduced ? "" : "scale-y-0"
            }`}
            style={{ transformOrigin: "top center" }}
          />

          {educations.map((edu, index) => (
            <div
              key={edu.institution}
              className="relative pl-12 mb-10 last:mb-0"
              style={{ perspective: 1200 }}
            >
              {/* Node */}
              <motion.div
                className="absolute left-0 top-8 w-[15px] h-[15px] rounded-full border-2 border-cyan-400 bg-bg shadow-[0_0_15px_rgba(0,242,254,0.4)] z-10"
                animate={reduced ? undefined : { y: [0, -4, 0] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.6,
                }}
              />

              {/* Depth entrance */}
              <motion.div
                initial={
                  reduced
                    ? false
                    : { opacity: 0, y: 90, rotateX: -28, z: -140 }
                }
                whileInView={{ opacity: 1, y: 0, rotateX: 0, z: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {tiltEnabled ? (
                  <TiltCard className="rounded-2xl overflow-hidden">
                    <EducationCard edu={edu} index={index} reduced={reduced} />
                  </TiltCard>
                ) : (
                  <EducationCard edu={edu} index={index} reduced={reduced} />
                )}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface EducationCardProps {
  edu: (typeof educations)[number];
  index: number;
  reduced: boolean;
}

function EducationCard({ edu, index, reduced }: EducationCardProps) {
  return (
    <SpotlightCard className="p-6 md:p-8 [transform-style:preserve-3d] border-white/10 hover:border-cyan-400/40">
      <div className="relative z-10 [transform:translateZ(24px)]">
        <div className="flex items-start justify-between gap-4 mb-5">
          {/* Floating icon badge */}
          <motion.div
            className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center [transform:translateZ(16px)]"
            animate={reduced ? undefined : { y: [0, -3, 0] }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5,
            }}
          >
            <GraduationCap className="w-5 h-5 text-cyan-400" />
          </motion.div>
          <span className="text-5xl font-bold text-white/[0.04] select-none leading-none [transform:translateZ(10px)]">
            0{index + 1}
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-white mb-1.5">
          {edu.degree}
        </h3>
        <p className="text-sm text-slate-400 mb-5">{edu.institution}</p>

        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400 mb-5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            {edu.location}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10">
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            {edu.period}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-white mb-5">
          <Award className="w-4 h-4 text-cyan-400" />
          <span className="font-medium">{edu.gpa}</span>
        </div>

        {reduced ? (
          <ul className="space-y-3">
            {edu.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm text-slate-300"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        ) : (
          <motion.ul
            className="space-y-3"
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {edu.highlights.map((highlight) => (
              <li key={highlight} className="overflow-hidden">
                <motion.span
                  variants={lineVariants}
                  className="flex items-start gap-3 text-sm text-slate-300 will-change-transform"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  {highlight}
                </motion.span>
              </li>
            ))}
          </motion.ul>
        )}
      </div>
    </SpotlightCard>
  );
}
