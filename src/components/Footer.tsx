/**
 * Footer — cinematic sign-off
 * ---------------------------
 * - Display-type marquee band across the top (Marquee primitive).
 * - Sitemap / Connect / CTA columns stagger in on scroll.
 * - Social icons are magnetic (MagneticButton primitive).
 * - Oversized name lockup with scroll-linked parallax + per-letter
 *   hover fill, a local film-grain layer, and an accent aurora glow.
 * - Back-to-top scrolls through lenis when it is exposed on
 *   `window.lenis`, falling back to native smooth scroll.
 * All motion is skipped for reduced-motion users.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowUp, Github, Heart, Linkedin, Mail } from "lucide-react";
import MagneticButton from "./MagneticButton";
import Marquee from "./Marquee";
import { useReducedMotion } from "../hooks/useReducedMotion";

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

const MARQUEE_ITEMS = [
  "Let's build something",
  "Open to opportunities",
  "samnan@everlabsglobal.com",
  "Full-stack development",
];

const NOISE_SVG =
  "data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

type LenisLike = {
  scrollTo: (target: string | number, options?: { duration?: number }) => void;
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const reduced = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const nameY = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const nameOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);

  const scrollToTop = () => {
    const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
    if (lenis && !reduced) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  };

  const columnVariants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 32 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const renderLetters = (word: string) =>
    word.split("").map((ch, i) => (
      <span
        key={i}
        aria-hidden
        className="inline-block transition-colors duration-300 hover:text-accent"
      >
        {ch}
      </span>
    ));

  return (
    <footer ref={footerRef} className="relative overflow-hidden border-t border-white/10 bg-bg-soft">
      {/* top aurora glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[2px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[60%] h-32 bg-cyan-500/10 blur-[100px] rounded-full" />

      {/* local film grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.05]">
        <div
          className="animate-grain absolute -inset-[100%]"
          style={{ backgroundImage: `url("${NOISE_SVG}")`, backgroundRepeat: "repeat" }}
        />
      </div>

      {/* marquee band */}
      <Marquee
        items={MARQUEE_ITEMS}
        separator="✦"
        duration={32}
        className="relative border-b border-white/10 py-5 font-display text-xl md:text-3xl font-semibold text-slate-300"
      />

      <div className="container-main relative pt-20 pb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-20">
            {/* Brand */}
            <motion.div
              custom={0}
              variants={columnVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="col-span-2 md:col-span-1"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                Samnan<span className="text-cyan-400">.</span>
              </span>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed max-w-xs">
                Creative Designer & Full-Stack Engineer crafting high-performance digital
                experiences.
              </p>
            </motion.div>

            {/* Sitemap */}
            <motion.div
              custom={1}
              variants={columnVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <h4 className="text-sm font-bold text-white mb-4">Sitemap</h4>
              <ul className="space-y-3">
                {siteLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-cyan-300"
                    >
                      <span className="relative">
                        {link.label}
                        <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-cyan-400 transition-all duration-300 group-hover:w-full" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Connect */}
            <motion.div
              custom={2}
              variants={columnVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <h4 className="text-sm font-bold text-white mb-4">Connect</h4>
              <ul className="space-y-3">
                {socialLinks.map(({ Icon, href, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                      className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-cyan-300"
                    >
                      <Icon className="w-4 h-4 text-cyan-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Back to top / CTA */}
            <motion.div
              custom={3}
              variants={columnVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="col-span-2 md:col-span-1"
            >
              <h4 className="text-sm font-bold text-white mb-4">
                Start a project
              </h4>
              <p className="text-sm text-slate-400 mb-5">
                Have an idea? Let's turn it into something real.
              </p>
              <MagneticButton
                onClick={scrollToTop}
                strength={0.35}
                ariaLabel="Back to top"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-sm text-white transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-500/10"
              >
                Back to top
                <ArrowUp className="w-4 h-4 text-cyan-400 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* oversized name lockup */}
          <motion.div
            aria-label="Samnan Siddique"
            style={reduced ? undefined : { y: nameY, opacity: nameOpacity }}
            className="pointer-events-auto select-none text-center font-display font-bold uppercase leading-[0.9] tracking-tight text-white/[0.08]"
          >
            <div className="text-[clamp(3.5rem,15vw,13rem)]">{renderLetters("Samnan")}</div>
            <div className="text-[clamp(3.5rem,15vw,13rem)]">{renderLetters("Siddique")}</div>
          </motion.div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 mt-10 border-t border-white/10">
            {/* Social icons — magnetic */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <MagneticButton
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  ariaLabel={label}
                  strength={0.4}
                  className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-400 transition-all duration-300 hover:text-white hover:border-cyan-400/40 hover:bg-cyan-500/10"
                >
                  <Icon className="w-4 h-4" />
                </MagneticButton>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right text-sm text-slate-400">
              <p className="flex items-center justify-center md:justify-end gap-1.5">
                Made with <Heart className="w-3.5 h-3.5 text-cyan-400" /> by Samnan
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
