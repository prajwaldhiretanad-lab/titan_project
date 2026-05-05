import { motion, type Variants } from "framer-motion";
import heroWatch from "@/assets/hero-stunning.png";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, delay: 1.5 + i * 0.15, ease: EASE },
  }),
};

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-background">
      {/* Background image with parallax-like scale */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={heroWatch}
          alt="Titan luxury timepiece with skeleton dial"
          width={1920}
          height={1080}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </motion.div>

      {/* Radial gold glow */}
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--gradient-radial-glow)" }} />

      {/* Vertical side label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute left-6 top-1/2 hidden -translate-y-1/2 [writing-mode:vertical-rl] hairline text-[0.6rem] text-muted-foreground md:block"
      >
        Mvmt · 0042 — Crafted in India
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 md:px-10">
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="hairline mb-8 flex items-center gap-3 text-[0.65rem] text-gold">
          <span className="h-px w-10 bg-gold" />
          The Legacy Collection · 2026
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="font-display text-5xl font-light leading-[1.05] tracking-tight text-foreground sm:text-7xl md:text-8xl"
        >
          Crafting Time. <br />
          <span className="italic gradient-gold-text">Defining</span> Elegance.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Experience the legacy of Titan — four decades of Indian craftsmanship, precision movements, and timepieces designed to outlive trends.
        </motion.p>

        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-12 flex flex-col items-start gap-4 sm:flex-row">
          <a
            href="#collections"
            className="group relative inline-flex items-center justify-center overflow-hidden bg-gold px-9 py-4 hairline text-[0.7rem] text-primary-foreground transition-all hover:shadow-gold"
          >
            <span className="relative z-10">Explore Collection</span>
            <span className="absolute inset-0 -translate-x-full bg-foreground transition-transform duration-500 group-hover:translate-x-0" />
            <span className="relative z-10 ml-3 transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#cta"
            className="hairline border border-foreground/30 px-9 py-4 text-[0.7rem] text-foreground transition-all hover:border-gold hover:text-gold"
          >
            Shop Now
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="hairline text-[0.55rem] text-muted-foreground">Scroll</span>
        <div className="relative h-10 w-[1px] overflow-hidden bg-border">
          <span className="absolute inset-x-0 top-0 h-3 bg-gold scroll-dot" />
        </div>
      </motion.div>
    </section>
  );
}
