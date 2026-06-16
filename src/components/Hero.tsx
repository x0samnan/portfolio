import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown, Code2 } from "lucide-react";
import HeroScene from "./HeroScene";

interface KineticHeadingProps {
  text: string;
  className?: string;
  baseDelay?: number;
  reduced?: boolean;
}

const KineticHeading = ({
  text,
  className = "",
  baseDelay = 0.3,
  reduced = false,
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
          className="inline-block overflow-hidden mr-[0.22em] last:mr-0"
        >
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={charIndex}
              className="inline-block origin-bottom"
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

const Hero = () => {
  const reduced = useReducedMotion() || false;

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
              "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
            maskImage:
              "radial-gradient(circle at center, black 0%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, black 0%, transparent 75%)",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.06),transparent_50%)]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container-main w-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Kinetic typography */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Monogram */}
            <motion.div variants={itemVariants} className="mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface border border-white/[0.08] shadow-glow-sm">
                <span className="text-2xl font-bold text-white">
                  S<span className="text-accent">.</span>
                </span>
              </div>
            </motion.div>

            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-dim border border-accent/10 text-xs font-medium uppercase tracking-widest text-accent">
                <Code2 className="w-3.5 h-3.5" />
                Full-Stack Developer
              </span>
            </motion.div>

            {/* Name */}
            <KineticHeading
              text="Samnan Siddique"
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-semibold tracking-tight text-white mb-6 leading-[1.05]"
              baseDelay={0.35}
              reduced={reduced}
            />

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl mx-auto lg:mx-0 text-lg md:text-xl text-muted leading-relaxed mb-10"
            >
              Co-Founder of{" "}
              <span className="text-white font-medium">Everlabs Global</span>.
              I help fashion founders turn abstract concepts into concrete
              realities — through engineering, automation, and cinematic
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
                  className="group relative px-3.5 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium rounded-full bg-white/[0.04] border border-white/[0.08] text-muted overflow-hidden transition-colors duration-300 hover:text-white hover:border-accent/40"
                >
                  <span className="relative z-10">{tech}</span>
                  <span className="absolute inset-0 bg-accent-dim opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-bg font-semibold text-sm transition-all duration-300 hover:shadow-glow hover:scale-[1.03]"
              >
                <Mail className="w-4 h-4" />
                Get in Touch
              </a>
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-sm font-medium text-white transition-all duration-300 hover:bg-white/[0.08] hover:border-white/15"
              >
                View Work
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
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
                  className="group relative p-3 rounded-full bg-white/[0.04] border border-white/[0.08] text-muted transition-all duration-300 hover:text-white hover:border-accent/40 hover:bg-accent-dim"
                >
                  <Icon className="w-5 h-5" />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {label}
                  </span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: 3D hero element */}
          <motion.div
            variants={itemVariants}
            className="order-1 lg:order-2 h-[340px] sm:h-[420px] lg:h-[580px] w-full"
          >
            <HeroScene reducedMotion={reduced} />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border border-white/15 flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
