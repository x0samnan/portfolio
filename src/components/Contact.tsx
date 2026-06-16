import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
import { FloatingOrbs } from "./FloatingOrbs";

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
  };

  const inputClasses =
    "w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder:text-muted-dark outline-none transition-all duration-300 focus:border-accent/50 focus:bg-white/[0.06] focus:ring-1 focus:ring-accent/20";

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <FloatingOrbs />

      {/* subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(34,211,238,1) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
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
            Contact
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Let's build something{" "}
            <span className="text-gradient">great</span> together.
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-accent/80 to-transparent" />
        </motion.div>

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
                    <div className="w-12 h-12 rounded-xl bg-accent-dim border border-accent/10 flex items-center justify-center shrink-0">
                      <link.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted mb-0.5">{link.label}</p>
                      <p className="text-white font-medium truncate group-hover:text-accent transition-colors">
                        {link.value}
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
                  <div>
                    <label className="block text-xs text-muted mb-2 ml-1">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-muted mb-2 ml-1">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-muted mb-2 ml-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about your project..."
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={submitted}
                  whileHover={reduced ? {} : { scale: 1.02 }}
                  whileTap={reduced ? {} : { scale: 0.98 }}
                  className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-accent text-bg font-semibold text-sm transition-all duration-300 hover:shadow-glow disabled:opacity-70 disabled:cursor-default"
                >
                  {submitted ? (
                    <>
                      <Check className="w-4 h-4" />
                      Opening email client...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </motion.button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
