import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Send,
  Github,
  Linkedin,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SectionHeading } from "./sections/SectionHeading";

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
    label: "email",
    value: "samnan@everlabsglobal.com",
    href: "mailto:samnan@everlabsglobal.com",
  },
  {
    icon: Github,
    label: "github",
    value: "github.com/x0samnan",
    href: "https://github.com/x0samnan",
  },
  {
    icon: Linkedin,
    label: "linkedin",
    value: "linkedin.com/in/x0samnan",
    href: "https://linkedin.com/in/x0samnan",
  },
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
    "peer w-full rounded-md bg-white/[0.03] border border-white/[0.08] px-4 font-mono text-sm text-white outline-none transition-all duration-300 placeholder-transparent focus:border-accent/60 focus:bg-white/[0.05] focus:ring-1 focus:ring-accent/30";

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
        className={`pointer-events-none absolute left-4 top-2.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400 transition-all duration-200 peer-focus:top-2.5 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-accent ${
          textarea
            ? "peer-placeholder-shown:top-6"
            : "peer-placeholder-shown:top-[1.05rem]"
        } peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal`}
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
      {/* restrained cyan bloom */}
      <div className="absolute -top-24 right-[-6%] w-[36%] h-[40%] rounded-full bg-accent/[0.05] blur-[130px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container-main relative"
      >
        <SectionHeading
          index="05"
          kicker="Initiate"
          title={
            <>
              Ship something{" "}
              <span className="text-accent">with me.</span>
            </>
          }
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: pitch + contact link rows */}
          <motion.div variants={itemVariants} className="space-y-5">
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed mb-8">
              <span className="font-mono text-accent">$</span> contact --open
              — I&apos;m currently open to freelance projects, full-time
              opportunities, and interesting collaborations. Send a message
              and I&apos;ll get back within one business day.
            </p>

            <div className="space-y-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="group flex items-center gap-5 p-4 md:p-5 rounded-lg bg-onyx-soft/90 border border-white/[0.08] transition-all duration-300 hover:border-accent/30 hover:bg-onyx-raised"
                >
                  <div className="w-10 h-10 rounded-md bg-accent-dim border border-accent/20 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <link.icon className="w-4 h-4 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0 transition-transform duration-300 group-hover:translate-x-1">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-dark mb-0.5">
                      {link.label}
                    </p>
                    <p className="relative inline-block max-w-full font-mono text-sm text-white truncate group-hover:text-accent transition-colors">
                      {link.value}
                      <span
                        aria-hidden
                        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-dark transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: terminal form window */}
          <motion.div variants={itemVariants}>
            <div className="rounded-lg border border-white/[0.08] bg-onyx-soft/95 backdrop-blur-md overflow-hidden">
              {/* window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
                <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <span className="w-3 h-3 rounded-full bg-[#28C840]" />
                <span className="ml-3 font-mono text-[11px] text-muted-dark">
                  <span className="text-accent">$</span> send --message
                </span>
              </div>

              <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <FloatingField
                    id="contact-name"
                    label="--name"
                    value={formData.name}
                    onChange={(v) => setFormData({ ...formData, name: v })}
                  />
                  <FloatingField
                    id="contact-email"
                    label="--email"
                    type="email"
                    value={formData.email}
                    onChange={(v) => setFormData({ ...formData, email: v })}
                  />
                </div>

                <FloatingField
                  id="contact-message"
                  label="--message"
                  textarea
                  value={formData.message}
                  onChange={(v) => setFormData({ ...formData, message: v })}
                />

                <button type="submit" className="btn-terminal w-full justify-center group">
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
                          transition={{ type: "spring", stiffness: 400, damping: 15 }}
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
                        <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        $ send --now
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
