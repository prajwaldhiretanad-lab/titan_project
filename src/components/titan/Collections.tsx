import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import formal from "@/assets/watch-formal.jpg";
import smart from "@/assets/watch-smart.jpg";
import gold from "@/assets/watch-gold.jpg";
import casual from "@/assets/watch-casual.jpg";
import nebula from "@/assets/watch-nebula.png";
import xylys from "@/assets/watch-xylys.png";
import edge from "@/assets/watch-edge.png";
import raga from "@/assets/watch-raga.png";
import pinkletImg from "@/assets/watch-pinklet.png";
import genzVibe from "@/assets/genz-vibe.png";
import genzMatrix from "@/assets/genz-matrix.png";
import genzNeon from "@/assets/genz-neon.png";
import genzPro from "@/assets/genz-pro.png";
import genzPulse from "@/assets/genz-pulse.png";
import genzAura from "@/assets/genz-aura.png";
import genzGravity from "@/assets/genz-gravity.png";
import genzZenith from "@/assets/genz-zenith.png";
import genzVortex from "@/assets/genz-vortex.png";
import genzCyber from "@/assets/genz-cyber.png";
import menOctane from "@/assets/men-octane.png";
import menRegalia from "@/assets/men-regalia.png";
import menClassique from "@/assets/men-classique.png";
import womenViva from "@/assets/women-viva.png";
import boysRacer from "@/assets/boys-racer.png";
import girlsGarden from "@/assets/girls-garden.png";
import kidsFun from "@/assets/kids-fun.png";
import womenRaga from "@/assets/women-raga.png";
import boysCasual from "@/assets/boys-casual.png";
import kidsPixel from "@/assets/kids-pixel.png";

const EASE = [0.22, 1, 0.36, 1] as const;

export type Category = "All" | "Men" | "Women" | "GENZ G" | "Boys" | "Girls" | "Kids";

const categories: Category[] = ["All", "Men", "Women", "GENZ G", "Boys", "Girls", "Kids"];

