import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Send,
  Github,
  Linkedin,
  MessageSquare,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { TiltCard } from "./TiltCard";
import { SpotlightCard } from "./SpotlightCard";
import MagneticButton from "./MagneticButton";
import { useReducedMotion } from "../hooks/useReducedMotion";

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

const contactLinks = [
  {
    icon: Mail,
    label: "Email me at",
    value: "samnan@everlabsglobal.com",
    href: "mailto:samnan@everlabsglobal.com",
  },
  {
    icon: Github,
    label: "See my work on",
    value: "github.com/x0samnan",
    href: "https://github.com/x0samnan",
  },
  {
    icon: Linkedin,
    label: "Connect on",
    value: "linkedin.com/in/x0samnan",
    href: "https://linkedin.com/in/x0samnan",
  },
];

/* Cinematic headline — word-by-word masked reveal */
const headlineWords: { text: string; gradient?: boolean }[] = [
  { text: "Let's" },
  { text: "build" },
  { text: "something" },
  { text: "great", gradient: true },
  { text: "together." },
];

interface FloatingFieldProps {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
  value: string;
  onChange: (value: string) => void;
}

function FloatingField({
  id,
  label,
  type = "text",
  textarea = false,
  value,
  onChange,
}: FloatingFieldProps) {
  const fieldClasses =
    "peer w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 text-white text-sm outline-none transition-all duration-300 placeholder-transparent focus:border-accent/60 focus:bg-white/[0.06] focus:ring-1 focus:ring-accent/25 focus:shadow-glow-sm";
  const restTop = textarea
    ? "peer-placeholder-shown:top-6"
    : "peer-placeholder-shown:top-[1.05rem]";

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          required
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder=" "
          className={`${fieldClasses} resize-none pt-7 pb-3`}
        />
      ) : (
        <input
          id={id}
          type={type}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder=" "
          className={`${fieldClasses} pt-6 pb-2`}
        />
      )}
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 top-2.5 text-[10px] uppercase tracking-wider text-muted transition-all duration-200 peer-focus:top-2.5 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-accent ${restTop} peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal`}
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const reduced = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio contact from ${formData.name}`;
    const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    window.location.href = `mailto:samnan@everlabsglobal.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Warm ambient orbs */}
      {!reduced && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ contain: "paint layout" }}
        >
          <motion.div
            className="absolute -top-32 right-[-10%] h-96 w-96 rounded-full blur-[110px]"
            style={{ background: "rgba(232,161,92,0.10)" }}
            animate={{ x: [0, -40, 20, 0], y: [0, 30, -20, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-[-15%] left-[-8%] h-80 w-80 rounded-full blur-[100px]"
            style={{ background: "rgba(212,163,115,0.08)" }}
            animate={{ x: [0, 30, -20, 0], y: [0, -25, 15, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      )}

      {/* Dot grid — fades in on scroll, radially masked */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={reduced ? { opacity: 0.06 } : { opacity: 0 }}
        whileInView={{ opacity: 0.06 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(232,161,92,0.7) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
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
        <div className="max-w-3xl mb-16 md:mb-20">
          <motion.span
            variants={itemVariants}
            className="text-xs font-medium uppercase tracking-widest text-accent mb-4 block"
          >
            Contact
          </motion.span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6 leading-[1.08]">
            {headlineWords.map((word, i) => (
              <span
                key={word.text}
                className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
              >
                <motion.span
                  className={`inline-block ${word.gradient ? "text-gradient" : ""}`}
                  initial={reduced ? false : { y: "115%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.12 + i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word.text}
                  {i < headlineWords.length - 1 ? "\u00A0" : ""}
                </motion.span>
              </span>
            ))}
          </h2>
          <motion.div
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-px w-24 origin-left bg-gradient-to-r from-accent/80 to-transparent"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Floating info cards */}
          <motion.div variants={itemVariants} className="space-y-5">
            <p className="text-base md:text-lg text-muted leading-relaxed mb-8">
              I'm currently open to freelance projects, full-time opportunities,
              and interesting collaborations. If you have something in mind,
              send me a message and I'll get back to you as soon as I can.
            </p>

            <div className="space-y-5">
              {contactLinks.map((link) => (
                <TiltCard key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="group flex items-center gap-5 p-5 rounded-2xl bg-surface border border-white/[0.08] transition-colors duration-300 hover:border-accent/30 hover:bg-surface-hover"
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent-dim border border-accent/10 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <link.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1 min-w-0 transition-transform duration-300 group-hover:translate-x-1">
                      <p className="text-xs text-muted mb-0.5">{link.label}</p>
                      <p className="relative inline-block max-w-full text-white font-medium truncate group-hover:text-accent transition-colors">
                        {link.value}
                        <span
                          aria-hidden
                          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                        />
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </TiltCard>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={itemVariants}>
            <SpotlightCard className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium text-white">
                    Send a message
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <FloatingField
                    id="contact-name"
                    label="Name"
                    value={formData.name}
                    onChange={(v) => setFormData({ ...formData, name: v })}
                  />
                  <FloatingField
                    id="contact-email"
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(v) => setFormData({ ...formData, email: v })}
                  />
                </div>

                <FloatingField
                  id="contact-message"
                  label="Message"
                  textarea
                  value={formData.message}
                  onChange={(v) => setFormData({ ...formData, message: v })}
                />

                {/* Magnetic submit with shine sweep + success state */}
                <MagneticButton
                  strength={0.25}
                  ariaLabel="Send message"
                  className="w-full"
                >
                  <span
                    className={`group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-5 py-3 text-sm font-semibold text-bg transition-all duration-300 hover:shadow-glow active:scale-[0.97] ${
                      submitted ? "shadow-glow" : ""
                    }`}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />
                    <AnimatePresence mode="wait" initial={false}>
                      {submitted ? (
                        <motion.span
                          key="sent"
                          className="relative inline-flex items-center gap-2"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.25 }}
                        >
                          <motion.span
                            initial={reduced ? false : { scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 15,
                            }}
                            className="inline-flex"
                          >
                            <Check className="w-4 h-4" />
                          </motion.span>
                          Opening email client...
                        </motion.span>
                      ) : (
                        <motion.span
                          key="send"
                          className="relative inline-flex items-center gap-2"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.25 }}
                        >
                          Send Message
                          <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </MagneticButton>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
