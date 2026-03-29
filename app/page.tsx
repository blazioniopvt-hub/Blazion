"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/components/sections/LoadingScreen";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { CinematicReveal } from "@/components/sections/CinematicReveal";
import { LiveProducts } from "@/components/sections/LiveProducts";
import { UpcomingProducts } from "@/components/sections/UpcomingProducts";
import { FeatureShowcase } from "@/components/sections/FeatureShowcase";
import { BlogSection } from "@/components/sections/BlogSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { NewsletterCTA } from "@/components/sections/NewsletterCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* 
        We render the rest of the page regardless of loading state. 
        The LoadingScreen is fixed with high z-index and will fade out, 
        revealing the Hero section below which will trigger its Framer Motion animations. 
      */}
      <Navbar />
      <HeroSection />
      <MarqueeStrip />
      <div className="relative z-10 bg-background">
        <CinematicReveal />
        <LiveProducts />
        <UpcomingProducts />
        <FeatureShowcase />
        <Testimonials />
        <BlogSection />
        <NewsletterCTA />
      </div>
      <Footer />
    </>
  );
}
