import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, type Variants } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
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
      {/* faint dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* subtle glow */}
      <div className="absolute top-1/4 left-0 w-[28%] h-[42%] rounded-full bg-accent/[0.04] blur-[130px] pointer-events-none" />

      <div className="container-main relative">
        <SectionHeading
          index="03"
          kicker="Academics"
          title={
            <>
              A path shaped by <span className="text-accent">curiosity</span>{" "}
              and discipline.
            </>
          }
        />

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Base line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/[0.08]" />

          {/* Animated progress line */}
          <div
            ref={progressRef}
            className={`absolute left-[7px] top-2 bottom-2 w-px bg-accent ${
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
              <div className="absolute left-0 top-8 w-[15px] h-[15px] rounded-full border-2 border-accent bg-onyx shadow-[0_0_12px_rgba(0,240,255,0.35)] z-10" />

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
                  <TiltCard className="rounded-lg overflow-hidden">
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
    <SpotlightCard className="p-6 md:p-8 [transform-style:preserve-3d] border-white/[0.08] hover:border-accent/30">
      <div className="relative z-10 [transform:translateZ(24px)]">
        <div className="flex items-start justify-between gap-4 mb-5">
          {/* mono index chip */}
          <span className="font-mono text-xs text-accent border border-accent/30 bg-accent-dim rounded px-2 py-1 [transform:translateZ(16px)]">
            EDU_0{index + 1}
          </span>
          <span className="font-mono text-5xl font-semibold text-white/[0.04] select-none leading-none [transform:translateZ(10px)]">
            0{index + 1}
          </span>
        </div>

        <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-1.5">
          {edu.degree}
        </h3>
        <p className="font-mono text-xs md:text-sm text-zinc-400 mb-5">
          {edu.institution}
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] font-mono text-xs text-zinc-400">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            {edu.location}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] font-mono text-xs text-zinc-400">
            <Calendar className="w-3.5 h-3.5 text-accent" />
            {edu.period}
          </span>
        </div>

        <p className="flex items-center gap-2 font-mono text-sm text-white mb-5">
          <span className="text-accent">›</span>
          <span>{edu.gpa}</span>
        </p>

        {reduced ? (
          <ul className="space-y-3">
            {edu.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm text-zinc-400"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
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
                  className="flex items-start gap-3 text-sm text-zinc-400 will-change-transform"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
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
