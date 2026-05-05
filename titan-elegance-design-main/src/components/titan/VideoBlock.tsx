import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import hero from "@/assets/hero-watch.jpg";

export function VideoBlock() {
  const [isOpen, setIsOpen] = useState(false);

  // Lock scroll when video is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <section className="relative h-[80vh] w-full overflow-hidden bg-background">
      {/* Cinematic background */}
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img src={hero} alt="Titan brand film" loading="lazy" width={1920} height={1080} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-background/70" />
      </motion.div>

      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2 }}
        >
          <div className="hairline mb-6 text-[0.6rem] text-gold uppercase tracking-[0.3em]">A Titan Film</div>
          <h2 className="font-display text-5xl font-light leading-tight md:text-7xl">
            Time is more than <br /><span className="italic gradient-gold-text">moments.</span>
          </h2>
          <button 
            onClick={() => setIsOpen(true)}
            id="watch-film-button"
            className="group mt-12 inline-flex items-center gap-4 focus:outline-none"
          >
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 transition-all group-hover:border-gold group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              <span className="absolute inset-0 rounded-full bg-gold/10 transition-transform group-hover:scale-110" />
              <svg viewBox="0 0 24 24" className="relative ml-1 h-5 w-5 fill-gold transition-transform group-hover:scale-110"><path d="M5 3l14 9-14 9V3z" /></svg>
            </span>
            <span className="hairline text-[0.65rem] text-foreground transition-colors group-hover:text-gold uppercase tracking-widest">Watch the film</span>
          </button>
        </motion.div>
      </div>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl px-4 md:px-10"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative aspect-video w-full max-w-6xl overflow-hidden rounded-sm border border-gold/20 bg-onyx shadow-2xl"
            >
              <iframe
                src="https://www.youtube.com/embed/a6Z0XTuJvG0?autoplay=1&rel=0&modestbranding=1"
                title="Titan Brand Film"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-background/20 text-foreground backdrop-blur-md transition-all hover:bg-gold hover:text-primary-foreground"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
            
            {/* Click outside to close */}
            <div className="absolute inset-0 -z-10" onClick={() => setIsOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
