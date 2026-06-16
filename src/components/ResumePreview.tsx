import { motion, useReducedMotion } from "framer-motion";

interface ResumePreviewProps {
  url: string;
}

export function ResumePreview({ url }: ResumePreviewProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="relative rounded-2xl overflow-hidden bg-[#080808] border border-white/[0.12] shadow-2xl"
        whileHover={reduced ? {} : { y: -4 }}
        transition={{ duration: 0.3 }}
      >
        <iframe
          src={url}
          title="Resume PDF preview"
          className="w-full h-[60vh] md:h-[75vh] min-h-[500px] bg-white"
        />
      </motion.div>
    </motion.div>
  );
}
