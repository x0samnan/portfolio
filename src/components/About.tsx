import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useRef } from "react";
import {
  Code2,
  Users,
  Zap,
  Briefcase,
  Layers,
  MapPin,
} from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SectionHeading } from "./sections/SectionHeading";
import { WordReveal } from "./sections/WordReveal";
import { Reveal } from "./sections/Reveal";
import { Magnetic } from "./sections/Magnetic";
import { SpotlightCard } from "./SpotlightCard";

interface AnimatedCounterProps {
  value: string;
  suffix?: string;
}

const AnimatedCounter = ({ value, suffix = "" }: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const numericValue = parseInt(value.replace(/\D/g, ""), 10) || 0;

  const motionValue = useSpring(0, {
    duration: 2000,
    bounce: 0,
  });
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue);
    }
  }, [isInView, numericValue, motionValue]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix && <span className="text-cyan-400">{suffix}</span>}
    </span>
  );
};

const stats = [
  { icon: Briefcase, label: "Years Experience", value: "4+", suffix: "+" },
  { icon: Layers, label: "Projects Delivered", value: "50+", suffix: "+" },
  { icon: Code2, label: "Technologies", value: "15+", suffix: "+" },
  { icon: Users, label: "Agencies Co-Founded", value: "2", suffix: "" },
];

const skills = [
  { name: "Engineering", icon: Code2 },
  { name: "AI Automation", icon: Zap },
  { name: "Creative Direction", icon: Layers },
  { name: "Founder Leadership", icon: Users },
];

/* Staggered entrance for the skill pills */
const pillList: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const pillItem: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.94, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const pillClass =
  "pill gap-2.5 py-2.5 cursor-default transition-all duration-300 hover:bg-cyan-500/10 hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-[0_0_15px_rgba(0,242,254,0.2)]";

const About = () => {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  /* Section-wide scroll progress drives all parallax layers */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  /* Parallax: story text drifts gently, identity card travels further,
     ambient glow lags behind — classic multi-speed depth. */
  const textY = useTransform(scrollYProgress, [0, 1], [48, -32]);
  const cardY = useTransform(scrollYProgress, [0, 1], [110, -70]);
  const statsY = useTransform(scrollYProgress, [0, 1], [30, -20]);
  const glowY = useTransform(scrollYProgress, [0, 1], [-90, 90]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Ambient cyan/violet glow */}
      <motion.div
        style={reduced ? undefined : { y: glowY }}
        className="absolute top-[15%] left-0 w-[40%] h-[60%] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none"
      />

      <div className="container-main relative">
        <SectionHeading
          kicker="About Me"
          title={
            <>
              From the Himalayas{" "}
              <span className="text-gradient-cyber">to the world.</span>
            </>
          }
        />

        {/* Story — two columns with differential parallax */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20 md:mb-28">
          {/* Text column — scroll-linked word-by-word reveal */}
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
              className="text-lg md:text-2xl leading-relaxed text-slate-400"
            />
          </motion.div>

          {/* Visual column — identity card on a faster parallax layer */}
          <motion.div
            style={reduced ? undefined : { y: cardY }}
            className="lg:col-span-5"
          >
            <Reveal delay={0.15} y={32}>
              <SpotlightCard className="p-7 md:p-9 border-cyan-500/20">
                {/* Slow orbiting dashed ring — pure decoration */}
                {!reduced && (
                  <motion.div
                    aria-hidden
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 45,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -top-20 -right-20 w-56 h-56 rounded-full border border-dashed border-cyan-400/20 pointer-events-none"
                  />
                )}

                <p className="font-display text-6xl md:text-7xl font-bold leading-none mb-6 select-none text-gradient-cyber">
                  SS
                </p>
                <p className="text-xl font-bold text-white">
                  Samnan Siddique
                </p>
                <p className="text-sm text-slate-400 mt-1">
                  Co-Founder &amp; Managing Director
                </p>
                <p className="text-sm font-semibold text-cyan-400">Everlabs Global</p>

                <div className="h-px w-full bg-gradient-to-r from-cyan-400/40 via-violet-500/40 to-transparent my-6" />

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-400/20">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-slate-300">
                    Based in Nepal, working worldwide
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          </motion.div>
        </div>

        {/* Stats row — count-up on view, spotlight hover, gentle parallax */}
        <motion.div
          style={reduced ? undefined : { y: statsY }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        >
          {stats.map(({ icon: Icon, label, value, suffix }, i) => (
            <Reveal key={label} delay={i * 0.08} y={24} className="h-full">
              <SpotlightCard className="h-full p-6 md:p-8 flex flex-col justify-between gap-6 group border-white/10 hover:border-cyan-400/40">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Icon className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-bold text-white mb-1">
                    <AnimatedCounter value={value} suffix={suffix} />
                  </p>
                  <p className="text-sm text-slate-400">{label}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </motion.div>

        {/* Core strengths — spotlight card with magnetic, staggered pills */}
        <Reveal delay={0.15} y={24}>
          <SpotlightCard className="p-6 md:p-8 border-white/10">
            <h3 className="text-lg font-bold text-white mb-5 relative">
              Core strengths
            </h3>
            {reduced ? (
              <div className="flex flex-wrap gap-3 relative">
                {skills.map(({ name, icon: Icon }) => (
                  <div key={name} className={pillClass}>
                    <Icon className="w-4 h-4 text-cyan-400" />
                    {name}
                  </div>
                ))}
              </div>
            ) : (
              <motion.div
                variants={pillList}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="flex flex-wrap gap-3 relative"
              >
                {skills.map(({ name, icon: Icon }) => (
                  <Magnetic key={name} strength={0.25}>
                    <motion.div
                      variants={pillItem}
                      whileHover={{ y: -3 }}
                      className={pillClass}
                    >
                      <Icon className="w-4 h-4 text-cyan-400" />
                      {name}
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
