"use client";

import { Flame } from "lucide-react";

const STRIP_ITEMS = [
  "Predictive Caching",
  "Generative UI",
  "Edge Compatible",
  "Zero-Config",
  "Type-Safe APIs",
  "Visual Vitality",
];

export function MarqueeStrip() {
  return (
    <div className="relative flex overflow-hidden bg-surface-lowest border-y border-surface-highest py-4">
      {/* 
        We duplicate the items container twice to ensure a seamless infinite scroll.
        Each container moves -100%, and when it finishes, it resets instantly. 
      */}
      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {STRIP_ITEMS.map((item, idx) => (
          <div key={`a-${idx}`} className="flex items-center px-8">
            <span className="text-on-surface font-heading font-medium tracking-wide uppercase">{item}</span>
            <Flame className="mx-8 w-5 h-5 text-primary" />
          </div>
        ))}
      </div>
      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {STRIP_ITEMS.map((item, idx) => (
          <div key={`b-${idx}`} className="flex items-center px-8">
            <span className="text-on-surface font-heading font-medium tracking-wide uppercase">{item}</span>
            <Flame className="mx-8 w-5 h-5 text-primary" />
          </div>
        ))}
      </div>
    </div>
  );
}
