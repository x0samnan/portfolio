import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Eye, EyeOff } from "lucide-react";
import { ResumePreview } from "./ResumePreview";
import MagneticButton from "./MagneticButton";
import { SectionHeading } from "./sections/SectionHeading";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function ResumePage() {
  const [showPreview, setShowPreview] = useState(true);
  const reduced = useReducedMotion();

  const pdfUrl = `${import.meta.env.BASE_URL}resume.pdf`;

  const handleDownload = () => {
    window.open(pdfUrl, "_blank");
  };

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
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="resume" className="section-padding relative overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container-main"
      >
        <SectionHeading
          index="04"
          kicker="Resume"
          title={
            <>
              A concise overview of{" "}
              <span className="text-accent">my journey</span>.
            </>
          }
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Info Card */}
          <motion.div variants={itemVariants} className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="rounded-lg border border-white/[0.08] bg-onyx-soft/90 backdrop-blur-md overflow-hidden">
                {/* window chrome */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                  <span className="ml-2 font-mono text-[10px] text-muted-dark">
                    ~/resume.pdf
                  </span>
                </div>

                <div className="p-6 md:p-8">
                  <p className="font-mono text-xs text-muted-dark mb-4">
                    <span className="text-accent">$</span> wget resume.pdf
                  </p>
                  <h3 className="font-heading text-2xl font-bold text-white mb-3">
                    Download my resume
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                    Grab the PDF version for a complete summary of my skills,
                    experience, and education.
                  </p>

                  <div className="flex flex-col gap-3">
                    <MagneticButton
                      onClick={handleDownload}
                      strength={0.3}
                      ariaLabel="Download resume PDF"
                      className="w-full"
                    >
                      <span className="btn-terminal w-full justify-center group">
                        <Download className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                        Download PDF
                      </span>
                    </MagneticButton>

                    <motion.button
                      onClick={() => setShowPreview(!showPreview)}
                      whileHover={reduced ? {} : { scale: 1.02 }}
                      whileTap={reduced ? {} : { scale: 0.98 }}
                      className="btn-ghost w-full justify-center"
                    >
                      {showPreview ? (
                        <>
                          <EyeOff className="w-4 h-4 text-accent" />
                          Hide Preview
                        </>
                      ) : (
                        <>
                          <Eye className="w-4 h-4 text-accent" />
                          Preview Resume
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Preview */}
          <motion.div variants={itemVariants} className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {showPreview ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ResumePreview url={pdfUrl} />
                </motion.div>
              ) : (
                <motion.div
                  key="hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-center rounded-lg bg-onyx-soft/80 backdrop-blur-md border border-white/[0.08] h-[400px] font-mono text-sm text-muted-dark"
                >
                  <span className="text-accent">$</span> preview --hidden
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
