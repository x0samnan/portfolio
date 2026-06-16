import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  ArrowUpRight,
  Target,
  Users,
} from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const reduced = useReducedMotion() || false;
  const containerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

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

  useGSAP(
    () => {
      if (reduced) return;

      if (progressRef.current && containerRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              end: "bottom 75%",
              scrub: true,
            },
            transformOrigin: "top center",
          }
        );
      }

      cardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 1, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: containerRef, dependencies: [reduced] }
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={containerRef}
      id="experience"
      className="section-padding relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 right-0 w-[35%] h-[50%] rounded-full bg-accent/5 blur-[140px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="visible"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container-main relative"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="max-w-2xl mb-16">
          <span className="text-xs font-medium uppercase tracking-widest text-accent mb-4 block">
            Experience
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Where I&apos;ve worked{" "}
            <span className="text-gradient">and what I&apos;ve shipped.</span>
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-accent/80 to-transparent" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Base line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-white/10 lg:-translate-x-1/2" />

          {/* Animated progress line */}
          <div
            ref={progressRef}
            className={`absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-accent lg:-translate-x-1/2 ${
              reduced ? "" : "scale-y-0"
            }`}
            style={{ transformOrigin: "top center" }}
          />

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={exp.company}
                className="relative flex items-start lg:items-center mb-16 last:mb-0"
              >
                {/* Node */}
                <div className="absolute left-6 lg:left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-accent bg-bg shadow-glow z-10" />

                {/* Card wrapper */}
                <div
                  className={`w-full lg:w-[calc(50%-3rem)] pl-16 lg:pl-0 ${
                    isLeft
                      ? "lg:mr-auto lg:pr-12"
                      : "lg:ml-auto lg:pl-12"
                  }`}
                >
                  <div
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className="card card-hover relative overflow-hidden group"
                  >
                    {/* Giant index watermark */}
                    <span className="absolute -top-4 -right-2 text-8xl font-bold text-white/[0.03] select-none pointer-events-none">
                      0{index + 1}
                    </span>

                    <div className="relative">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold text-white mb-1">
                            {exp.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                            <span className="inline-flex items-center gap-1.5 text-white font-medium">
                              <Briefcase className="w-4 h-4 text-accent" />
                              {exp.company}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-muted-dark" />
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-4 h-4 text-accent" />
                              {exp.period}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-muted leading-relaxed mb-6">
                        {exp.description}
                      </p>

                      <div className="space-y-3 mb-6">
                        {exp.achievements.map(({ text, icon: Icon }) => (
                          <div
                            key={text}
                            className="flex items-start gap-3 text-sm text-muted"
                          >
                            <div className="p-1 rounded-md bg-accent-dim text-accent mt-0.5 shrink-0">
                              <Icon className="w-3.5 h-3.5" />
                            </div>
                            <span>{text}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-white/[0.04] border border-white/[0.08] text-muted transition-colors duration-300 hover:text-white hover:border-accent/40"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
