"use client";

import { BLOG_POSTS } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import Image from "next/image";

export function BlogSection() {
  return (
    <section className="py-28 px-6 lg:px-8 max-w-7xl mx-auto" id="blog">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-on-surface mb-4">
            The Blazion Journal
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl">
            Thoughts on design, architecture, and the cinematic web.
          </p>
        </div>
        <a href="#" className="text-primary font-medium hover:text-primary/80 transition-colors uppercase tracking-widest text-sm">
          View All Articles &rarr;
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
          <Card key={post.id} className="overflow-hidden group cursor-pointer flex flex-col p-0">
            {/* Thumbnail */}
            <div className="relative w-full h-56 overflow-hidden">
              <Image 
                src={post.thumbnail!} 
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex gap-4 items-center mb-4">
                <Badge variant="category">{post.category}</Badge>
                <span className="text-sm text-text-muted">{post.readTime}</span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-on-surface mb-4 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-on-surface-variant line-clamp-3">
                {post.excerpt}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