const items = [
  /* ═══════════════ MEN (10) ═══════════════ */
  { name: "Formal",       brand: "Titan",          tag: "Classic",          desc: "Refined silhouettes for the boardroom.",       price: "₹ 12,400",   img: formal, code: "M01", id: "formal",        category: "Men" as Category },
  { name: "Smart",        brand: "Titan",          tag: "Hybrid",           desc: "Mechanical soul. Connected mind.",             price: "₹ 18,900",   img: smart,  code: "M02", id: "smart",         category: "Men" as Category },
  { name: "Luxury",       brand: "Titan",          tag: "Gold",             desc: "22-karat artistry on the wrist.",              price: "₹ 64,500",   img: gold,   code: "M03", id: "luxury",        category: "Men" as Category },
  { name: "Edge",         brand: "Titan Edge",     tag: "Ultra-Slim",       desc: "World's slimmest — 3.5mm.",                   price: "₹ 28,500",   img: edge,   code: "M04", id: "edge",          category: "Men" as Category },
  { name: "Xylys",        brand: "Titan Xylys",    tag: "Swiss Prestige",   desc: "COSC-certified Swiss made precision.",         price: "₹ 42,000",   img: xylys,  code: "M05", id: "xylys",         category: "Men" as Category },
  { name: "Octane",       brand: "Titan",          tag: "Chronograph",      desc: "Multi-dial chrono for the fast lane.",         price: "₹ 14,995",   img: menOctane, code: "M06", id: "octane",        category: "Men" as Category },
  { name: "Regalia",      brand: "Titan",          tag: "Heritage",         desc: "Roman numerals. Timeless gravitas.",           price: "₹ 22,500",   img: menRegalia, code: "M07", id: "regalia",       category: "Men" as Category },
  { name: "Classique",    brand: "Titan",          tag: "Dress",            desc: "Slim dress watch with guilloché dial.",        price: "₹ 16,800",   img: menClassique, code: "M08", id: "classique",     category: "Men" as Category },
  { name: "Karishma",     brand: "Titan",          tag: "Everyday",         desc: "Everyday elegance at an honest price.",        price: "₹ 4,295",    img: casual, code: "M09", id: "karishma",      category: "Men" as Category },
  { name: "Maritime",     brand: "Titan",          tag: "Diver",            desc: "200m dive-rated. Luminous bezel.",             price: "₹ 19,900",   img: edge,   code: "M10", id: "maritime",      category: "Men" as Category },

  /* ═══════════════ WOMEN (11) ═══════════════ */
  { name: "Raga",         brand: "Titan Raga",     tag: "Women's Haute",    desc: "Every facet, a story of grace.",               price: "₹ 32,000",   img: womenRaga, code: "W01", id: "raga",          category: "Women" as Category },
  { name: "Nebula",       brand: "Titan Nebula",   tag: "Haute Horlogerie", desc: "Solid 18K gold. VS diamonds. Geneva Seal.",   price: "₹ 1,85,000", img: nebula, code: "W02", id: "nebula",        category: "Women" as Category },
  { name: "Raga Viva",    brand: "Titan Raga",     tag: "Modern",           desc: "Contemporary curves, bold femininity.",        price: "₹ 12,500",   img: womenViva, code: "W03", id: "raga-viva",     category: "Women" as Category },
  { name: "Raga Moonlight",brand: "Titan Raga",    tag: "Celestial",        desc: "Moonphase dial with pearl lustre.",            price: "₹ 28,000",   img: nebula, code: "W04", id: "raga-moonlight",category: "Women" as Category },
  { name: "Purple",       brand: "Titan",          tag: "Everyday",         desc: "Colourful, light, designed for her.",           price: "₹ 3,995",    img: xylys,  code: "W05", id: "purple",        category: "Women" as Category },
  { name: "Neo Curve",    brand: "Titan",          tag: "Slim",             desc: "Minimalist bracelet-watch fusion.",             price: "₹ 8,500",    img: edge,   code: "W06", id: "neo-curve",     category: "Women" as Category },
  { name: "Celestia",     brand: "Titan",          tag: "Starlight",        desc: "Diamond-dust dial inspired by constellations.", price: "₹ 45,000",   img: gold,   code: "W07", id: "celestia",      category: "Women" as Category },
  { name: "Raga Chic",    brand: "Titan Raga",     tag: "Fashion",          desc: "Runway-ready. Statement bracelet design.",      price: "₹ 18,500",   img: raga,   code: "W08", id: "raga-chic",     category: "Women" as Category },
  { name: "Enchante",     brand: "Titan",          tag: "Filigree",         desc: "Intricate filigree case, vintage soul.",        price: "₹ 24,000",   img: nebula, code: "W09", id: "enchante",      category: "Women" as Category },
  { name: "Work Wear",    brand: "Titan",          tag: "Professional",     desc: "Sleek steel. Boardroom confidence.",            price: "₹ 6,800",    img: formal, code: "W10", id: "workwear-w",    category: "Women" as Category },
  { name: "Pinklet",     brand: "Titan Nebula",   tag: "Love Edition",     desc: "A love story, written in rose gold.",            price: "₹ 52,500",   img: pinkletImg, code: "W11", id: "pinklet",    category: "Women" as Category },

  /* ═══════════════ GENZ G (10) ═══════════════ */
  { name: "Smart Vibe",   brand: "Titan",          tag: "Smart",            desc: "Next-gen tech for the digital native.",         price: "₹ 15,900",   img: genzVibe,  code: "Z01", id: "smart-vibe",    category: "GENZ G" as Category },
  { name: "Matrix",       brand: "Titan",          tag: "Digital",          desc: "Retro-futuristic digital display.",             price: "₹ 7,500",    img: genzMatrix, code: "Z02", id: "matrix",        category: "GENZ G" as Category },
  { name: "Neon Flux",    brand: "Titan",          tag: "Modern",           desc: "Glow-in-the-dark neon accents.",                price: "₹ 6,200",    img: genzNeon,   code: "Z03", id: "neon-flux",     category: "GENZ G" as Category },
  { name: "Connected Pro",brand: "Titan",          tag: "Smart",            desc: "Ultimate connectivity. Zero compromise.",       price: "₹ 21,500",   img: genzPro,   code: "Z04", id: "connected-pro", category: "GENZ G" as Category },
  { name: "Pixel Pulse",  brand: "Titan",          tag: "Smart",            desc: "Every beat tracked. Every goal met.",           price: "₹ 12,800",   img: genzPulse,   code: "Z05", id: "pixel-pulse",   category: "GENZ G" as Category },
  { name: "Aura",         brand: "Titan",          tag: "Modern",           desc: "Minimalist design for the aesthetic-driven.",   price: "₹ 9,400",    img: genzAura,    code: "Z06", id: "aura",          category: "GENZ G" as Category },
  { name: "Gravity",      brand: "Titan",          tag: "Smart",            desc: "Defy limits with advanced motion tracking.",     price: "₹ 17,200",   img: genzGravity,   code: "Z07", id: "gravity",       category: "GENZ G" as Category },
  { name: "Zenith",       brand: "Titan",          tag: "Modern",           desc: "Reach the peak of modern craftsmanship.",       price: "₹ 11,500",   img: genzZenith, code: "Z08", id: "zenith",        category: "GENZ G" as Category },
  { name: "Vortex",       brand: "Titan",          tag: "Digital",          desc: "Circular digital display. Bold interface.",      price: "₹ 8,900",    img: genzVortex, code: "Z09", id: "vortex",        category: "GENZ G" as Category },
  { name: "Cyber",        brand: "Titan",          tag: "Smart",            desc: "Wear the future. Control your world.",           price: "₹ 19,900",   img: genzCyber,   code: "Z10", id: "cyber",         category: "GENZ G" as Category },

  /* ═══════════════ BOYS (10) ═══════════════ */
  { name: "Casual",       brand: "Titan",          tag: "Youth",            desc: "Bold, vivid, made for movement.",               price: "₹ 6,800",    img: boysCasual, code: "B01", id: "casual",        category: "Boys" as Category },
  { name: "Zoop Racer",   brand: "Titan Zoop",     tag: "Sport",            desc: "Rugged chrono built for adventure.",            price: "₹ 3,200",    img: boysRacer, code: "B02", id: "zoop-racer",    category: "Boys" as Category },
  { name: "Dash",         brand: "Titan",          tag: "Active",           desc: "Track-ready stopwatch with lap counters.",      price: "₹ 4,500",    img: edge,   code: "B03", id: "dash",          category: "Boys" as Category },
  { name: "Anthracite",   brand: "Titan",          tag: "Urban",            desc: "Matte-black dial with neon accents.",           price: "₹ 5,200",    img: formal, code: "B04", id: "anthracite",    category: "Boys" as Category },
  { name: "Bolt",         brand: "Titan",          tag: "Digital",          desc: "Digital-analogue combo for tech lovers.",        price: "₹ 3,800",    img: smart,  code: "B05", id: "bolt",          category: "Boys" as Category },
  { name: "Surf",         brand: "Titan",          tag: "Water Sport",      desc: "100m water-proof. Built for the waves.",        price: "₹ 4,900",    img: casual, code: "B06", id: "surf",          category: "Boys" as Category },
  { name: "Terrain",      brand: "Titan",          tag: "Outdoor",          desc: "Compass, altimeter, adventure-ready.",          price: "₹ 6,200",    img: edge,   code: "B07", id: "terrain",       category: "Boys" as Category },
  { name: "Arcade",       brand: "Titan Zoop",     tag: "Gaming",           desc: "Pixel-art dial for young gamers.",              price: "₹ 2,495",    img: gold,   code: "B08", id: "arcade",        category: "Boys" as Category },
  { name: "Striker",      brand: "Titan",          tag: "Football",         desc: "Stopwatch chrono in football colours.",         price: "₹ 3,600",    img: casual, code: "B09", id: "striker",       category: "Boys" as Category },
  { name: "Turbo",        brand: "Titan",          tag: "Racing",           desc: "Tachymeter bezel, racing-stripe dial.",         price: "₹ 5,800",    img: smart,  code: "B10", id: "turbo",         category: "Boys" as Category },

  /* ═══════════════ GIRLS (10) ═══════════════ */
  { name: "Raga Garden",  brand: "Titan Raga",     tag: "Floral",           desc: "Botanical dials, pastel tones, pure charm.",    price: "₹ 8,900",    img: girlsGarden, code: "G01", id: "raga-garden",   category: "Girls" as Category },
  { name: "Sparkle",      brand: "Titan",          tag: "Charm",            desc: "Crystal-set bezels that catch every light.",     price: "₹ 5,600",    img: nebula, code: "G02", id: "sparkle",       category: "Girls" as Category },
  { name: "Candy",        brand: "Titan",          tag: "Fun",              desc: "Candy-bright colours, playful dials.",           price: "₹ 4,200",    img: gold,   code: "G03", id: "candy",         category: "Girls" as Category },
  { name: "Butterfly",    brand: "Titan",          tag: "Whimsy",           desc: "Enamel butterfly motif on mother-of-pearl.",    price: "₹ 6,500",    img: raga,   code: "G04", id: "butterfly",     category: "Girls" as Category },
  { name: "Starlet",      brand: "Titan",          tag: "Glitter",          desc: "Glitter-infused dial for everyday sparkle.",     price: "₹ 3,800",    img: nebula, code: "G05", id: "starlet",       category: "Girls" as Category },
  { name: "Blossom",      brand: "Titan",          tag: "Spring",           desc: "Watercolour floral print, slim bracelet.",       price: "₹ 5,200",    img: xylys,  code: "G06", id: "blossom",       category: "Girls" as Category },
  { name: "Charm Bangle", brand: "Titan",          tag: "Bangle",           desc: "Watch meets bangle — jewellery first.",          price: "₹ 7,400",    img: gold,   code: "G07", id: "charm-bangle",  category: "Girls" as Category },
  { name: "Fairy",        brand: "Titan Zoop",     tag: "Fantasy",          desc: "Fairy-tale motifs for little dreamers.",         price: "₹ 2,995",    img: raga,   code: "G08", id: "fairy",         category: "Girls" as Category },
  { name: "Petal",        brand: "Titan",          tag: "Minimalist",       desc: "Clean petal-pink dial, rose-gold hands.",        price: "₹ 4,800",    img: edge,   code: "G09", id: "petal",         category: "Girls" as Category },
  { name: "Twinkle",      brand: "Titan",          tag: "Evening",          desc: "Swarovski-set bezel for special occasions.",     price: "₹ 9,500",    img: nebula, code: "G10", id: "twinkle",       category: "Girls" as Category },

  /* ═══════════════ KIDS (10) ═══════════════ */
  { name: "Zoop Fun",     brand: "Titan Zoop",     tag: "Cartoon",          desc: "Superhero & cartoon dials kids love.",           price: "₹ 1,495",    img: kidsFun, code: "K01", id: "zoop-fun",      category: "Kids" as Category },
  { name: "Zoop Glow",    brand: "Titan Zoop",     tag: "Light-Up",         desc: "Glow-in-the-dark hands for tiny explorers.",    price: "₹ 1,795",    img: smart,  code: "K02", id: "zoop-glow",     category: "Kids" as Category },
  { name: "Zoop Pixel",   brand: "Titan Zoop",     tag: "Digital",          desc: "Digital display, alarm & timer for school.",     price: "₹ 1,995",    img: kidsPixel, code: "K03", id: "zoop-pixel",    category: "Kids" as Category },
  { name: "Zoop Space",   brand: "Titan Zoop",     tag: "Galaxy",           desc: "Rocket-ship dial with planet hour markers.",    price: "₹ 1,695",    img: edge,   code: "K04", id: "zoop-space",    category: "Kids" as Category },
  { name: "Zoop Dino",    brand: "Titan Zoop",     tag: "Jurassic",         desc: "Dinosaur 3D dial for little paleontologists.",  price: "₹ 1,595",    img: casual, code: "K05", id: "zoop-dino",     category: "Kids" as Category },
  { name: "Zoop Ocean",   brand: "Titan Zoop",     tag: "Sea Life",         desc: "Underwater-themed dial with fish markers.",     price: "₹ 1,495",    img: gold,   code: "K06", id: "zoop-ocean",    category: "Kids" as Category },
  { name: "Zoop Safari",  brand: "Titan Zoop",     tag: "Wildlife",         desc: "Safari animal prints, earthy tones.",            price: "₹ 1,695",    img: xylys,  code: "K07", id: "zoop-safari",   category: "Kids" as Category },
  { name: "Zoop Rainbow", brand: "Titan Zoop",     tag: "Colour",           desc: "Rainbow bezel and multi-colour strap.",          price: "₹ 1,395",    img: raga,   code: "K08", id: "zoop-rainbow",  category: "Kids" as Category },
  { name: "Zoop Sporty",  brand: "Titan Zoop",     tag: "Mini Sport",       desc: "Tiny chronograph for active toddlers.",          price: "₹ 1,895",    img: smart,  code: "K09", id: "zoop-sporty",   category: "Kids" as Category },
  { name: "Zoop Emoji",   brand: "Titan Zoop",     tag: "Expression",       desc: "Emoji hour markers — fun meets function.",       price: "₹ 1,295",    img: nebula, code: "K10", id: "zoop-emoji",    category: "Kids" as Category },
];

