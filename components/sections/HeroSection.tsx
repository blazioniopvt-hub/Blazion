"use client";

import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 15 } },
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 lg:px-8 py-28 desktop:py-28 mobile:py-16">
      {/* Mesh gradient is applied globally but we can add an extra hero center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <motion.div variants={itemVariants} className="inline-block mb-6 px-4 py-1.5 rounded-full bg-surface-high border border-surface-highest text-sm font-medium text-accent">
          Introducing Blazion Next-Gen APIs
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-8">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Cinematic Engine</span><br />
          For Your SaaS.
        </motion.h1>

        <motion.p variants={itemVariants} className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
          Accelerate your development with AI-driven components, predictive caching, and a design system built for visual vitality.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="w-full sm:w-auto text-base">Start Building for Free</Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto text-base backdrop-blur-sm">View Documentation</Button>
        </motion.div>
      </motion.div>

      {/* Floating abstract UI cards (Decorative) */}
      <motion.div 
        initial={{ y: 0 }}
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:block absolute right-[10%] top-[30%] w-64 h-40 glass-panel rounded-card border-t border-white/10 p-6 z-0"
      >
        <div className="w-12 h-12 rounded-full bg-primary/20 mb-4" />
        <div className="h-2 w-3/4 bg-surface-highest rounded-full mb-2" />
        <div className="h-2 w-1/2 bg-surface-highest rounded-full" />
      </motion.div>

      <motion.div 
        initial={{ y: 0 }}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden lg:block absolute left-[10%] bottom-[20%] w-56 h-48 glass-panel rounded-card border-t border-white/10 p-6 z-0"
      >
        <div className="flex gap-2 mb-4">
          <div className="w-8 h-8 rounded-md bg-accent/20" />
          <div className="w-8 h-8 rounded-md bg-surface-highest" />
        </div>
        <div className="h-2 w-full bg-surface-highest rounded-full mb-2" />
        <div className="h-2 w-full bg-surface-highest rounded-full mb-2" />
        <div className="h-2 w-2/3 bg-surface-highest rounded-full" />
      </motion.div>

      {/* Scroll cue */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Scroll to explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="text-on-surface-variant w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
