"use client";

import { TESTIMONIALS } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import Image from "next/image";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-28 px-6 lg:px-8 bg-surface-lowest border-y border-surface-highest">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-on-surface mb-4">
            Trusted by Visionaries
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            See how top engineering and design teams are leveraging Blazion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <Card key={testimonial.id} className="p-8 relative">
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary opacity-10" />
              
              <div className="mb-8 relative z-10 text-on-surface text-lg italic leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </div>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                  <Image src={testimonial.avatar} alt={testimonial.name} fill className="object-cover" />
                </div>
                <div>
                  <div className="font-heading font-semibold text-on-surface">{testimonial.name}</div>
                  <div className="text-sm text-text-muted">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
