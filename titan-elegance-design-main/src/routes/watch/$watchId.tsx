import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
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
import { useState, useEffect, useMemo } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export const watches = {
  formal: {
    id: "formal",
    name: "Formal",
    brand: "Titan",
    collection: "Classic",
    tagline: "Refined silhouettes for the boardroom.",
    price: "₹ 12,400",
    code: "01",
    img: formal,
    description:
      "The Formal collection embodies understated luxury — slim profiles, clean dials, and sapphire crystal glass that catches light without demanding it. Crafted for those who let precision speak for itself.",
    features: [
      { label: "Movement", value: "Swiss Quartz, ±15 sec/month" },
      { label: "Case", value: "316L Stainless Steel, 40mm" },
      { label: "Crystal", value: "Sapphire with AR coating" },
      { label: "Water Resistance", value: "50m / 5 ATM" },
      { label: "Strap", value: "Italian leather, quick-release" },
      { label: "Warranty", value: "2 years" },
    ],
    highlights: [
      "Precision calibrated movement",
      "Scratch-resistant sapphire crystal",
      "Hand-stitched Italian leather strap",
      "Luminous hands for low-light legibility",
    ],
  },
  octane: {
    id: "octane",
    name: "Octane",
    brand: "Titan",
    collection: "Chronograph",
    tagline: "Multi-dial chrono for the fast lane.",
    price: "₹ 14,995",
    code: "06",
    img: menOctane,
    description:
      "The Octane Chronograph is engineered for the adrenaline seeker. With three precision sub-dials, a tachymeter bezel, and a robust stainless steel build, it's a statement of speed and technical mastery on the wrist.",
    features: [
      { label: "Movement", value: "High-Precision Quartz Chronograph" },
      { label: "Case", value: "316L Brushed Steel, 44mm" },
      { label: "Functions", value: "Stopwatch, Date, 24-hr Dial" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
      { label: "Strap", value: "Oyster-style steel bracelet" },
      { label: "Warranty", value: "2 years" },
    ],
    highlights: [
      "Racing-inspired chronograph",
      "Tachymeter bezel for speed tracking",
      "Luminous hands & markers",
      "Surgical-grade steel build",
    ],
  },
  regalia: {
    id: "regalia",
    name: "Regalia",
    brand: "Titan",
    collection: "Heritage",
    tagline: "Roman numerals. Timeless gravitas.",
    price: "₹ 22,500",
    code: "07",
    img: menRegalia,
    description:
      "Regalia represents the pinnacle of Titan's heritage design. Featuring traditional Roman numerals, a gold-toned case, and a genuine crocodile leather strap, it's a watch for those who value timeless elegance over fleeting trends.",
    features: [
      { label: "Movement", value: "Japanese Quartz" },
      { label: "Case", value: "Gold-plated Stainless Steel, 41mm" },
      { label: "Dial", value: "Matte White, Roman Numerals" },
      { label: "Strap", value: "Genuine Crocodile Leather" },
      { label: "Crystal", value: "Domed Mineral" },
      { label: "Warranty", value: "2 years" },
    ],
    highlights: [
      "Heritage-inspired design",
      "Gold-plated finish",
      "Genuine leather strap",
      "Classic Roman numerals",
    ],
  },
  smart: {
    id: "smart",
    name: "Smart",
    brand: "Titan",
    collection: "Hybrid",
    tagline: "Mechanical soul. Connected mind.",
    price: "₹ 18,900",
    code: "02",
    img: smart,
    description:
      "The Smart Hybrid bridges the analogue world and the digital future. A traditional mechanical movement at its heart, paired with discreet smart functions — notifications, health tracking, and a 14-day battery life — all behind a classic face.",
    features: [
      { label: "Movement", value: "Hybrid Mechanical + Smart Module" },
      { label: "Case", value: "Titanium Alloy, 42mm" },
      { label: "Crystal", value: "Gorilla Glass DX+" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
      { label: "Battery", value: "14-day smartwatch mode" },
      { label: "Connectivity", value: "Bluetooth 5.3, NFC" },
    ],
    highlights: [
      "Silent notifications without phone",
      "Heart rate & SpO2 monitoring",
      "GPS-connected via companion app",
      "Over-the-air firmware updates",
    ],
  },
  luxury: {
    id: "luxury",
    name: "Luxury",
    brand: "Titan",
    collection: "Gold",
    tagline: "22-karat artistry on the wrist.",
    price: "₹ 64,500",
    code: "03",
    img: gold,
    description:
      "A statement of heritage and mastery. The Luxury Gold is crafted with 22-karat gold accents, a hand-engraved caseback, and a tourbillon-inspired skeleton dial. Each piece takes 192 hands and 40 days to complete.",
    features: [
      { label: "Movement", value: "Swiss Automatic, ETA 2824-2" },
      { label: "Case", value: "22K Gold-plated, 41mm" },
      { label: "Crystal", value: "Dome sapphire, double AR" },
      { label: "Water Resistance", value: "30m / 3 ATM" },
      { label: "Dial", value: "Hand-painted guilloché" },
      { label: "Warranty", value: "5 years" },
    ],
    highlights: [
      "Hand-engraved caseback",
      "Skeleton dial with 192 components",
      "22-karat gold plating",
      "Individually numbered certificate",
    ],
  },
  casual: {
    id: "casual",
    name: "Casual",
    brand: "Titan",
    collection: "Youth",
    tagline: "Bold, vivid, made for movement.",
    price: "₹ 6,800",
    code: "04",
    img: casual,
    description:
      "For those who move fast and live bright. The Casual collection features bold colour pops, robust polycarbonate cases, and sport-tested durability — without sacrificing the craftsmanship Titan is known for.",
    features: [
      { label: "Movement", value: "Japanese Quartz, ±10 sec/month" },
      { label: "Case", value: "Reinforced Polycarbonate, 44mm" },
      { label: "Crystal", value: "Mineral glass, hardened" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
      { label: "Strap", value: "Silicone sport band, pin buckle" },
      { label: "Warranty", value: "2 years" },
    ],
    highlights: [
      "Shock-resistant construction",
      "200+ colour combinations",
      "Interchangeable strap system",
      "Luminescent SuperNova hands",
    ],
  },
  nebula: {
    id: "nebula",
    name: "Nebula",
    brand: "Titan Nebula",
    collection: "Haute Horlogerie",
    tagline: "Solid gold. Singular expression.",
    price: "₹ 1,85,000",
    code: "05",
    img: nebula,
    description:
      "Titan Nebula stands apart as India's finest horological achievement — watches crafted entirely in solid 18k gold, adorned with VS-clarity diamonds, and housing movements bearing the prestigious Geneva Seal. Each Nebula is a wearable heirloom, born of 400+ hours of master craftsmen's work.",
    features: [
      { label: "Movement", value: "Swiss Mechanical, Geneva Seal" },
      { label: "Case", value: "Solid 18K Rose Gold, 38mm" },
      { label: "Bezel", value: "VS-clarity diamond pavé, 0.42ct" },
      { label: "Crystal", value: "Scratch-proof dome sapphire" },
      { label: "Dial", value: "Guilloché, hand-painted enamel" },
      { label: "Warranty", value: "Lifetime service plan" },
    ],
    highlights: [
      "Solid 18K gold construction",
      "VS-clarity diamond pavé bezel",
      "Geneva Seal certified movement",
      "Individually hallmarked & certified",
    ],
  },
  xylys: {
    id: "xylys",
    name: "Xylys",
    brand: "Titan Xylys",
    collection: "Swiss Prestige",
    tagline: "Swiss precision. Indian soul.",
    price: "₹ 42,000",
    code: "06",
    img: xylys,
    description:
      "Xylys is Titan's Swiss-made collection, where ETA movements meet meticulous hand-finishing. Sunburst dials, exhibition casebacks, and premium alligator straps make each Xylys a conversation at first glance — the perfect bridge between Swiss horology and Indian luxury.",
    features: [
      { label: "Movement", value: "Swiss ETA 2836-2, COSC certified" },
      { label: "Case", value: "Brushed 316L Steel, 41mm" },
      { label: "Crystal", value: "Anti-reflective sapphire" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
      { label: "Strap", value: "Hornback alligator, deployant clasp" },
      { label: "Warranty", value: "3 years, international" },
    ],
    highlights: [
      "COSC-certified Swiss movement",
      "Exhibition skeleton caseback",
      "Hornback alligator strap",
      "Numbered limited edition",
    ],
  },
  edge: {
    id: "edge",
    name: "Edge",
    brand: "Titan Edge",
    collection: "Ultra-Slim",
    tagline: "World's slimmest. Effortlessly eternal.",
    price: "₹ 28,500",
    code: "07",
    img: edge,
    description:
      "At just 3.5mm thin, the Titan Edge holds the world record for the slimmest watch ever created. Its movement, case, and dial are engineered as a single unified architecture — a masterclass in minimalism that redefines what a watch can be. No compromise. No excess.",
    features: [
      { label: "Movement", value: "Proprietary Titan Quartz, 1.15mm" },
      { label: "Case", value: "Aerospace-grade Titanium, 40mm" },
      { label: "Thickness", value: "3.5mm — World Record" },
      { label: "Crystal", value: "Anti-reflective flat sapphire" },
      { label: "Strap", value: "Satin-finished titanium bracelet" },
      { label: "Warranty", value: "3 years" },
    ],
    highlights: [
      "World record 3.5mm thickness",
      "Proprietary ultra-flat movement",
      "Aerospace-grade titanium case",
      "Patent-pending case architecture",
    ],
  },
  raga: {
    id: "raga",
    name: "Raga",
    brand: "Titan Raga",
    collection: "Women's Haute",
    tagline: "Every facet, a story of grace.",
    price: "₹ 32,000",
    code: "08",
    img: raga,
    description:
      "Titan Raga is India's most beloved women's luxury watch — a celebration of feminine artistry. Each dial is a canvas of mother-of-pearl, diamonds, and lacework, set in a rose-gold case that rests as gently on the wrist as a whisper. Crafted for the woman who defines her own era.",
    features: [
      { label: "Movement", value: "Swiss Quartz, ±10 sec/month" },
      { label: "Case", value: "18K Rose Gold-plated, 34mm" },
      { label: "Diamonds", value: "0.18ct, VS clarity, G-H colour" },
      { label: "Dial", value: "Mother-of-pearl, hand-set stones" },
      { label: "Bracelet", value: "Rose gold mesh, butterfly clasp" },
      { label: "Warranty", value: "2 years" },
    ],
    highlights: [
      "0.18ct VS-clarity diamonds",
      "Hand-set mother-of-pearl dial",
      "18K rose gold plating",
      "Wearable fine jewellery",
    ],
  },

  /* ── Women — Pinklet (The Love Watch) ──────────── */
  pinklet: {
    id: "pinklet",
    name: "Pinklet",
    brand: "Titan Nebula",
    collection: "Luxury · The Love Edition",
    tagline: "A love story, written in rose gold.",
    price: "₹ 52,500",
    code: "W11",
    img: pinkletImg,
    description:
      "Pinklet is more than a watch — it is a promise worn on the wrist. Conceived as a symbol of enduring love, every detail whispers devotion: an 18K rose-gold case cradling 0.30ct of pink sapphires and VS-clarity diamonds, a blush mother-of-pearl dial that blushes like a first confession, and an Italian satin strap as soft as a lover's touch. Gift it to say what words cannot.",
    features: [
      { label: "Movement", value: "Swiss Automatic, Sellita SW200" },
      { label: "Case", value: "18K Rose Gold, 36mm" },
      { label: "Gemstones", value: "0.30ct pink sapphires + VS diamonds" },
      { label: "Dial", value: "Blush mother-of-pearl, sunray finish" },
      { label: "Strap", value: "Italian satin, deployant clasp" },
      { label: "Engraving", value: "Free custom love message on caseback" },
    ],
    highlights: [
      "Symbol of eternal love",
      "Pink sapphire & diamond bezel",
      "Free love-message engraving",
      "Luxury gift box with rose petals",
    ],
  },

  /* ── Boys ────────────────────────────────────── */
  "zoop-racer": {
    id: "zoop-racer",
    name: "Zoop Racer",
    brand: "Titan Zoop",
    collection: "Sport",
    tagline: "Rugged chrono built for adventure.",
    price: "₹ 3,200",
    code: "09",
    img: smart,
    description:
      "The Zoop Racer is built for young adventurers. A shock-resistant polycarbonate case, bold racing-stripe dial, and chronograph sub-dials give boys a watch that can keep up with every playground sprint and weekend hike.",
    features: [
      { label: "Movement", value: "Japanese Quartz, ±15 sec/month" },
      { label: "Case", value: "Shock-resistant Polycarbonate, 36mm" },
      { label: "Crystal", value: "Hardened mineral glass" },
      { label: "Water Resistance", value: "50m / 5 ATM" },
      { label: "Strap", value: "Nylon sport band, velcro clasp" },
      { label: "Warranty", value: "1 year" },
    ],
    highlights: [
      "Shock-resistant construction",
      "Chronograph sub-dials",
      "Easy-read luminous hands",
      "Adjustable velcro strap",
    ],
  },
  dash: {
    id: "dash",
    name: "Dash",
    brand: "Titan",
    collection: "Active",
    tagline: "Track-ready stopwatch with lap counters.",
    price: "₹ 4,500",
    code: "10",
    img: edge,
    description:
      "The Dash is a sport-forward timepiece for active boys. Digital lap counter, water-resistant to 100m, and a bold dial that's easy to read mid-sprint. Whether it's track practice or weekend cycling, the Dash keeps time with precision and style.",
    features: [
      { label: "Movement", value: "Japanese Quartz, chronograph" },
      { label: "Case", value: "Brushed Steel & Resin, 38mm" },
      { label: "Crystal", value: "Mineral glass" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
      { label: "Strap", value: "Silicone sport band" },
      { label: "Warranty", value: "2 years" },
    ],
    highlights: [
      "Digital lap counter",
      "100m water resistance",
      "Lightweight resin build",
      "Bold high-contrast dial",
    ],
  },

  /* ── Girls ───────────────────────────────────── */
  "raga-garden": {
    id: "raga-garden",
    name: "Raga Garden",
    brand: "Titan Raga",
    collection: "Floral",
    tagline: "Botanical dials, pastel tones, pure charm.",
    price: "₹ 8,900",
    code: "11",
    img: raga,
    description:
      "Raga Garden brings nature to the wrist with hand-painted floral dials, pastel enamel accents, and rose-gold details. Designed for girls who love elegance with a touch of whimsy — a watch as delicate as a spring morning.",
    features: [
      { label: "Movement", value: "Japanese Quartz" },
      { label: "Case", value: "Rose Gold-plated Steel, 30mm" },
      { label: "Crystal", value: "Mineral glass" },
      { label: "Water Resistance", value: "30m / 3 ATM" },
      { label: "Strap", value: "Pastel leather, pin buckle" },
      { label: "Warranty", value: "1 year" },
    ],
    highlights: [
      "Hand-painted floral dial",
      "Rose gold plating",
      "Pastel leather strap",
      "Delicate feminine design",
    ],
  },
  sparkle: {
    id: "sparkle",
    name: "Sparkle",
    brand: "Titan",
    collection: "Charm",
    tagline: "Crystal-set bezels that catch every light.",
    price: "₹ 5,600",
    code: "12",
    img: nebula,
    description:
      "The Sparkle features a crystal-set bezel and shimmering dial that catch and refract light with every movement. It's designed for the girl who loves to shine — a first luxury timepiece that feels grown-up yet perfectly age-appropriate.",
    features: [
      { label: "Movement", value: "Japanese Quartz" },
      { label: "Case", value: "Crystal-set Steel, 28mm" },
      { label: "Crystal", value: "Mineral glass" },
      { label: "Water Resistance", value: "30m / 3 ATM" },
      { label: "Strap", value: "Mesh bracelet, fold-over clasp" },
      { label: "Warranty", value: "1 year" },
    ],
    highlights: [
      "Crystal-set bezel",
      "Shimmering dial finish",
      "Dainty mesh bracelet",
      "Perfect first luxury watch",
    ],
  },
  candy: {
    id: "candy",
    name: "Candy",
    brand: "Titan",
    collection: "Fun",
    tagline: "Candy-bright colours, playful dials.",
    price: "₹ 4,200",
    code: "13",
    img: gold,
    description:
      "Candy is pure joy on the wrist — bright pop colours, playful numeral fonts, and a lightweight build that girls love to wear every day. Available in six vibrant colour-ways that match every mood and outfit.",
    features: [
      { label: "Movement", value: "Japanese Quartz" },
      { label: "Case", value: "Colour-coated Alloy, 30mm" },
      { label: "Crystal", value: "Mineral glass" },
      { label: "Water Resistance", value: "30m / 3 ATM" },
      { label: "Strap", value: "Silicone colour-match band" },
      { label: "Warranty", value: "1 year" },
    ],
    highlights: [
      "Six vibrant colour-ways",
      "Playful numeral fonts",
      "Ultra-lightweight build",
      "Splash-resistant",
    ],
  },

  /* ── Kids ─────────────────────────────────────── */
  "zoop-fun": {
    id: "zoop-fun",
    name: "Zoop Fun",
    brand: "Titan Zoop",
    collection: "Cartoon",
    tagline: "Superhero & cartoon dials kids love.",
    price: "₹ 1,495",
    code: "14",
    img: casual,
    description:
      "Titan Zoop Fun puts kids' favourite superheroes and cartoon characters right on their wrist. Bold colours, shock-resistant cases, and easy-to-read dials make learning to tell time exciting. Designed for ages 4–10.",
    features: [
      { label: "Movement", value: "Japanese Quartz" },
      { label: "Case", value: "Shock-resistant Resin, 32mm" },
      { label: "Crystal", value: "Acrylic, shatter-proof" },
      { label: "Water Resistance", value: "30m / 3 ATM" },
      { label: "Strap", value: "Printed silicone, pin buckle" },
      { label: "Warranty", value: "1 year" },
    ],
    highlights: [
      "Licensed character dials",
      "Shock-resistant construction",
      "Easy-read hour markers",
      "Suitable for ages 4–10",
    ],
  },
  "zoop-glow": {
    id: "zoop-glow",
    name: "Zoop Glow",
    brand: "Titan Zoop",
    collection: "Light-Up",
    tagline: "Glow-in-the-dark hands for tiny explorers.",
    price: "₹ 1,795",
    code: "15",
    img: smart,
    description:
      "Zoop Glow lights up when the lights go out! Super-luminous hands and hour markers glow brightly in the dark, making bedtime stories and campfire nights extra magical. A fun, durable first watch for young explorers.",
    features: [
      { label: "Movement", value: "Japanese Quartz" },
      { label: "Case", value: "Polycarbonate, 30mm" },
      { label: "Crystal", value: "Acrylic, shatter-proof" },
      { label: "Glow", value: "Super-luminous hands & markers" },
      { label: "Strap", value: "Soft silicone, adjustable" },
      { label: "Warranty", value: "1 year" },
    ],
    highlights: [
      "Glow-in-the-dark display",
      "Super-luminous technology",
      "Soft adjustable strap",
      "Perfect for young explorers",
    ],
  },
  "zoop-pixel": {
    id: "zoop-pixel",
    name: "Zoop Pixel",
    brand: "Titan Zoop",
    collection: "Digital",
    tagline: "Digital display, alarm & timer for school.",
    price: "₹ 1,995",
    code: "16",
    img: formal,
    description:
      "The Zoop Pixel is a digital-first watch for tech-savvy kids. Features include a backlit LCD display, alarm, stopwatch, and countdown timer — perfect for school schedules and after-school activities. Water-resistant and built to last.",
    features: [
      { label: "Display", value: "Backlit LCD digital" },
      { label: "Case", value: "Reinforced Resin, 34mm" },
      { label: "Functions", value: "Alarm, stopwatch, countdown" },
      { label: "Water Resistance", value: "50m / 5 ATM" },
      { label: "Strap", value: "Durable resin band" },
      { label: "Warranty", value: "1 year" },
    ],
    highlights: [
      "Backlit LCD display",
      "Alarm & countdown timer",
      "50m water resistance",
      "Built for school & play",
    ],
  },

  /* ── Gen Z (10) ────────────────────────────────── */
  "smart-vibe": {
    id: "smart-vibe",
    name: "Smart Vibe",
    brand: "Titan",
    collection: "Smart",
    tagline: "Next-gen tech for the digital native.",
    price: "₹ 15,900",
    code: "Z01",
    img: genzVibe,
    description: "Designed for the always-connected, Smart Vibe features a high-refresh AMOLED display, 24/7 stress tracking, and seamless social media integration. It's more than a watch; it's your digital heartbeat.",
    features: [
      { label: "Display", value: "1.4\" AMOLED, 60Hz" },
      { label: "Battery", value: "10-day power reserve" },
      { label: "Sensors", value: "Bio-Tracker, Stress, SpO2" },
      { label: "Connectivity", value: "Wi-Fi, Bluetooth 5.4" },
      { label: "Apps", value: "Spotify, Strava, Titan OS" },
      { label: "Charging", value: "Wireless Magnetic" },
    ],
    highlights: [
      "AMOLED Always-on Display",
      "Social Notification Sync",
      "Real-time Stress Monitoring",
      "Interchangeable Neon Straps",
    ],
  },
  "matrix": {
    id: "matrix",
    name: "Matrix",
    brand: "Titan",
    collection: "Digital",
    tagline: "Retro-futuristic digital display.",
    price: "₹ 7,500",
    code: "Z02",
    img: genzMatrix,
    description: "Matrix blends 80s retro aesthetics with cyberpunk utility. Featuring a negative LCD display and a rugged industrial frame, it's built for those who find beauty in the machine.",
    features: [
      { label: "Display", value: "Negative LCD with Matrix Font" },
      { label: "Case", value: "Brushed Gunmetal Resin" },
      { label: "Crystal", value: "Tempered Mineral" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
      { label: "Backlight", value: "Cyber-Blue EL Backlight" },
      { label: "Functions", value: "Dual Time, World Clock" },
    ],
    highlights: [
      "Negative LCD Interface",
      "Cyber-Blue EL Backlight",
      "10-Year Battery Life",
      "Rugged Industrial Design",
    ],
  },
  "neon-flux": {
    id: "neon-flux",
    name: "Neon Flux",
    brand: "Titan",
    collection: "Modern",
    tagline: "Glow-in-the-dark neon accents.",
    price: "₹ 6,200",
    code: "Z03",
    img: genzNeon,
    description: "Neon Flux is a minimalist masterpiece by day and a vibrant statement by night. Utilizing premium Super-LumiNova on the indices and hands, it glows with a cool electric hue in the dark.",
    features: [
      { label: "Movement", value: "Japanese Quartz" },
      { label: "Lume", value: "Grade A Super-LumiNova" },
      { label: "Case", value: "Matte Black Ceramic-Finish" },
      { label: "Strap", value: "Translucent Silicone" },
      { label: "Dial", value: "Skeleton Hands" },
      { label: "Warranty", value: "2 Years" },
    ],
    highlights: [
      "High-Visibility Lume",
      "Minimalist Matte Finish",
      "Translucent 'Ghost' Strap",
      "Ultra-Slim Profile",
    ],
  },
  "connected-pro": {
    id: "connected-pro",
    name: "Connected Pro",
    brand: "Titan",
    collection: "Smart",
    tagline: "Ultimate connectivity. Zero compromise.",
    price: "₹ 21,500",
    code: "Z04",
    img: genzPro,
    description: "The peak of the Titan Smart series. Connected Pro offers built-in GPS, LTE capability for phone-free calls, and a rugged titanium bezel. This is the pro tool for the modern multitasker.",
    features: [
      { label: "Network", value: "LTE / eSIM Support" },
      { label: "GPS", value: "Multi-band GNSS" },
      { label: "Materials", value: "Titanium & Sapphire" },
      { label: "Storage", value: "16GB for Music & Apps" },
      { label: "Voice", value: "Built-in Assistant" },
      { label: "Health", value: "ECG & Heart Rate" },
    ],
    highlights: [
      "Phone-free Connectivity",
      "Multi-band Satellite GPS",
      "Titanium Grade 5 Bezel",
      "Crystal-Clear Voice Calls",
    ],
  },
  "pixel-pulse": {
    id: "pixel-pulse",
    name: "Pixel Pulse",
    brand: "Titan",
    collection: "Smart",
    tagline: "Every beat tracked. Every goal met.",
    price: "₹ 12,800",
    code: "Z05",
    img: genzPulse,
    description: "Pixel Pulse is focused on health and fitness without the bulk. A square-dial smart watch with advanced athletic metrics, it provides deep insights into your recovery and performance.",
    features: [
      { label: "Fitness", value: "120+ Sport Modes" },
      { label: "Recovery", value: "Readiness Score Tracking" },
      { label: "Design", value: "Lightweight Aero-Aluminium" },
      { label: "Battery", value: "7 Days with Heavy Use" },
      { label: "Screen", value: "IPS Curved Glass" },
      { label: "Haptics", value: "Precision Linear Motor" },
    ],
    highlights: [
      "Comprehensive Sport Tracking",
      "Advanced Recovery Insights",
      "Aero-Aluminium Build",
      "Precision Haptic Feedback",
    ],
  },
  "aura": {
    id: "aura",
    name: "Aura",
    brand: "Titan",
    collection: "Modern",
    tagline: "Minimalist design for the aesthetic-driven.",
    price: "₹ 9,400",
    code: "Z06",
    img: genzAura,
    description: "Aura is for those who appreciate the 'Quiet Luxury' trend. No logos, no clutter — just a beautiful sunray dial and a perfectly balanced integrated bracelet. It's an aesthetic statement.",
    features: [
      { label: "Style", value: "Integrated Bracelet" },
      { label: "Dial", value: "Brushed Sunray, Logo-less" },
      { label: "Case", value: "316L Polished Steel" },
      { label: "Crystal", value: "Anti-Reflective Sapphire" },
      { label: "Movement", value: "Slimline Swiss Quartz" },
      { label: "Finish", value: "Rose Gold PVD" },
    ],
    highlights: [
      "Integrated Bracelet Design",
      "Minimalist Logo-less Dial",
      "Rose Gold PVD Finish",
      "Swiss Movement Precision",
    ],
  },
  "gravity": {
    id: "gravity",
    name: "Gravity",
    brand: "Titan",
    collection: "Smart",
    tagline: "Defy limits with advanced motion tracking.",
    price: "₹ 17,200",
    code: "Z07",
    img: genzGravity,
    description: "Built for extreme sports and outdoor activities, Gravity features a dual-layer display for extreme sunlight visibility and a barometer for altitude tracking. It stays solid when you go hard.",
    features: [
      { label: "Display", value: "Dual-Layer FSTN + AMOLED" },
      { label: "Durability", value: "MIL-STD-810H Certified" },
      { label: "Sensors", value: "Altimeter, Barometer" },
      { label: "GPS", value: "Offline Map Support" },
      { label: "Cold Resistance", value: "Functional up to -20°C" },
      { label: "Strap", value: "Reinforced Fluoroelastomer" },
    ],
    highlights: [
      "MIL-STD-810H Military Grade",
      "Dual-Layer Battery Saving Display",
      "Offline Navigation Support",
      "Altimeter & Barometer",
    ],
  },
  "zenith": {
    id: "zenith",
    name: "Zenith",
    brand: "Titan",
    collection: "Modern",
    tagline: "Reach the peak of modern craftsmanship.",
    price: "₹ 11,500",
    code: "Z08",
    img: genzZenith,
    description: "Zenith combines a traditional mechanical heart with a futuristic open-heart dial. You can see the balance wheel pulse like a living thing, encased in a sleek, architectural steel frame.",
    features: [
      { label: "Movement", value: "Automatic Open-Heart" },
      { label: "Case", value: "Architectural Skeletonized Steel" },
      { label: "Back", value: "Exhibition Sapphire Caseback" },
      { label: "Crystal", value: "Curved Mineral" },
      { label: "Power Reserve", value: "40 Hours" },
      { label: "Water Resistance", value: "50m" },
    ],
    highlights: [
      "Open-Heart Automatic Movement",
      "Architectural Case Design",
      "Exhibition Caseback",
      "Self-Winding Mastery",
    ],
  },
  "vortex": {
    id: "vortex",
    name: "Vortex",
    brand: "Titan",
    collection: "Digital",
    tagline: "Circular digital display. Bold interface.",
    price: "₹ 8,900",
    code: "Z09",
    img: genzVortex,
    description: "Vortex rethinks the digital watch with a unique circular dot-matrix display. It brings a playful, creative interface to a rugged body, allowing for custom animations and custom watch faces.",
    features: [
      { label: "Display", value: "Circular Dot-Matrix" },
      { label: "Animations", value: "Custom 8-bit Style" },
      { label: "Case", value: "High-Impact Resin" },
      { label: "Light", value: "RGB Multi-Colour Backlight" },
      { label: "Battery", value: "CR2032 (3-Year Life)" },
      { label: "Connectivity", value: "Bluetooth for Face Sync" },
    ],
    highlights: [
      "Dot-Matrix Display",
      "Custom 8-bit Animations",
      "RGB Backlight Options",
      "Bluetooth Face Sync",
    ],
  },
  "cyber": {
    id: "cyber",
    name: "Cyber",
    brand: "Titan",
    collection: "Smart",
    tagline: "Wear the future. Control your world.",
    price: "₹ 19,900",
    code: "Z10",
    img: genzCyber,
    description: "Cyber is the ultimate Gen Z accessory. It features a built-in camera for quick snaps, video calls, and a futuristic 'halo' light that acts as a notification ring and flash.",
    features: [
      { label: "Camera", value: "Built-in 5MP Quick-Capture" },
      { label: "Lighting", value: "Programmable Halo LED" },
      { label: "OS", value: "Cyber-OS (Android Based)" },
      { label: "Communication", value: "Native Video Calling" },
      { label: "Screen", value: "Ultra-Bright 1000 nits" },
      { label: "Strap", value: "Liquid Silicone with NFC Chip" },
    ],
    highlights: [
      "Built-in 5MP Camera",
      "Programmable Halo LED Ring",
      "Ultra-Bright Outdoor Screen",
      "NFC Social Sharing Strap",
    ],
  },
};

export const Route = createFileRoute("/watch/$watchId")({
  component: WatchDetail,
  loader: ({ params }) => {
    const watch = watches[params.watchId as keyof typeof watches];
    if (!watch) throw notFound();
    return { watch };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `Titan ${loaderData?.watch.name} — ${loaderData?.watch.tagline}`,
      },
      {
        name: "description",
        content: loaderData?.watch.description,
      },
    ],
  }),
});

/* ── Floating Hearts (Pinklet love theme) ────────── */
function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 8,
        dur: 6 + Math.random() * 8,
        size: 10 + Math.random() * 18,
        opacity: 0.10 + Math.random() * 0.18,
      })),
    []
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          initial={{ y: "110vh", x: `${h.x}vw`, opacity: 0, rotate: -20 }}
          animate={{ y: "-10vh", opacity: [0, h.opacity, h.opacity, 0], rotate: 20 }}
          transition={{ duration: h.dur, delay: h.delay, repeat: Infinity, ease: "linear" }}
          className="absolute text-pink-400"
          style={{ fontSize: h.size }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}

