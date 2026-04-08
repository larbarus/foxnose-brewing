"use client"

import { useRef } from "react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  return (
    <section className="relative flex items-center justify-center overflow-hidden py-4">
      {/* Amber glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, oklch(0.65 0.15 65 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: '#FFA406' }}>
          Cream Island, Sweden
        </p>
        <div className="mx-auto mb-3 w-full max-w-xl relative overflow-hidden" style={{ aspectRatio: '600 / 300', backgroundColor: '#ffffff' }}>
          {/* Vit logo som bas — samma vita som videons bakgrund */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/FOXneg.png"
            alt="Foxnose Brewing"
            className="absolute inset-0 w-full h-full object-contain"
            style={{ filter: 'brightness(1)' }}
          />
          {/* Maskad yta — räven glider fysiskt in från höger och ut till vänster */}
          <div
            className="absolute inset-0"
            style={{
              maskImage: 'url(/FOXneg.png)',
              maskSize: 'contain',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
              maskMode: 'luminance',
              WebkitMaskImage: 'url(/FOXneg.png)',
              WebkitMaskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
            } as React.CSSProperties}
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              onLoadedMetadata={() => {
                if (videoRef.current) {
                  const dur = videoRef.current.duration
                  videoRef.current.style.animationDuration = `${dur}s`
                }
              }}
              className="absolute top-0 h-full mix-blend-multiply"
              style={{
                width: '300%',
                animation: 'foxSlide 60s linear infinite',
                filter: 'contrast(1.5) saturate(0)',
              }}
            >
              <source src="/FOXvideo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
        <p className="mt-0 mb-5 max-w-xl mx-auto text-center text-sm leading-relaxed" style={{ color: '#83807A' }}>
          Small-batch, farm-brewed craft beer made with love in Cream Island, Sweden. Available and served at Foxnose Brewery under the Small Farm Sale Act 2025:299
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
