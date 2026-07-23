import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Mail, ArrowDown, Code2 } from "lucide-react";
import CosmicScene from "./CosmicScene";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface KineticHeadingProps {
  text: string;
  className?: string;
  baseDelay?: number;
  reduced?: boolean;
  /** Word indices styled with the warm gradient treatment. */
  accentWords?: number[];
}

const KineticHeading = ({
  text,
  className = "",
  baseDelay = 0.3,
  reduced = false,
  accentWords = [],
}: KineticHeadingProps) => {
  const words = text.split(" ");

  return (
    <h1
      className={`${className}`}
      style={{ perspective: "1000px" }}
    >
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="inline-block overflow-hidden mr-[0.22em] last:mr-0 pb-[0.08em] -mb-[0.08em]"
        >
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={charIndex}
              className={`inline-block origin-bottom ${
                accentWords.includes(wordIndex) ? "text-gradient" : ""
              }`}
              initial={
                reduced
                  ? { opacity: 0, y: 12 }
                  : { opacity: 0, y: "110%", rotateX: -80 }
              }
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: reduced ? 0.5 : 0.75,
                ease: [0.22, 1, 0.36, 1],
                delay:
                  baseDelay + wordIndex * 0.08 + charIndex * 0.03,
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
};

/** Ticking mission-elapsed clock for the HUD (starts at 00:00:00 on mount). */
const MissionClock = ({ reduced }: { reduced: boolean }) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [reduced]);

  const hh = String(Math.floor(elapsed / 3600)).padStart(2, "0");
  const mm = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  return (
    <span className="tabular-nums text-cream-dim">
      {hh}:{mm}:{ss}
    </span>
  );
};

const Hero = () => {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked parallax: content lifts/fades/scales out as the hero exits.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.95]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -50]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const socialLinks = [
    { Icon: Github, href: "https://github.com/x0samnan", label: "GitHub" },
    { Icon: Linkedin, href: "https://linkedin.com/in/x0samnan", label: "LinkedIn" },
    { Icon: Mail, href: "mailto:samnan@everlabsglobal.com", label: "Email" },
  ];

  const techStack = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "PostgreSQL",
    "AWS",
    "Docker",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden px-6 pt-20"
    >
      {/* Code-based grid background */}
      <div className="absolute inset-0 -z-20 pointer-events-none">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundSize: "48px 48px",
            backgroundImage:
              "linear-gradient(to right, rgba(245,241,234,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,241,234,0.03) 1px, transparent 1px)",
            maskImage:
              "radial-gradient(circle at center, black 0%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, black 0%, transparent 75%)",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(232,161,92,0.05),transparent_50%)]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          y: contentY,
          opacity: contentOpacity,
          scale: contentScale,
          transformOrigin: "center top",
        }}
        className="container-main w-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Kinetic typography */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Monogram */}
            <motion.div variants={itemVariants} className="mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface/90 border border-cyan-500/20 shadow-[0_0_25px_rgba(0,242,254,0.15)]">
                <span className="text-2xl font-bold font-display text-white">
                  S<span className="text-cyan-400">.</span>
                </span>
              </div>
            </motion.div>

            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono uppercase tracking-widest text-cyan-400 shadow-[0_0_15px_rgba(0,242,254,0.2)]">
                <Code2 className="w-3.5 h-3.5" />
                Creative Designer & Full-Stack Engineer
              </span>
            </motion.div>

            {/* Name */}
            <KineticHeading
              text="Samnan Siddique"
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-bold tracking-tight text-white mb-6 leading-[1.05]"
              baseDelay={0.35}
              reduced={reduced}
              accentWords={[1]}
            />

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl mx-auto lg:mx-0 text-lg md:text-xl text-slate-300 leading-relaxed mb-10"
            >
              Co-Founder of{" "}
              <span className="text-white font-semibold">Everlabs Global</span>.
              I help visionaries turn abstract concepts into concrete digital
              realities — through high-performance engineering, interactive 3D, and cinematic
              creative direction.
            </motion.p>

            {/* Tech Stack */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-2 md:gap-3 mb-12"
            >
              {techStack.map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.9 + index * 0.05,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative px-3.5 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium rounded-full bg-white/[0.04] border border-white/10 text-slate-300 overflow-hidden transition-all duration-300 hover:text-cyan-300 hover:border-cyan-400/40 hover:bg-cyan-500/10"
                >
                  <span className="relative z-10">{tech}</span>
                  <span className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-violet-600 text-slate-950 font-bold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.4)] hover:scale-[1.03]"
              >
                <Mail className="w-4 h-4" />
                Get in Touch
              </a>
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.04] border border-white/10 text-sm font-medium text-white transition-all duration-300 hover:bg-white/[0.08] hover:border-cyan-400/30"
              >
                View Work
                <ArrowDown className="w-4 h-4 text-cyan-400 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group relative p-3 rounded-full bg-cream/[0.04] border border-cream/[0.08] text-muted transition-all duration-300 hover:text-cream hover:border-accent/40 hover:bg-accent-dim"
                >
                  <Icon className="w-5 h-5" />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {label}
                  </span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: cosmic scene — black hole, comets, quasar, starfield */}
          <motion.div
            variants={itemVariants}
            style={{ y: sceneY }}
            className="order-1 lg:order-2 relative h-[340px] sm:h-[420px] lg:h-[580px] w-full"
          >
            {/* Accretion glow behind the scene */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(232,161,92,0.12),transparent_60%)] blur-2xl"
            />
            <CosmicScene reducedMotion={reduced} />

            {/* HUD telemetry frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 select-none font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
            >
              {/* Corner brackets */}
              <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-cream/25" />
              <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-cream/25" />
              <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-cream/25" />
              <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-cream/25" />

              <span className="absolute top-2 left-6 hidden sm:block">
                Schwarzschild // Accretion Disk
              </span>
              <span className="absolute top-2 right-6 text-accent/80">
                Gargantua-1 · 10⁸ M☉
              </span>

              <div className="absolute bottom-2 left-6 hidden md:block space-y-1 leading-relaxed">
                <p>Observer distance — 6.2 AU</p>
                <p>Disk inclination — 67°</p>
                <p>Geodesic steps — 4096</p>
              </div>

              <div className="absolute bottom-2 right-6 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                <span className="hidden sm:inline">Mission elapsed</span>
                <MissionClock reduced={reduced} />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: cueOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="flex flex-col items-center gap-3 group"
          aria-label="Scroll to explore"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted transition-colors duration-300 group-hover:text-accent">
            Scroll
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-cream/10">
            <motion.span
              animate={reduced ? undefined : { y: ["-120%", "220%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-accent to-transparent"
            />
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;
