import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import craft from "@/assets/craftsmanship.jpg";

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} id="heritage" className="relative bg-background py-32 md:py-40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 md:grid-cols-12 md:px-10 lg:gap-24">
        <div className="relative md:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-[-12%]">
              <img
                src={craft}
                alt="A Titan master craftsman assembling a movement by hand"
                loading="lazy"
                width={1280}
                height={1280}
                className="h-full w-full object-cover"
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/20" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden border border-gold bg-background px-6 py-5 md:block">
            <div className="font-display text-4xl gradient-gold-text">40+</div>
            <div className="hairline mt-1 text-[0.55rem] text-muted-foreground">Years of Craft</div>
          </div>
        </div>

        <div className="md:col-span-6 md:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9 }}
          >
            <div className="hairline mb-5 flex items-center gap-3 text-[0.65rem] text-gold">
              <span className="h-px w-10 bg-gold" /> Our Heritage
            </div>
            <h2 className="font-display text-4xl font-light leading-[1.1] md:text-6xl">
              A legacy <br />
              measured in <span className="italic gradient-gold-text">moments.</span>
            </h2>
            <div className="mt-10 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                Born in Bengaluru in 1984, Titan reimagined what an Indian timepiece could be — uniting Swiss-grade precision with the soul of Indian artistry. Every Titan watch passes through 192 hands before it reaches yours.
              </p>
              <p>
                From the first quartz movement we ever shipped to the skeletonised tourbillons of today, our atelier has remained committed to a single belief: time is not consumed, it is composed.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-10">
              {[
                ["192", "Hands per watch"],
                ["1984", "Founded"],
                ["75M+", "Wrists worldwide"],
              ].map(([k, v]) => (
                <div key={v}>
                  <div className="font-display text-3xl gradient-gold-text">{k}</div>
                  <div className="hairline mt-1 text-[0.55rem] text-muted-foreground">{v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
