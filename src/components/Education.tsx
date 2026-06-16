import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Calendar, Award, GraduationCap, ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Education() {
  const reduced = useReducedMotion();

  return (
    <section id="academics" className="section-padding relative overflow-hidden">
      {/* subtle background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container-main relative"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="max-w-2xl mb-16 md:mb-20">
          <span className="text-xs font-medium uppercase tracking-widest text-accent mb-4 block">
            Academics
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            A path shaped by{" "}
            <span className="text-gradient">curiosity</span> and discipline.
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-accent/80 to-transparent" />
        </motion.div>

        {/* Bento / Masonry Grid */}
        <div className="grid md:grid-cols-3 gap-5 auto-rows-min">
          {educations.map((edu, index) => {
            const isFeatured = index === 0;
            return (
              <motion.div
                key={edu.institution}
                variants={itemVariants}
                className={isFeatured ? "md:col-span-2 md:row-span-2" : ""}
              >
                <SpotlightCard
                  className={`h-full flex flex-col ${
                    isFeatured ? "p-7 md:p-10" : "p-6 md:p-8"
                  }`}
                >
                  {/* large index watermark */}
                  <span
                    className={`pointer-events-none absolute right-4 top-2 font-semibold text-white/[0.03] select-none ${
                      isFeatured ? "text-[8rem] md:text-[10rem]" : "text-[6rem]"
                    }`}
                    aria-hidden
                  >
                    0{index + 1}
                  </span>

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div
                        className={`rounded-xl bg-accent-dim border border-accent/10 flex items-center justify-center ${
                          isFeatured ? "w-12 h-12" : "w-10 h-10"
                        }`}
                      >
                        <GraduationCap
                          className={`text-accent ${isFeatured ? "w-6 h-6" : "w-5 h-5"}`}
                        />
                      </div>
                      <motion.div
                        className="p-2 rounded-full border border-white/[0.08] text-muted"
                        whileHover={reduced ? {} : { scale: 1.1, borderColor: "rgba(34,211,238,0.3)" }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.div>
                    </div>

                    <h3
                      className={`font-semibold text-white mb-2 ${
                        isFeatured ? "text-2xl md:text-3xl" : "text-lg"
                      }`}
                    >
                      {edu.degree}
                    </h3>

                    <p className="text-sm text-muted mb-5">{edu.institution}</p>

                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted mb-5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                        <MapPin className="w-3.5 h-3.5" />
                        {edu.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-white mb-5">
                      <Award className="w-4 h-4 text-accent" />
                      <span>{edu.gpa}</span>
                    </div>

                    <ul className="space-y-3 mt-auto">
                      {edu.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm text-muted"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
