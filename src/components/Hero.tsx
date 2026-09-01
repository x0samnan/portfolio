import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Github, Linkedin, Mail, ArrowDown, Terminal } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Hero — Onyx Cyber System
 * ------------------------
 * Left: mono status line, big Space Grotesk name, `$ whoami` intro
 * block, mono tech chips, terminal CTAs, social links.
 * Right: INTERACTIVE terminal — boots a short session, then accepts real
 * commands (`help`, `whoami`, `stack`, `work`, `contact`, `resume`,
 * `goto <section>`, `clear`, ...). Global TerminalCoreScene (App-level)
 * provides the 3D behind everything.
 */

type Line = { prompt: boolean; text: string; link?: boolean };

const BOOT_LINES: Line[] = [
  { prompt: true, text: "init portfolio --onyx" },
  { prompt: false, text: "core systems ... ok" },
  { prompt: true, text: "whoami" },
  { prompt: false, text: "samnan siddique — engineer × founder" },
];

const SECTIONS = ["about", "experience", "academics", "resume", "contact"];

type LenisLike = {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number },
  ) => void;
};

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return false;
  const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
  if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
  return true;
};

/** Execute a command, returning output lines (and optional side effects). */
function runCommand(raw: string): { lines: Line[]; clear?: boolean } {
  const cmd = raw.trim().toLowerCase();
  const [name, ...args] = cmd.split(/\s+/);

  switch (name) {
    case "":
      return { lines: [] };
    case "help":
      return {
        lines: [
          { prompt: false, text: "available commands:" },
          { prompt: false, text: "  whoami      — who is this guy" },
          { prompt: false, text: "  stack       — tech I ship with" },
          { prompt: false, text: "  work        — experience summary" },
          { prompt: false, text: "  contact     — how to reach me" },
          { prompt: false, text: "  resume      — open resume.pdf" },
          { prompt: false, text: "  goto <sec>  — scroll to section" },
          { prompt: false, text: "  ls          — list sections" },
          { prompt: false, text: "  clear       — wipe terminal" },
        ],
      };
    case "whoami":
      return {
        lines: [
          { prompt: false, text: "samnan siddique — engineer × founder" },
          { prompt: false, text: "co-founder & md @ everlabs global" },
          { prompt: false, text: "kathmandu, nepal // worldwide" },
        ],
      };
    case "stack":
      return {
        lines: [
          { prompt: false, text: "react · next.js · typescript · node.js" },
          { prompt: false, text: "tailwind · postgresql · aws · docker" },
          { prompt: false, text: "ai automation · three.js · gsap" },
        ],
      };
    case "work":
      return {
        lines: [
          { prompt: false, text: "everlabs global   · md & co-founder · 2025–now" },
          { prompt: false, text: "revup agency      · co-founder        · 2023–25" },
          { prompt: false, text: "beamlab           · full-stack intern  · 2024–25" },
          { prompt: false, text: "shivam group nepal· full-stack eng     · 2020–21" },
          { prompt: false, text: "run `goto experience` for details" },
        ],
      };
    case "contact":
    case "email":
      return {
        lines: [
          { prompt: false, text: "email    : samnan@everlabsglobal.com", link: true },
          { prompt: false, text: "github   : github.com/x0samnan", link: true },
          { prompt: false, text: "linkedin : linkedin.com/in/x0samnan", link: true },
          { prompt: false, text: "response time: < 1 business day" },
        ],
      };
    case "resume":
    case "cv":
      window.open(`${import.meta.env.BASE_URL}resume.pdf`, "_blank");
      return { lines: [{ prompt: false, text: "opening resume.pdf ..." }] };
    case "goto":
    case "cd": {
      const target = args[0];
      if (!target) return { lines: [{ prompt: false, text: "usage: goto <section> — try `ls`" }] };
      if (target === "home" || target === "~" || target === "/") {
        scrollToId("home");
        return { lines: [{ prompt: false, text: "scrolling home ..." }] };
      }
      if (SECTIONS.includes(target)) {
        scrollToId(target);
        return { lines: [{ prompt: false, text: `scrolling to ~/${target} ...` }] };
      }
      return {
        lines: [
          { prompt: false, text: `no such section: ${target}` },
          { prompt: false, text: `available: ${SECTIONS.join(" ")}` },
        ],
      };
    }
    case "ls":
      return { lines: [{ prompt: false, text: SECTIONS.join("   ") }] };
    case "clear":
      return { lines: [], clear: true };
    case "sudo":
      return { lines: [{ prompt: false, text: "nice try. permission denied." }] };
    case "hire":
      return {
        lines: [
          { prompt: false, text: "excellent decision." },
          { prompt: false, text: "→ samnan@everlabsglobal.com", link: true },
        ],
      };
    case "exit":
      return { lines: [{ prompt: false, text: "there is no escape. try `hire`" }] };
    default:
      return {
        lines: [
          { prompt: false, text: `command not found: ${name}` },
          { prompt: false, text: "type `help` for available commands" },
        ],
      };
  }
}

