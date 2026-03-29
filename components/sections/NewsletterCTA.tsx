"use client";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function NewsletterCTA() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-primary/10" />
      <div className="absolute inset-0 mesh-gradient opacity-60" />
      
      <div className="relative z-10 max-w-3xl mx-auto text-center glass-panel rounded-card p-10 md:p-16 border border-white/5">
        <h2 className="font-heading text-4xl md:text-6xl font-bold text-on-surface mb-6 leading-tight">
          Ready to build with <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Vitality?</span>
        </h2>
        <p className="text-xl text-on-surface-variant mb-10 max-w-xl mx-auto text-balance">
          Join 10,000+ developers receiving our weekly drops of cinematic UI components and next-gen API updates.
        </p>

        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <Input 
            type="email" 
            placeholder="enter@your.email" 
            className="flex-grow bg-surface-lowest border border-white/10 h-12 text-base text-on-surface focus-visible:ring-primary placeholder:text-text-muted" 
            required
          />
          <Button type="submit" size="lg" className="shrink-0 h-12 px-8">
            Subscribe
          </Button>
        </form>
        <p className="text-xs text-text-muted mt-6 uppercase tracking-widest">No spam. Only aesthetic code.</p>
      </div>
    </section>
  );
}
