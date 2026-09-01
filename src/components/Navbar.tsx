/**
 * Navbar — terminal top bar
 * -------------------------
 * - Slides in once the preloader lifts (listens for the "preloader:done"
 *   window event; falls back to a timer when no preloader is mounted).
 * - Hides on scroll down, reappears on scroll up; gains backdrop-blur +
 *   hairline border after scrolling.
 * - Logo rendered as a mono prompt: `samnan --home`.
 * - Active section tracked with mono `01–06` numbering; the active pill
 *   glides between links (framer-motion layoutId).
 * - Mobile menu is a full-screen overlay with staggered link reveal.
 * Degrades gracefully: no hide/show, magnets, or stagger for
 * reduced-motion users (MagneticButton also self-disables on touch).
 */
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useReducedMotion } from "../hooks/useReducedMotion";

const menuItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Academics", id: "academics" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

type LenisLike = {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number },
  ) => void;
};

const getLenis = (): LenisLike | undefined =>
  (window as unknown as { lenis?: LenisLike }).lenis;

function scrollToId(id: string, reduced: boolean) {
  const element = document.getElementById(id);
  if (!element) return;
  const lenis = getLenis();
  if (lenis && !reduced) {
    lenis.scrollTo(element, { offset: -72, duration: 1.2 });
  } else {
    element.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
}

const Navbar = () => {
  const reduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [introDone, setIntroDone] = useState(reduced);

  const { scrollY } = useScroll();

  /* Wait for the preloader curtain before sliding in (fallback timer if none) */
  useEffect(() => {
    if (reduced) {
      setIntroDone(true);
      return;
    }
    const onDone = () => setIntroDone(true);
    window.addEventListener("preloader:done", onDone);
    const fallback = window.setTimeout(onDone, 3200);
    return () => {
      window.removeEventListener("preloader:done", onDone);
      window.clearTimeout(fallback);
    };
  }, [reduced]);

  /* Hide on scroll down / reveal on scroll up + glass state */
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (isOpen || reduced) {
      setHidden(false);
      return;
    }
    setHidden(y > prev && y > 180);
  });

  /* Active section tracking */
  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const scrollPosition = window.scrollY + window.innerHeight / 3;
        if (scrollPosition < window.innerHeight * 0.6) {
          setActiveItem("home");
          return;
        }
        for (let i = menuItems.length - 1; i >= 0; i--) {
          const el = document.getElementById(menuItems[i].id);
          if (el && scrollPosition >= el.offsetTop) {
            setActiveItem(menuItems[i].id);
            break;
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* Lock body scroll while the mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    scrollToId(id, reduced);
  };

  const overlayVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.35, ease: "easeOut", staggerChildren: 0.06, delayChildren: 0.08 },
    },
    exit: { opacity: 0, transition: { duration: reduced ? 0 : 0.25 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 48, rotate: reduced ? 0 : 2 },
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: { duration: reduced ? 0 : 0.7, ease: EASE },
    },
    exit: { opacity: 0, transition: { duration: 0.15 } },
  };

  return (
    <>
      <motion.nav
        initial={{ y: "-110%" }}
        animate={{ y: !introDone || hidden ? "-110%" : "0%" }}
        transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled || isOpen
            ? "bg-onyx/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_8px_32px_-16px_rgba(0,0,0,0.8)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* hairline cyan accent that fades in once scrolled */}
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="container-main">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              scrolled ? "h-14 md:h-16" : "h-16 md:h-20"
            }`}
          >
            {/* Logo — mono prompt */}
            <MagneticButton
              onClick={() => handleNavClick("home")}
              strength={0.3}
              ariaLabel="Back to top"
              className="font-mono text-sm md:text-base font-semibold tracking-tight text-white hover:text-accent transition-colors"
            >
              <span className="text-muted-dark mr-1">$</span>
              samnan<span className="text-accent">_</span>
            </MagneticButton>

            {/* Desktop Menu — mono numbered links */}
            <div className="hidden md:flex items-center gap-1">
              {menuItems.map((item, i) => {
                const active = activeItem === item.id;
                return (
                  <MagneticButton
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    strength={0.25}
                    className={`relative px-3.5 py-2 font-mono text-[13px] transition-colors duration-300 rounded-md ${
                      active ? "text-accent" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span className="text-[10px] text-muted-dark tabular-nums">
                        0{i + 1}
                      </span>
                      {item.label}
                    </span>
                    {active &&
                      (reduced ? (
                        <span className="absolute inset-0 rounded-md bg-accent-dim border border-accent/30" />
                      ) : (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-md bg-accent-dim border border-accent/30"
                        />
                      ))}
                  </MagneticButton>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen((v) => !v)}
              className="md:hidden relative p-2 text-muted hover:text-white transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? "close" : "open"}
                  initial={{ rotate: reduced ? 0 : -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: reduced ? 0 : 90, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.2 }}
                  className="block"
                >
                  {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 md:hidden bg-onyx/95 backdrop-blur-2xl"
          >
            <div className="container-main flex h-full flex-col justify-center pt-16">
              <p className="font-mono text-xs text-muted-dark mb-8">
                <span className="text-accent">$</span> ls ~/sections
              </p>
              <nav className="space-y-1">
                {menuItems.map((item, i) => {
                  const active = activeItem === item.id;
                  return (
                    <div key={item.id} className="overflow-hidden">
                      <motion.button
                        variants={itemVariants}
                        onClick={() => handleNavClick(item.id)}
                        className={`group flex w-full items-baseline gap-4 py-2 text-left ${
                          active ? "text-accent" : "text-white"
                        }`}
                      >
                        <span className="font-mono text-xs text-muted-dark tabular-nums">
                          0{i + 1}
                        </span>
                        <span className="font-heading text-4xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          className={`ml-auto w-5 h-5 transition-all duration-300 ${
                            active
                              ? "text-accent opacity-100"
                              : "text-muted-dark opacity-0 group-hover:opacity-100 group-hover:text-accent"
                          }`}
                        />
                      </motion.button>
                    </div>
                  );
                })}
              </nav>

              <motion.p
                variants={itemVariants}
                className="mt-12 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-dark"
              >
                Kathmandu, Nepal — Available worldwide
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