/** Interactive terminal window — boots, then accepts real commands. */
function TerminalWindow({ reduced, bootDelay }: { reduced: boolean; bootDelay: number }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const historyIndex = useRef(-1);
  const [booted, setBooted] = useState(reduced);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Boot sequence: reveal intro lines one at a time.
  useEffect(() => {
    if (reduced) {
      setLines(BOOT_LINES);
      setBooted(true);
      return;
    }
    const timers = BOOT_LINES.map((_, i) =>
      window.setTimeout(
        () => setLines(BOOT_LINES.slice(0, i + 1)),
        bootDelay + i * 450
      )
    );
    const done = window.setTimeout(() => setBooted(true), bootDelay + BOOT_LINES.length * 450);
    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(done);
    };
  }, [reduced, bootDelay]);

  // Keep the newest output in view.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines, input]);

  const submit = () => {
    const raw = input;
    const { lines: out, clear } = runCommand(raw);
    setInput("");
    if (raw.trim()) {
      setHistory((h) => [raw, ...h].slice(0, 30));
      historyIndex.current = -1;
    }
    if (clear) {
      setLines([]);
      return;
    }
    setLines((l) => [...l, { prompt: true, text: raw.trim() || " " }, ...out].slice(-60));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIndex.current + 1, history.length - 1);
      if (next >= 0) {
        historyIndex.current = next;
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = historyIndex.current - 1;
      historyIndex.current = next;
      setInput(next >= 0 ? history[next] : "");
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div
      className="relative rounded-lg border border-white/[0.08] bg-onyx-soft/90 backdrop-blur-md overflow-hidden shadow-[0_24px_80px_-24px_rgba(0,0,0,0.8)]"
      onClick={() => inputRef.current?.focus()}
    >
      {/* title bar with traffic lights */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-[11px] text-muted-dark flex items-center gap-1.5">
          <Terminal className="w-3 h-3" />
          samnan@onyx: ~
        </span>
        <span className="ml-auto font-mono text-[10px] text-signal flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
          interactive
        </span>
      </div>

      {/* session body */}
      <div
        ref={bodyRef}
        className="px-5 py-5 font-mono text-[12px] md:text-[13px] leading-[1.9] h-[19rem] overflow-y-auto overflow-x-hidden"
      >
        {lines.map((line, i) => (
          <p key={i} className={line.prompt ? "text-white" : "text-muted pl-4"}>
            {line.prompt && <span className="text-accent mr-2">$</span>}
            {line.text}
          </p>
        ))}

        {/* input line */}
        {booted && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="flex items-center text-white"
          >
            <span className="text-accent mr-2 shrink-0">$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              className="w-full bg-transparent outline-none border-none text-white caret-[#00f0ff] placeholder:text-muted-dark"
              placeholder={reduced ? "type a command..." : ""}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal command input"
            />
          </form>
        )}
        {!booted && (
          <p className="text-white">
            <span className="text-accent mr-2">$</span>
            <span className="inline-block w-2 h-3.5 bg-accent animate-blink align-middle" />
          </p>
        )}
      </div>

      {/* status strip */}
      <div className="flex items-center justify-between px-5 py-2.5 border-t border-white/[0.06] font-mono text-[10px] text-muted-dark">
        <span>type `help` — ↑↓ history</span>
        <span className="text-accent/70">zsh · onyx-cyber</span>
      </div>
    </div>
  );
}

