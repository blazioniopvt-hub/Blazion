"use client";

import { LIVE_PRODUCTS } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function LiveProducts() {
  return (
    <section className="py-28 px-6 lg:px-8 max-w-7xl mx-auto" id="products">
      <div className="text-center mb-16">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-on-surface mb-4">
          Production Ready
        </h2>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Deploy our premium stable products into your workflow today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {LIVE_PRODUCTS.map((product) => (
          <Card key={product.id} className="p-8 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-heading text-2xl font-semibold text-on-surface">{product.name}</h3>
              <Badge variant="live">LIVE</Badge>
            </div>
            
            <p className="text-on-surface-variant mb-8 flex-grow">
              {product.description}
            </p>

            <div className="mb-8">
              <span className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-4 block">Perfect for:</span>
              <ul className="space-y-3">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <Button variant="outline" className="w-full group" asChild>
              <a href={product.ctaLink}>
                Explore {product.name}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
