"use client";

import { UPCOMING_PRODUCTS } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Bell } from "lucide-react";
import { motion } from "framer-motion";

export function UpcomingProducts() {
  return (
    <section className="py-28 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-on-surface mb-4">
          On The Horizon
        </h2>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Get early access to our experimental architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {UPCOMING_PRODUCTS.map((product) => (
          <Card key={product.id} className="p-8 border-2 border-dashed border-surface-highest bg-transparent hover:bg-surface-lowest">
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-heading text-2xl font-semibold text-on-surface opacity-80">{product.name}</h3>
              <Badge variant="comingSoon">COMING SOON</Badge>
            </div>
            
            <p className="text-on-surface-variant mb-8 text-balance">
              {product.teaser}
            </p>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-xs font-medium text-text-muted mb-2">
                <span>Development Progress</span>
                <span>{product.progress}%</span>
              </div>
              <div className="h-2 w-full bg-surface-highest rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${product.progress}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-accent/80 rounded-full"
                />
              </div>
            </div>

            <Button variant="secondary" className="w-full" asChild>
              <a href={product.notifyLink}>
                <Bell className="w-4 h-4 mr-2" />
                Notify Me
              </a>
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
