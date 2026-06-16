import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import {
  Code2,
  Users,
  Zap,
  Briefcase,
  Layers,
  Sparkles,
  MapPin,
} from "lucide-react";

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
  const rounded = useTransform(motionValue, (latest) =>
    Math.round(latest)
  );

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue);
    }
  }, [isInView, numericValue, motionValue]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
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

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[40%] h-[60%] rounded-full bg-accent/5 blur-[140px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container-main relative"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="max-w-2xl mb-16">
          <span className="text-xs font-medium uppercase tracking-widest text-accent mb-4 block">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            From the Himalayas{" "}
            <span className="text-gradient">to the world.</span>
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-accent/80 to-transparent" />
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(160px,auto)]">
          {/* Large bio card */}
          <motion.div
            variants={itemVariants}
            className="card card-hover lg:col-span-2 lg:row-span-2 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-accent/10 blur-[80px] group-hover:bg-accent/20 transition-colors duration-500" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-dim border border-accent/10 text-xs font-medium text-accent mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                The story so far
              </div>
              <p className="text-base md:text-lg text-muted leading-relaxed mb-4">
                I&apos;m Samnan Siddique, Co-Founder and Managing Director of{" "}
                <span className="text-white font-medium">Everlabs Global</span>{" "}
                — a tech and creative agency rooted in the resilience of the
                Himalayas. We help ambitious brands, especially in fashion,
                scale into global powerhouses.
              </p>
              <p className="text-base md:text-lg text-muted leading-relaxed">
                Scaling a brand takes more than code. It takes visibility and
                efficiency. That&apos;s why I built Everlabs as a one-stop growth
                partner: robust engineering, AI-powered automation, and
                cinematic creative direction — all under one roof.
              </p>
            </div>

            <div className="relative flex items-center gap-3 pt-8 mt-4 border-t border-white/[0.06]">
              <div className="p-2 rounded-lg bg-accent-dim text-accent">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="text-sm text-muted">
                Based in Nepal, working worldwide
              </span>
            </div>
          </motion.div>

          {/* Stats */}
          {stats.map(({ icon: Icon, label, value, suffix }) => (
            <motion.div
              key={label}
              variants={itemVariants}
              className="card card-hover flex flex-col justify-between group"
            >
              <div className="w-11 h-11 rounded-xl bg-accent-dim border border-accent/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-semibold text-white mb-1">
                  <AnimatedCounter value={value} suffix={suffix} />
                </p>
                <p className="text-sm text-muted">{label}</p>
              </div>
            </motion.div>
          ))}

          {/* Skills card */}
          <motion.div
            variants={itemVariants}
            className="card card-hover lg:col-span-2 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h3 className="text-lg font-medium text-white mb-5 relative">
              Core strengths
            </h3>
            <div className="flex flex-wrap gap-3 relative">
              {skills.map(({ name, icon: Icon }) => (
                <div
                  key={name}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-sm text-muted transition-all duration-300 hover:text-white hover:border-accent/40 hover:bg-accent-dim"
                >
                  <Icon className="w-4 h-4 text-accent" />
                  {name}
                </div>
              ))}
            </div>

            {/* Decorative mini bento dots */}
            <div className="absolute right-6 bottom-6 hidden sm:grid grid-cols-4 gap-1.5 opacity-20">
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-accent"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
