import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a href="#" className="flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-tight text-foreground">Titan</span>
          <span className="hairline text-[0.55rem] text-gold">EST·1984</span>
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {["Collections", "Heritage", "Craft", "Stories"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hairline text-[0.7rem] text-muted-foreground transition-colors hover:text-gold">
              {l}
            </a>
          ))}
        </nav>
        <a
          href="#cta"
          className="hairline rounded-none border border-gold/40 px-5 py-2.5 text-[0.65rem] text-gold transition-all hover:bg-gold hover:text-primary-foreground"
        >
          Shop Now
        </a>
      </div>
    </motion.header>
  );
}