const Hero = () => {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked exit: content lifts and fades as the hero scrolls away.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const socialLinks = [
    { Icon: Github, href: "https://github.com/x0samnan", label: "GitHub" },
    { Icon: Linkedin, href: "https://linkedin.com/in/x0samnan", label: "LinkedIn" },
    { Icon: Mail, href: "mailto:samnan@everlabsglobal.com", label: "Email" },
  ];

  const techStack = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "PostgreSQL",
    "AWS",
    "Docker",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden px-6 pt-24 pb-16"
    >
      {/* faint blueprint grid */}
      <div aria-hidden className="absolute inset-0 -z-20 pointer-events-none">
        <div
          className="absolute inset-0 opacity-40 bg-grid"
          style={{
            maskImage: "radial-gradient(circle at center, black 0%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 0%, transparent 70%)",
          }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          y: contentY,
          opacity: contentOpacity,
          transformOrigin: "center top",
        }}
        className="container-main w-full"
      >
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
          {/* Left: terminal-flavored intro */}
          <div className="text-center lg:text-left">
            {/* status line */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.08] font-mono text-xs text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
                <span className="text-signal">online</span>
                <span className="text-muted-dark">/</span>
                <span>available for work</span>
              </span>
            </motion.div>

            {/* Name — Space Grotesk display */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold tracking-tight text-white mb-4 leading-[1.02]"
            >
              Samnan
              <br />
              <span className="text-stroke-accent">Siddique</span>
            </motion.h1>

            {/* $ whoami line */}
            <motion.p
              variants={itemVariants}
              className="font-mono text-sm md:text-base text-muted mb-6"
            >
              <span className="text-accent">$</span> whoami —{" "}
              <span className="text-white">
                engineer <span className="text-muted-dark">×</span> founder
              </span>
              <span className="ml-1 inline-block w-2 h-3.5 bg-accent animate-blink align-middle" />
            </motion.p>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl mx-auto lg:mx-0 text-base md:text-lg text-zinc-400 leading-relaxed mb-8"
            >
              Co-Founder of{" "}
              <span className="text-white font-semibold">Everlabs Global</span>.
              Turning abstract concepts into production-grade software —
              high-performance engineering, AI automation, and cinematic
              creative direction.
            </motion.p>

            {/* Tech Stack — mono chips */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-2 mb-10"
            >
              {techStack.map((tech) => (
                <span key={tech} className="pill">
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <a href="#contact" className="btn-terminal">
                <Mail className="w-4 h-4" />
                $ contact --init
              </a>
              <a href="#experience" className="btn-ghost group">
                View Work
                <ArrowDown className="w-4 h-4 text-accent transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-3"
            >
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group relative p-2.5 rounded-md bg-white/[0.03] border border-white/[0.08] text-muted transition-all duration-300 hover:text-accent hover:border-accent/40 hover:bg-accent-dim"
                >
                  <Icon className="w-[18px] h-[18px]" />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {label}
                  </span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: interactive terminal */}
          <motion.div variants={itemVariants} className="relative">
            <div
              aria-hidden
              className="absolute -inset-8 bg-accent/[0.04] blur-[80px] rounded-full pointer-events-none"
            />
            <TerminalWindow reduced={reduced} bootDelay={1200} />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: cueOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="flex flex-col items-center gap-3 group"
          aria-label="Scroll to explore"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted-dark transition-colors duration-300 group-hover:text-accent">
            Scroll
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-white/10">
            <motion.span
              animate={reduced ? undefined : { y: ["-120%", "220%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-accent to-transparent"
            />
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;
