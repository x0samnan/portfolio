import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";

const socialLinks = [
  { Icon: Github, href: "https://github.com/x0samnan", label: "GitHub" },
  { Icon: Linkedin, href: "https://linkedin.com/in/x0samnan", label: "LinkedIn" },
  { Icon: Mail, href: "mailto:samnan@everlabsglobal.com", label: "Email" },
];

const siteLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Academics", href: "#academics" },
  { label: "Resume", href: "#resume" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const reduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-bg-soft">
      {/* top aurora glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[60%] h-32 bg-accent/10 blur-[100px] rounded-full" />

      <div className="container-main relative pt-20 pb-10">
        {/* watermark */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12vw] md:text-[10rem] font-bold text-white/[0.02] whitespace-nowrap select-none">
          Samnan.
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <span className="text-2xl font-semibold tracking-tight text-white">
              Samnan<span className="text-accent">.</span>
            </span>
            <p className="text-sm text-muted mt-3 leading-relaxed max-w-xs">
              Full-Stack Developer & Problem Solver crafting thoughtful digital
              experiences.
            </p>
          </div>

          {/* Sitemap */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Sitemap</h4>
            <ul className="space-y-3">
              {siteLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Connect</h4>
            <ul className="space-y-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to top / CTA */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-sm font-semibold text-white mb-4">
              Start a project
            </h4>
            <p className="text-sm text-muted mb-5">
              Have an idea? Let's turn it into something real.
            </p>
            <motion.button
              onClick={scrollToTop}
              whileHover={reduced ? {} : { y: -2 }}
              whileTap={reduced ? {} : { scale: 0.96 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-sm text-white transition-all duration-300 hover:border-accent/30 hover:bg-accent-dim"
            >
              Back to top
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/[0.08]">
          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-muted transition-all duration-300 hover:text-white hover:border-accent/30 hover:bg-accent-dim"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right text-sm text-muted">
            <p className="flex items-center justify-center md:justify-end gap-1.5">
              Made with <Heart className="w-3.5 h-3.5 text-accent" /> by Samnan
            </p>
            <p className="text-muted-dark mt-1">
              © {currentYear} Samnan Siddique. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
