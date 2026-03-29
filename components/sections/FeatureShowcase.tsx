"use client";

import { Card } from "@/components/ui/Card";
import { Zap, Cpu, Globe, Activity, Settings2, ShieldCheck } from "lucide-react";

const FEATURES = [
  { title: "Real-time Sync", icon: <Activity className="w-8 h-8 text-primary" />, desc: "Bidirectional sync in ms." },
  { title: "Global Edge", icon: <Globe className="w-8 h-8 text-primary" />, desc: "Deployed to 300+ edge nodes." },
  { title: "Predictive UI", icon: <Zap className="w-8 h-8 text-primary" />, desc: "Components that anticipate intent." },
  { title: "AI Core", icon: <Cpu className="w-8 h-8 text-primary" />, desc: "Embedded proprietary LLMs." },
  { title: "Granular Controls", icon: <Settings2 className="w-8 h-8 text-primary" />, desc: "Tweak every single parameter." },
  { title: "Bank-grade Security", icon: <ShieldCheck className="w-8 h-8 text-primary" />, desc: "SOC2 Type II compliant." },
];

export function FeatureShowcase() {
  return (
    <section className="py-28 px-4 lg:px-8 max-w-[1400px] mx-auto overflow-hidden">
      <div className="text-left mb-16 px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-on-surface mb-4">
          Unfair Advantages
        </h2>
        <p className="text-lg text-on-surface-variant max-w-2xl">
          Everything you need to outpace the competition.
        </p>
      </div>

      <div className="flex overflow-x-auto gap-6 pb-12 snap-x snap-mandatory hide-scroll px-4" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
        {FEATURES.map((feat, idx) => (
          <Card key={idx} variant="glass" className="min-w-[300px] max-w-[320px] p-8 flex-shrink-0 snap-center border border-white/5">
            <div className="mb-6 p-4 rounded-full bg-surface-lowest/50 inline-block">
              {feat.icon}
            </div>
            <h3 className="font-heading text-2xl font-semibold text-on-surface mb-2">{feat.title}</h3>
            <p className="text-on-surface-variant">
              {feat.desc}
            </p>
          </Card>
        ))}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scroll::-webkit-scrollbar { display: none; }
      `}} />
    </section>
  );
}
