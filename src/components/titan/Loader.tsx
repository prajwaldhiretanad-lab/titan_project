import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative h-20 w-20">
              <div className="absolute inset-0 rounded-full border border-gold/20" />
              <div className="absolute inset-0 rounded-full border-t border-gold spin-slow" />
              <div className="absolute inset-3 rounded-full border-t border-gold/60 spin-slow" style={{ animationDuration: "3s", animationDirection: "reverse" }} />
              <div className="absolute inset-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
            </div>
            <div className="hairline text-[0.65rem] text-gold">Titan • Since 1984</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
