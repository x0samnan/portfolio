import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Eye, EyeOff, FileText } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";
import { ResumePreview } from "./ResumePreview";
import MagneticButton from "./MagneticButton";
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
        {/* Section Header */}
        <motion.div variants={itemVariants} className="max-w-2xl mb-16 md:mb-20">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-cyan-400 mb-4 block">
            Resume
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 font-display">
            A concise overview of{" "}
            <span className="text-gradient-cyber">my journey</span>.
          </h2>
          <div className="h-[2px] w-28 bg-gradient-to-r from-cyan-400 via-violet-500 to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Info Card */}
          <motion.div variants={itemVariants} className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SpotlightCard className="p-6 md:p-8 border-white/10">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mb-8">
                  <FileText className="w-7 h-7 text-cyan-400" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  Download my resume
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  Grab the PDF version for a complete summary of my skills,
                  experience, and education.
                </p>

                <div className="flex flex-col gap-3">
                  {/* Magnetic download button with shine sweep */}
                  <MagneticButton
                    onClick={handleDownload}
                    strength={0.3}
                    ariaLabel="Download resume PDF"
                    className="w-full"
                  >
                    <span className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-violet-600 px-5 py-3 text-sm font-bold text-slate-950 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.4)] active:scale-[0.98]">
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                      />
                      <Download className="relative w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                      <span className="relative">Download PDF</span>
                    </span>
                  </MagneticButton>

                  <motion.button
                    onClick={() => setShowPreview(!showPreview)}
                    whileHover={reduced ? {} : { scale: 1.02 }}
                    whileTap={reduced ? {} : { scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-white/[0.04] border border-white/10 text-sm font-medium text-white transition-all duration-300 hover:bg-white/[0.08] hover:border-cyan-400/30"
                  >
                    {showPreview ? (
                      <>
                        <EyeOff className="w-4 h-4 text-cyan-400" />
                        Hide Preview
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4 text-cyan-400" />
                        Preview Resume
                      </>
                    )}
                  </motion.button>
                </div>
              </SpotlightCard>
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
                  className="flex items-center justify-center rounded-2xl bg-bg/70 backdrop-blur-md border border-white/[0.08] h-[400px]"
                >
                  <p className="text-sm text-muted">Preview hidden</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
