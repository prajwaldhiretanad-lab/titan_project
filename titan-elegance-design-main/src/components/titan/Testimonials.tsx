import { motion } from "framer-motion";
import { useState } from "react";

const reviews = [
  { quote: "An heirloom in the making. The finish is impossibly refined — every glance feels intentional.", name: "Aarav Mehta", role: "Architect, Mumbai" },
  { quote: "I've worn Swiss watches for years. My Titan Edge sits beside them as an equal, with a soul that is unmistakably Indian.", name: "Priya Raghavan", role: "Investor, Bengaluru" },
  { quote: "The detail in the dial work is extraordinary. It is not jewellery. It is engineering presented as art.", name: "Karan Shah", role: "Creative Director, Delhi" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const r = reviews[i];
  return (
    <section id="stories" className="relative bg-onyx py-32 md:py-40">
      <div className="mx-auto max-w-5xl px-6 text-center md:px-10">
        <div className="hairline mb-12 text-[0.65rem] text-gold">Worn & Loved</div>
        <motion.blockquote
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl font-light leading-[1.3] text-foreground md:text-5xl"
        >
          <span className="text-gold">“</span>
          {r.quote}
          <span className="text-gold">”</span>
        </motion.blockquote>
        <motion.div
          key={r.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12"
        >
          <div className="font-display text-lg text-foreground">{r.name}</div>
          <div className="hairline mt-1 text-[0.55rem] text-muted-foreground">{r.role}</div>
        </motion.div>

        <div className="mt-16 flex items-center justify-center gap-8">
          <button onClick={() => setI((i - 1 + reviews.length) % reviews.length)} className="hairline text-[0.6rem] text-muted-foreground transition-colors hover:text-gold">
            ← Prev
          </button>
          <div className="flex gap-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Review ${idx + 1}`}
                className={`h-px transition-all ${idx === i ? "w-12 bg-gold" : "w-6 bg-border"}`}
              />
            ))}
          </div>
          <button onClick={() => setI((i + 1) % reviews.length)} className="hairline text-[0.6rem] text-muted-foreground transition-colors hover:text-gold">
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
