"use client"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Amber glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, oklch(0.65 0.15 65 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-6">
          Cream Island, Sweden
        </p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase mb-6 leading-none">
          Craft Beer,
          <br />
          Rooted in
          <br />
          <span className="text-primary">Cream Island</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-xl mx-auto">
          Small-batch, farm-brewed craft beer made with care in the Swedish
          countryside — available at the brewery under gårdsförsäljning.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#beers"
            className={cn(buttonVariants({ size: "lg" }))}
          >
            Our Beers
          </a>
          <a
            href="#footer"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Visit Us
          </a>
        </div>
      </div>
    </section>
  )
}
