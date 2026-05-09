import { motion, useReducedMotion } from "framer-motion";
import { Github, Mail, ArrowDown, Sparkles } from "lucide-react";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const fadeUp = reduceMotion
    ? { initial: false as const, animate: { opacity: 1, y: 0 } as const }
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
  const fadeUpDelayed = (delay: number) =>
    reduceMotion
      ? {
          initial: false as const,
          animate: { opacity: 1, y: 0 } as const,
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay },
        };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden"
    >
      {/* Decorative orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-accent-violet/30 blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-accent-cyan/20 blur-3xl" />

      <div className="relative max-w-5xl mx-auto text-center">
        <motion.div
          {...fadeUp}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-border text-xs font-medium text-muted-foreground mb-8"
        >
          <Sparkles size={14} className="text-accent-cyan" />
          Available for new opportunities
        </motion.div>

        <motion.h1
          {...fadeUpDelayed(0.1)}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05]"
        >
          Hi, I'm <span className="text-gradient">Nouran Essam</span>
          <br />
          Ahmed
        </motion.h1>

        <motion.p
          {...fadeUpDelayed(0.2)}
          className="mt-6 text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          Frontend Developer{" "}
          <span className="text-accent-cyan">·</span> AI Specialist{" "}
          <span className="text-accent-violet">·</span> Mobile Developer
        </motion.p>

        <motion.div
          {...fadeUpDelayed(0.3)}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:scale-105 transition-transform"
          >
            <Mail size={18} /> Contact Me
          </a>
          <a
            href="https://github.com/nouranes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border glass text-foreground font-medium hover:border-accent-violet transition"
          >
            <Github size={18} /> GitHub
          </a>
        </motion.div>

        <motion.a
          href="#about"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: [0, 10, 0] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { delay: 1, y: { repeat: Infinity, duration: 2 } }
          }
          className="absolute left-1/2 -translate-x-1/2 bottom-8 text-muted-foreground hover:text-foreground"
          aria-label="Scroll down"
        >
          <ArrowDown size={22} />
        </motion.a>
      </div>
    </section>
  );
}
