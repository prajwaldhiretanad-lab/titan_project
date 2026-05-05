import { motion } from "framer-motion";
import { Cog, Gem, Award } from "lucide-react";

const features = [
  { icon: Cog, title: "Precision Engineering", desc: "Movements calibrated to within ±0.5 seconds per day, assembled by master technicians." },
  { icon: Gem, title: "Premium Materials", desc: "Sapphire crystal. 316L surgical steel. Hand-finished sapphire indices and 22K gold accents." },
  { icon: Award, title: "Made in India Legacy", desc: "Forty years of horology born in Bengaluru — a tradition of quiet, deliberate craftsmanship." },
];

export function Features() {
  return (
    <section className="relative overflow-hidden bg-onyx py-32 md:py-40">
      <div className="absolute inset-0 opacity-30" style={{ background: "var(--gradient-radial-glow)" }} />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <div className="hairline mb-5 text-[0.65rem] text-gold">The Standard</div>
          <h2 className="font-display text-4xl font-light leading-tight md:text-5xl">
            Excellence in <span className="italic gradient-gold-text">every detail.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-onyx p-10 transition-colors duration-500 hover:bg-background md:p-12"
            >
              <div className="mb-8 flex h-14 w-14 items-center justify-center border border-gold/30 transition-all duration-500 group-hover:border-gold group-hover:bg-gold/5">
                <f.icon className="h-6 w-6 text-gold" strokeWidth={1.2} />
              </div>
              <div className="hairline mb-3 text-[0.55rem] text-muted-foreground">0{i + 1} / 03</div>
              <h3 className="mb-4 font-display text-2xl text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