export function Collections() {
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All" ? items : items.filter((w) => w.category === active);

  return (
    <section id="collections" className="relative bg-background py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mb-20 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="hairline mb-5 flex items-center gap-3 text-[0.65rem] text-gold">
              <span className="h-px w-10 bg-gold" /> The Collections
            </div>
            <h2 className="font-display text-4xl font-light leading-tight md:text-6xl">
              Sixty worlds.<br />
              <span className="italic gradient-gold-text">One legacy.</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            From everyday elegance to India's most exquisite haute horlogerie — discover the Titan universe of timepieces for everyone.
          </p>
        </motion.div>

        {/* ───── Category Tabs ───── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-14 flex flex-wrap items-center gap-2 md:gap-3"
        >
          {categories.map((cat) => {
            const isActive = cat === active;
            return (
              <button
                key={cat}
                id={`filter-${cat.toLowerCase()}`}
                onClick={() => setActive(cat)}
                className={`
                  relative hairline px-5 py-2.5 text-[0.7rem] border transition-all duration-300
                  ${isActive
                    ? "border-gold text-gold bg-gold/10"
                    : "border-border text-muted-foreground hover:border-gold/50 hover:text-gold"
                  }
                `}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute inset-0 border border-gold bg-gold/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}

          {/* Active count badge */}
          <span className="ml-3 hairline text-[0.6rem] text-muted-foreground/60">
            {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
          </span>
        </motion.div>

        {/* ───── Watch Grid ───── */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {filtered.map((it, i) => (
              <CollectionCard key={it.id} item={it} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}

interface CardItem {
  name: string;
  brand: string;
  tag: string;
  desc: string;
  price: string;
  img: string;
  code: string;
  id: string;
  category: Category;
}

function CollectionCard({ item: it, index: i }: { item: CardItem; index: number }) {
  const isPinklet = it.id === "pinklet";
  const categoryColor: Record<Category, string> = {
    All:    "",
    Men:    "bg-blue-500/10 text-blue-400 border-blue-500/30",
    Women:  "bg-pink-500/10 text-pink-400 border-pink-500/30",
    "GENZ G": "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
    Boys:   "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    Girls:  "bg-purple-500/10 text-purple-400 border-purple-500/30",
    Kids:   "bg-amber-500/10 text-amber-400 border-amber-500/30",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: Math.min(i * 0.06, 0.5), ease: EASE }}
      layout
    >
      <Link
        to="/watch/$watchId"
        params={{ watchId: it.id }}
        id={`collection-card-${it.id}`}
        className={`group relative block overflow-hidden border bg-onyx cursor-pointer transition-colors duration-500 ${isPinklet ? 'border-pink-500/30 hover:border-pink-500/60' : 'border-border hover:border-gold/50'}`}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-background">
          <img
            src={it.img}
            alt={`${it.brand} ${it.name} ${it.tag} watch`}
            loading="lazy"
            width={1024}
            height={1280}
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-60" />
          
          {/* Cinematic Hover Overlay (Reveal Model & Purpose) */}
          <div className="absolute inset-0 z-20 flex flex-col justify-center px-8 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:backdrop-blur-md bg-background/60">
             <div className="flex flex-col gap-4 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
               <div className="hairline text-[0.5rem] text-gold uppercase tracking-[0.2em]">{it.brand}</div>
               <h4 className="font-display text-3xl font-light text-foreground">{it.name}</h4>
               <div className={`h-px w-10 ${isPinklet ? 'bg-pink-400' : 'bg-gold'}`} />
               <p className="text-sm leading-relaxed text-foreground/90 italic font-light">
                 {it.desc}
               </p>
               <div className="mt-4 hairline text-[0.55rem] text-gold tracking-widest">DISCOVER PRECISION →</div>
             </div>
          </div>

          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" style={{ background: isPinklet ? "radial-gradient(circle at center, rgba(244,114,182,0.15) 0%, transparent 70%)" : "var(--gradient-radial-glow)" }} />

          {/* Code badge */}
          <div className={`absolute left-5 top-5 hairline text-[0.55rem] z-30 ${isPinklet ? 'text-pink-400' : 'text-gold'}`}>N°{it.code}</div>

          {/* Category badge */}
          <div className={`absolute right-5 top-5 hairline border backdrop-blur-sm px-2.5 py-1 text-[0.5rem] z-30 ${categoryColor[it.category]}`}>
             {isPinklet && <span className="mr-1">♥</span>}{it.category}
          </div>

          {/* Hover arrow (bottom right) */}
          <div className="absolute right-5 bottom-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 z-30">
            <span className={`${isPinklet ? 'text-pink-400' : 'text-gold'} text-lg`}>→</span>
          </div>
        </div>

        <div className="relative p-6 transition-all duration-500 group-hover:translate-y-1">
          <div className="hairline mb-1 text-[0.5rem] text-muted-foreground/60">{it.brand}</div>
          <div className={`hairline mb-2 text-[0.55rem] ${isPinklet ? 'text-pink-400/70' : 'text-muted-foreground'}`}>{it.tag}</div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className={`font-display text-2xl text-foreground transition-colors ${isPinklet ? 'group-hover:text-pink-400' : 'group-hover:text-gold'}`}>{it.name}</h3>
            <span className="text-xs text-muted-foreground">{it.price}</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground line-clamp-1 transition-opacity duration-500 group-hover:opacity-0">{it.desc}</p>
          <div className={`mt-5 flex items-center gap-2 ${isPinklet ? 'text-pink-400' : 'text-gold'}`}>
            <span className="hairline text-[0.6rem]">{isPinklet ? "Love Story" : "Explore"}</span>
            <span className={`h-px w-6 transition-all duration-500 group-hover:w-12 ${isPinklet ? 'bg-pink-400' : 'bg-gold'}`} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
