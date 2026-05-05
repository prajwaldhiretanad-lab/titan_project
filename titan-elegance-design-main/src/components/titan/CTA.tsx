import { motion } from "framer-motion";

export function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden bg-background py-32 md:py-44">
      <div className="absolute inset-0 opacity-50" style={{ background: "var(--gradient-radial-glow)" }} />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative mx-auto max-w-4xl px-6 text-center md:px-10"
      >
        <div className="hairline mb-6 text-[0.65rem] text-gold">Find Your Timepiece</div>
        <h2 className="font-display text-5xl font-light leading-[1.1] md:text-7xl">
          Find your perfect <br /><span className="italic gradient-gold-text">timepiece.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-base text-muted-foreground md:text-lg">
          Step into a Titan boutique or browse the full collection online. Complimentary engraving on every order.
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#"
            className="group relative inline-flex items-center overflow-hidden bg-gold px-10 py-4 hairline text-[0.7rem] text-primary-foreground transition-all hover:shadow-gold"
          >
            <span className="relative z-10">Browse Now</span>
            <span className="absolute inset-0 -translate-x-full bg-foreground transition-transform duration-500 group-hover:translate-x-0" />
            <span className="relative z-10 ml-3">→</span>
          </a>
          <a href="#" className="hairline px-6 py-4 text-[0.7rem] text-muted-foreground transition-colors hover:text-gold">
            Find a Boutique
          </a>
        </div>
      </motion.div>
    </section>
  );
}
