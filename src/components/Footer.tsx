/**
 * Footer — terminal sign-off
 * --------------------------
 * - Mono marquee band across the top.
 * - Sitemap / Connect / CTA columns stagger in on scroll.
 * - Social icons magnetic.
 * - Oversized name lockup with scroll-linked parallax + per-letter
 *   hover fill.
 * - Back-to-top scrolls through lenis when it is exposed on
 *   `window.lenis`, falling back to native smooth scroll.
 * All motion is skipped for reduced-motion users.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import MagneticButton from "./MagneticButton";
import Marquee from "./Marquee";
import { useReducedMotion } from "../hooks/useReducedMotion";

const socialLinks = [
  { Icon: Github, href: "https://github.com/x0samnan", label: "GitHub" },
  { Icon: Linkedin, href: "https://linkedin.com/in/x0samnan", label: "LinkedIn" },
  { Icon: Mail, href: "mailto:samnan@everlabsglobal.com", label: "Email" },
];

const siteLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Academics", href: "#academics" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const MARQUEE_ITEMS = [
  "let's build something",
  "open to opportunities",
  "samnan@everlabsglobal.com",
  "ship it clean",
];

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
    <footer ref={footerRef} className="relative overflow-hidden border-t border-white/[0.08] bg-onyx-soft">
      {/* top hairline + glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[60%] h-32 bg-accent/[0.06] blur-[100px] rounded-full" />

      {/* marquee band */}
      <Marquee
        items={MARQUEE_ITEMS}
        separator="/"
        duration={32}
        className="relative border-b border-white/[0.08] py-5 font-mono text-sm md:text-lg text-zinc-400"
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
            <span className="font-mono text-lg font-semibold tracking-tight text-white">
              <span className="text-muted-dark">$</span> samnan<span className="text-accent">_</span>
            </span>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed max-w-xs">
              Engineer <span className="text-muted-dark">×</span> founder.
              Production-grade software, AI automation, and cinematic creative
              direction.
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
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted-dark mb-4">
              <span className="text-accent">$</span> ls ~/sections
            </h4>
            <ul className="space-y-3">
              {siteLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-accent"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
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
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted-dark mb-4">
              <span className="text-accent">$</span> ping --socials
            </h4>
            <ul className="space-y-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-accent"
                  >
                    <Icon className="w-4 h-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted-dark mb-4">
              exit code 0
            </h4>
            <p className="text-sm text-zinc-400 mb-5">
              Have an idea? Let&apos;s turn it into production reality.
            </p>
            <MagneticButton
              onClick={scrollToTop}
              strength={0.35}
              ariaLabel="Back to top"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-mono text-sm text-white border border-white/[0.08] bg-white/[0.03] transition-all duration-300 hover:border-accent/40 hover:text-accent hover:bg-accent-dim"
            >
              cd ~
              <ArrowUp className="w-4 h-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* oversized name lockup */}
        <motion.div
          aria-label="Samnan Siddique"
          style={reduced ? undefined : { y: nameY, opacity: nameOpacity }}
          className="pointer-events-auto select-none text-center font-heading font-bold uppercase leading-[0.9] tracking-tight text-white/[0.06]"
        >
          <div className="text-[clamp(3.5rem,15vw,13rem)]">{renderLetters("Samnan")}</div>
          <div className="text-[clamp(3.5rem,15vw,13rem)]">{renderLetters("Siddique")}</div>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 mt-10 border-t border-white/[0.08]">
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
                className="p-2.5 rounded-md bg-white/[0.03] border border-white/[0.08] text-zinc-400 transition-all duration-300 hover:text-accent hover:border-accent/40 hover:bg-accent-dim"
              >
                <Icon className="w-4 h-4" />
              </MagneticButton>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right font-mono text-xs text-muted-dark">
            <p>
              <span className="text-accent">$</span> ship --prod · built by Samnan
            </p>
            <p className="mt-1">
              © {currentYear} Samnan Siddique. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
