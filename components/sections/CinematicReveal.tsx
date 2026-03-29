"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const BrainModel = dynamic(() => import("../ui/BrainModel").then((mod) => mod.BrainModel), {
  ssr: false,
});

const PANELS = [
  {
    title: "Break the Template.",
    description: "Your product deserves better than 1px solid gray borders. We use tonal layering and mesh gradients to build interfaces with genuine personality.",
    gradient: "from-primary/20",
  },
  {
    title: "AI With Aesthetic.",
    description: "Don't just embed an LLM and call it a day. Frame your generated outputs with glassmorphism and subtle kinetic animations.",
    gradient: "from-secondary/20",
  },
  {
    title: "Performant by Nature.",
    description: "We handle the complex state logic so you can focus on building products that feel incredibly fast and responsive.",
    gradient: "from-accent/20",
  },
];

export function CinematicReveal() {
  return (
    <section className="bg-background relative">
      {/* Fixed background Brain Hologram */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="sticky top-0 w-full h-screen flex items-center justify-center">
          <div className="w-full h-[600px] md:h-screen pointer-events-auto opacity-70 mix-blend-screen">
            <BrainModel />
          </div>
        </div>
      </div>

      {/* Scrolling Text Panels */}
      {PANELS.map((panel, idx) => (
        <div 
          key={idx}
          className="min-h-screen flex flex-col justify-center relative z-10 px-6 pointer-events-none border-b border-surface-highest/20 last:border-0"
        >
          {/* Abstract background flare for each panel */}
          <div className={`absolute top-0 -left-1/4 w-[150%] h-[150%] bg-gradient-to-br ${panel.gradient} to-transparent blur-[120px] pointer-events-none opacity-20`} />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 100 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, margin: "-30%" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`w-full max-w-2xl text-center md:text-left z-10 ${
              idx % 2 === 0 ? "md:mr-auto xl:ml-32" : "md:ml-auto md:text-right xl:mr-32"
            }`}
          >
            <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-on-surface drop-shadow-2xl">
              {panel.title}
            </h2>
            <p className="text-xl md:text-2xl lg:text-3xl text-on-surface-variant leading-relaxed text-balance drop-shadow-lg">
              {panel.description}
            </p>
          </motion.div>
        </div>
      ))}
    </section>
  );
}
