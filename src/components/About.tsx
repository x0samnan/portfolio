import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SectionHeading } from "./sections/SectionHeading";
import { WordReveal } from "./sections/WordReveal";
import { Reveal } from "./sections/Reveal";
import { Magnetic } from "./sections/Magnetic";
import { SpotlightCard } from "./SpotlightCard";

const AnimatedCounter = ({ value, suffix = "" }: { value: string; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const numericValue = parseInt(value.replace(/\D/g, ""), 10) || 0;

  const motionValue = useSpring(0, { duration: 2000, bounce: 0 });
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) motionValue.set(numericValue);
  }, [isInView, numericValue, motionValue]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix && <span className="text-accent">{suffix}</span>}
    </span>
  );
};

const stats = [
  { label: "yrs_experience", value: "4", suffix: "+" },
  { label: "projects_shipped", value: "50", suffix: "+" },
  { label: "tech_mastered", value: "15", suffix: "+" },
  { label: "agencies_founded", value: "2", suffix: "" },
];

const skills = [
  "engineering",
  "ai_automation",
  "creative_direction",
  "founder_leadership",
];

/* Staggered entrance for the mono skill tokens */
const pillList: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const pillItem: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const About = () => {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [48, -32]);
  const cardY = useTransform(scrollYProgress, [0, 1], [110, -70]);
  const statsY = useTransform(scrollYProgress, [0, 1], [30, -20]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* faint cyan glow */}
      <div className="absolute top-[15%] left-0 w-[36%] h-[55%] rounded-full bg-accent/[0.04] blur-[140px] pointer-events-none" />

      <div className="container-main relative">
        <SectionHeading
          index="01"
          kicker="About"
          title={
            <>
              From the Himalayas{" "}
              <span className="text-accent">to the world.</span>
            </>
          }
        />

        {/* Story — two columns with differential parallax */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20 md:mb-28">
          {/* Text column */}
          <motion.div
            style={reduced ? undefined : { y: textY }}
            className="lg:col-span-7"
          >
            <WordReveal
              text="I'm Samnan Siddique, Co-Founder and Managing Director of Everlabs Global — a tech and creative agency rooted in the resilience of the Himalayas. We help ambitious brands, especially in fashion, scale into global powerhouses."
              accentWords={["Everlabs", "Global"]}
              className="text-2xl md:text-4xl font-medium leading-snug md:leading-snug tracking-tight text-white mb-8"
            />
            <WordReveal
              text="Scaling a brand takes more than code. It takes visibility and efficiency. That's why I built Everlabs as a one-stop growth partner: robust engineering, AI-powered automation, and cinematic creative direction — all under one roof."
              accentWords={["engineering", "automation", "cinematic"]}
              className="text-lg md:text-2xl leading-relaxed text-zinc-400"
            />
          </motion.div>

          {/* Identity card — terminal styled, faster parallax layer */}
          <motion.div
            style={reduced ? undefined : { y: cardY }}
            className="lg:col-span-5"
          >
            <Reveal delay={0.15} y={32}>
              <div className="rounded-lg border border-white/[0.08] bg-onyx-soft/90 backdrop-blur-md overflow-hidden">
                {/* window chrome */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                  <span className="ml-2 font-mono text-[10px] text-muted-dark">
                    ~/identity.json
                  </span>
                </div>

                <div className="p-7 md:p-8 font-mono">
                  <p className="text-5xl md:text-6xl font-bold leading-none mb-6 select-none text-white">
                    SS<span className="text-accent">_</span>
                  </p>
                  <p className="text-lg font-semibold text-white">
                    Samnan Siddique
                  </p>
                  <p className="text-sm text-zinc-400 mt-1">
                    Co-Founder &amp; Managing Director
                  </p>
                  <p className="text-sm text-accent">Everlabs Global</p>

                  <div className="h-px w-full bg-white/[0.08] my-6" />

                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-accent shrink-0" />
                    <span className="text-zinc-400">
                      Nepal <span className="text-muted-dark">//</span> working
                      worldwide
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </motion.div>
        </div>

        {/* Stats row — mono stat tiles */}
        <motion.div
          style={reduced ? undefined : { y: statsY }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        >
          {stats.map(({ label, value, suffix }, i) => (
            <Reveal key={label} delay={i * 0.08} y={24} className="h-full">
              <SpotlightCard className="h-full p-6 md:p-7 group border-white/[0.08] hover:border-accent/30">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-dark mb-4">
                  <span className="text-accent">›</span> {label}
                </p>
                <p className="font-heading text-4xl md:text-5xl font-bold text-white">
                  <AnimatedCounter value={value} suffix={suffix} />
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </motion.div>

        {/* Core strengths — mono tokens */}
        <Reveal delay={0.15} y={24}>
          <SpotlightCard className="p-6 md:p-8 border-white/[0.08]">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-dark mb-5">
              <span className="text-accent">$</span> ls ~/strengths
            </h3>
            {reduced ? (
              <div className="flex flex-wrap gap-3">
                {skills.map((name) => (
                  <span key={name} className="pill">
                    <span className="text-accent">›</span> {name}
                  </span>
                ))}
              </div>
            ) : (
              <motion.div
                variants={pillList}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="flex flex-wrap gap-3"
              >
                {skills.map((name) => (
                  <Magnetic key={name} strength={0.25}>
                    <motion.div
                      variants={pillItem}
                      whileHover={{ y: -3 }}
                      className="pill cursor-default"
                    >
                      <span className="text-accent">›</span> {name}
                    </motion.div>
                  </Magnetic>
                ))}
              </motion.div>
            )}
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
