import { createFileRoute } from "@tanstack/react-router";
import { Loader } from "@/components/titan/Loader";
import { Nav } from "@/components/titan/Nav";
import { Hero } from "@/components/titan/Hero";
import { Collections } from "@/components/titan/Collections";
import { Features } from "@/components/titan/Features";
import { Story } from "@/components/titan/Story";
import { VideoBlock } from "@/components/titan/VideoBlock";
import { Testimonials } from "@/components/titan/Testimonials";
import { CTA } from "@/components/titan/CTA";
import { Footer } from "@/components/titan/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Titan Watches — Crafting Time. Defining Elegance." },
      { name: "description", content: "Discover Titan luxury watches: precision Indian craftsmanship, premium materials, and timepieces that define every moment. Explore the 2026 Legacy Collection." },
      { property: "og:title", content: "Titan Watches — Crafting Time. Defining Elegance." },
      { property: "og:description", content: "India's premier luxury timepieces. Four decades of horological craft." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Loader />
      <Nav />
      <Hero />
      <Collections />
      <Features />
      <Story />
      <VideoBlock />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
