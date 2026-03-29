"use client";

import { Flame, Code2, Globe, Briefcase } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-surface-lowest pt-20 pb-10 px-6 lg:px-8 border-t-[4px] border-primary">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <Flame className="w-8 h-8 text-primary" />
            <span className="font-heading font-bold text-2xl tracking-wide text-on-surface">Blazion</span>
          </div>
          <p className="text-on-surface-variant mb-6 pe-4">
            The cinematic engine for modern SaaS. Bring vitality to your interface.
          </p>
          <div className="flex gap-4 text-on-surface">
            <a href="#" className="hover:text-primary transition-colors"><Globe className="w-5 h-5" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Code2 className="w-5 h-5" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Briefcase className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-heading font-semibold text-on-surface mb-6 uppercase tracking-wider text-sm">Products</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">PolyGen</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">AmberFlux</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">KineticUI</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">Blazion Core <span className="bg-surface-high text-[10px] px-2 py-0.5 rounded-full border border-surface-highest">Beta</span></a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-on-surface mb-6 uppercase tracking-wider text-sm">Resources</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Documentation</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">API Reference</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Journal</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Brand Assets</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-on-surface mb-6 uppercase tracking-wider text-sm">Company</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Careers</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Terms of Service</a></li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-surface-highest flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-text-muted text-sm">
          &copy; {new Date().getFullYear()} Blazion Inc. All rights reserved.
        </p>
        <p className="font-heading text-sm text-text-muted italic tracking-widest text-center">
          MADE WITH KINETIC VITALITY
        </p>
      </div>
    </footer>
  );
}
