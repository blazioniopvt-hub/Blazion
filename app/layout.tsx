import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blazion | AI & SaaS Startup",
  description: "Accelerate your AI applications with Blazion's cinematic vitality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
          rel="stylesheet"
        />
        <style dangerouslySetInnerHTML={{__html: `
          :root { --font-heading: 'Clash Display', sans-serif; }
        `}} />
      </head>
      <body className={`${plusJakartaSans.variable} font-body antialiased relative min-h-screen selection:bg-primary/30 selection:text-primary-foreground overflow-x-hidden`}>
        {/* Cinematic Grain Overlay */}
        <div className="grain-overlay"></div>
        
        {/* Mesh Background */}
        <div className="fixed inset-0 mesh-gradient -z-10 pointer-events-none opacity-40"></div>

        <main className="relative flex min-h-screen flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