function WatchDetail() {
  const { watch } = Route.useLoaderData();
  const [added, setAdded] = useState(false);
  const isPinklet = watch.id === "pinklet";

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  // Related watches (exclude current)
  const related = Object.values(watches)
    .filter((w) => w.id !== watch.id)
    .slice(0, 3);

  /* Pinklet accent color overrides */
  const accent = isPinklet ? "text-pink-400" : "text-gold";
  const accentBg = isPinklet ? "bg-pink-400" : "bg-gold";
  const accentBorder = isPinklet ? "border-pink-400" : "border-gold";
  const accentGlow = isPinklet ? "hover:shadow-[0_0_30px_rgba(244,114,182,0.4)]" : "hover:shadow-gold";

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      {/* Pinklet love theme: floating hearts + pink ambient glow */}
      {isPinklet && <FloatingHearts />}
      {isPinklet && (
        <div className="pointer-events-none fixed inset-0 z-30" style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(244,114,182,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(251,113,133,0.06) 0%, transparent 50%)"
        }} />
      )}
      {/* Top nav */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <Link to="/" className="flex items-baseline gap-2 group">
            <span className="text-muted-foreground group-hover:text-gold transition-colors text-sm mr-1">←</span>
            <span className="font-display text-2xl tracking-tight text-foreground">Titan</span>
            <span className="hairline text-[0.55rem] text-gold">EST·1984</span>
          </Link>
          <nav className="hidden items-center gap-10 md:flex">
            <Link to="/" hash="collections" className="hairline text-[0.7rem] text-muted-foreground transition-colors hover:text-gold">
              Collections
            </Link>
            <Link to="/" hash="heritage" className="hairline text-[0.7rem] text-muted-foreground transition-colors hover:text-gold">
              Heritage
            </Link>
          </nav>
          <Link
            to="/"
            id="back-to-all-watches"
            className="hairline rounded-none border border-gold/40 px-5 py-2.5 text-[0.65rem] text-gold transition-all hover:bg-gold hover:text-primary-foreground"
          >
            All Watches
          </Link>
        </div>
      </motion.div>

      {/* Hero section */}
      <section className="relative min-h-screen grid md:grid-cols-2 pt-20">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="relative overflow-hidden bg-onyx min-h-[50vh] md:min-h-screen"
        >
          <img
            src={watch.img}
            alt={`${watch.brand} ${watch.name} ${watch.collection} watch`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/30 hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent md:hidden" />
          {/* Pinklet: soft pink overlay on image */}
          {isPinklet && <div className="absolute inset-0 bg-gradient-to-t from-pink-950/40 via-pink-900/10 to-transparent mix-blend-multiply" />}
          <div className={`absolute left-8 top-8 hairline text-[0.6rem] ${accent} border ${accentBorder}/30 px-3 py-1.5`}>
            {isPinklet && <span className="mr-1.5">♥</span>}N°{watch.code}
          </div>
          <div className="absolute left-8 bottom-8 hairline text-[0.55rem] text-muted-foreground">
            {watch.brand} · {watch.collection} · 2026
          </div>
          {/* Pinklet: love badge */}
          {isPinklet && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute right-8 top-8 flex items-center gap-2 border border-pink-400/40 bg-pink-950/60 backdrop-blur-sm px-4 py-2"
            >
              <span className="text-pink-400 text-sm">♥</span>
              <span className="hairline text-[0.55rem] text-pink-300">The Love Edition</span>
            </motion.div>
          )}
        </motion.div>

        {/* Details */}
        <div className="flex flex-col justify-center px-8 py-16 md:px-16 md:py-24 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          >
            <div className="hairline mb-2 flex items-center gap-3 text-[0.6rem] text-muted-foreground">
              <span className="h-px w-8 bg-muted-foreground/40" />
              {watch.brand}
            </div>
            <div className={`hairline mb-4 flex items-center gap-3 text-[0.65rem] ${accent}`}>
              <span className={`h-px w-10 ${accentBg}`} />
              {isPinklet && <span className="mr-1">♥</span>}
              {watch.collection}
            </div>

            <h1 className="font-display text-5xl font-light leading-tight tracking-tight text-foreground md:text-7xl">
              {watch.name}
            </h1>
            <p className={`mt-3 font-display text-xl italic ${accent}`}>{watch.tagline}</p>
            {isPinklet && (
              <p className="mt-2 text-sm text-pink-300/70 italic">"Because every second with you is precious."</p>
            )}

            <p className="mt-8 text-base leading-relaxed text-muted-foreground max-w-lg">
              {watch.description}
            </p>

            {/* Price */}
            <div className="mt-10 flex items-baseline gap-4 border-t border-border pt-8">
              <span className="font-display text-3xl text-foreground">{watch.price}</span>
              <span className="hairline text-[0.6rem] text-muted-foreground">MRP incl. of all taxes</span>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                id={`add-to-cart-${watch.id}`}
                onClick={handleAddToCart}
                className={`group relative inline-flex items-center justify-center overflow-hidden px-10 py-4 hairline text-[0.7rem] transition-all duration-300 ${
                  added
                    ? "bg-foreground text-background"
                    : isPinklet
                      ? "bg-pink-500 text-white hover:shadow-[0_0_30px_rgba(244,114,182,0.4)]"
                      : "bg-gold text-primary-foreground hover:shadow-gold"
                }`}
              >
                <span className="relative z-10">
                  {added ? "✓  Added to Cart" : isPinklet ? "♥  Gift This Watch" : "Add to Cart"}
                </span>
                {!added && (
                  <span className="absolute inset-0 -translate-x-full bg-foreground transition-transform duration-500 group-hover:translate-x-0" />
                )}
              </button>
              <a
                href="tel:+918001800900"
                id={`call-advisor-${watch.id}`}
                className={`hairline border px-10 py-4 text-[0.7rem] text-foreground transition-all text-center ${
                  isPinklet
                    ? "border-pink-400/30 hover:border-pink-400 hover:text-pink-400"
                    : "border-foreground/30 hover:border-gold hover:text-gold"
                }`}
              >
                {isPinklet ? "♥  Engrave a Message" : "Call an Advisor"}
              </a>
            </div>

            {/* Highlight pills */}
            <div className="mt-10 flex flex-wrap gap-2">
              {watch.highlights.map((h) => (
                <span
                  key={h}
                  className={`hairline border px-3 py-1.5 text-[0.55rem] ${
                    isPinklet
                      ? "border-pink-400/20 text-pink-300/80"
                      : "border-gold/20 text-muted-foreground"
                  }`}
                >
                  {isPinklet && "♥ "}{h}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pinklet: Love Story section */}
      {isPinklet && (
        <section className="relative overflow-hidden py-24 md:py-32" style={{ background: "linear-gradient(180deg, #1a0a10 0%, #0d0d0d 50%, #1a0a10 100%)" }}>
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(244,114,182,0.08) 0%, transparent 60%)" }} />
          <div className="mx-auto max-w-4xl px-6 md:px-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <span className="text-4xl mb-6 block">♥</span>
              <div className="hairline mb-5 flex items-center justify-center gap-3 text-[0.65rem] text-pink-400">
                <span className="h-px w-10 bg-pink-400" />
                A Symbol of Love
                <span className="h-px w-10 bg-pink-400" />
              </div>
              <h2 className="font-display text-3xl font-light text-foreground md:text-5xl mb-6">
                For the one who makes<br />
                <span className="italic text-pink-400">every moment precious.</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                Pinklet was born from a simple belief — that love deserves to be worn, not just spoken.
                Each watch arrives in a hand-crafted rose-wood gift box, nestled in real rose petals,
                with space for a personal love letter. The caseback can be engraved with your message —
                a secret promise that rests against the skin, close to the pulse.
              </p>
              <div className="flex flex-wrap justify-center gap-8 text-sm text-pink-300/80">
                {["♥ Free Engraving", "♥ Rose Petal Gift Box", "♥ Love Letter Card", "♥ Lifetime Promise"].map((item) => (
                  <span key={item} className="hairline text-[0.65rem]">{item}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Specs section */}
      <section className={`relative py-24 md:py-32 ${isPinklet ? '' : 'bg-onyx'}`} style={isPinklet ? { background: 'linear-gradient(180deg, #0d0d0d 0%, #1a0a10 100%)' } : {}}>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="mb-16"
          >
            <div className={`hairline mb-5 flex items-center gap-3 text-[0.65rem] ${accent}`}>
              <span className={`h-px w-10 ${accentBg}`} />
              {isPinklet ? "Crafted with Love" : "Specifications"}
            </div>
            <h2 className="font-display text-3xl font-light text-foreground md:text-5xl">
              {isPinklet
                ? <>Every detail, a <span className="italic text-pink-400">love letter.</span></>
                : <>Engineering <span className="italic gradient-gold-text">excellence.</span></>
              }
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {watch.features.map((spec, i) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
                className={`p-8 group transition-colors duration-500 ${
                  isPinklet ? 'bg-[#1a0a10] hover:bg-[#2a1020]' : 'bg-onyx hover:bg-background'
                }`}
              >
                <div className={`hairline mb-3 text-[0.55rem] ${accent}`}>{isPinklet && "♥ "}{spec.label}</div>
                <div className={`font-display text-lg text-foreground transition-colors ${isPinklet ? 'group-hover:text-pink-400' : 'group-hover:text-gold'}`}>{spec.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related watches */}
      <section className="relative bg-background py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="mb-16 flex items-end justify-between"
          >
            <div>
              <div className="hairline mb-5 flex items-center gap-3 text-[0.65rem] text-gold">
                <span className="h-px w-10 bg-gold" />
                You May Also Like
              </div>
              <h2 className="font-display text-3xl font-light text-foreground md:text-5xl">
                More from <span className="italic gradient-gold-text">Titan.</span>
              </h2>
            </div>
            <Link
              to="/"
              hash="collections"
              className="hidden md:inline-flex hairline border border-gold/40 px-6 py-3 text-[0.65rem] text-gold transition-all hover:bg-gold hover:text-primary-foreground"
            >
              View All →
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((w, i) => (
              <motion.div
                key={w.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              >
                <Link
                  to="/watch/$watchId"
                  params={{ watchId: w.id }}
                  id={`related-watch-${w.id}`}
                  className="group relative block overflow-hidden border border-border bg-onyx"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={w.img}
                      alt={`${w.brand} ${w.name}`}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 hairline text-[0.5rem] text-gold">N°{w.code}</div>
                  </div>
                  <div className="p-5">
                    <div className="hairline mb-1 text-[0.5rem] text-muted-foreground">{w.brand}</div>
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-xl text-foreground group-hover:text-gold transition-colors">{w.name}</h3>
                      <span className="text-xs text-muted-foreground">{w.price}</span>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-gold">
                      <span className="hairline text-[0.55rem]">Discover</span>
                      <span className="h-px w-5 bg-gold transition-all duration-500 group-hover:w-10" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Back to collections CTA */}
      <section className="relative bg-onyx py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <h2 className="font-display text-3xl font-light text-foreground md:text-4xl mb-8">
            Discover the <span className="italic gradient-gold-text">full collection.</span>
          </h2>
          <Link
            to="/"
            hash="collections"
            id="back-to-collections"
            className="group relative inline-flex items-center justify-center overflow-hidden bg-gold px-12 py-4 hairline text-[0.7rem] text-primary-foreground transition-all hover:shadow-gold"
          >
            <span className="relative z-10">View All Collections</span>
            <span className="absolute inset-0 -translate-x-full bg-foreground transition-transform duration-500 group-hover:translate-x-0" />
            <span className="relative z-10 ml-3 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
