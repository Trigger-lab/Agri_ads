"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { Leaf, Tractor, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CreativeAdProps {
  image: string
  title: string
  description: string
  sponsor: string
  logo?: string
  link?: string
  variant: "seed" | "tractor" | "water" | "grow" | "reveal" | "parallax"
}

// Seed Breaking Animation - seed icon breaks open to reveal content
export function SeedBreakingAd({ image, title, description, sponsor, logo, link = "#" }: Omit<CreativeAdProps, "variant">) {
  const { ref, isVisible, scrollProgress } = useScrollAnimation({ threshold: 0.3 })
  
  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/10 p-1">
      <div className="relative bg-card rounded-xl overflow-hidden">
        {/* Seed Animation Overlay */}
        <div 
          className={cn(
            "absolute inset-0 z-20 flex items-center justify-center bg-gradient-to-br from-primary to-secondary transition-all duration-1000 ease-out",
            isVisible ? "opacity-0 scale-150" : "opacity-100 scale-100"
          )}
        >
          <div className="relative">
            <Leaf className={cn(
              "w-24 h-24 text-primary-foreground transition-all duration-700",
              isVisible ? "rotate-[720deg] scale-0" : "rotate-0 scale-100"
            )} />
            <div className={cn(
              "absolute inset-0 bg-primary-foreground/30 rounded-full blur-xl transition-all duration-500",
              isVisible ? "scale-[3] opacity-0" : "scale-100 opacity-100"
            )} />
          </div>
        </div>
        
        {/* Content */}
        <div className={cn(
          "transition-all duration-700 delay-300",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <div className="relative h-64 overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            {logo && (
              <div className="absolute top-4 right-4 w-16 h-16 rounded-lg overflow-hidden bg-white shadow-lg">
                <Image src={logo} alt={sponsor} fill className="object-contain p-2" />
              </div>
            )}
          </div>
          <div className="p-6">
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{sponsor}</p>
            <h3 className="text-xl font-serif font-bold text-foreground mb-3">{title}</h3>
            <p className="text-muted-foreground text-sm mb-4">{description}</p>
            <Button asChild variant="outline" size="sm" className="group">
              <Link href={link}>
                Learn More
                <ExternalLink className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Tractor Pulling Animation - tractor drags in the content
export function TractorPullingAd({ image, title, description, sponsor, logo, link = "#" }: Omit<CreativeAdProps, "variant">) {
  const { ref, isVisible, scrollProgress } = useScrollAnimation({ threshold: 0.2 })
  
  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl">
      {/* Tractor Animation */}
      <div 
        className={cn(
          "absolute left-0 top-1/2 -translate-y-1/2 z-30 transition-all duration-1000 ease-out",
          isVisible ? "-translate-x-full opacity-0" : "translate-x-0 opacity-100"
        )}
      >
        <div className="relative">
          <Tractor className="w-16 h-16 text-primary" />
          {/* Rope */}
          <div className={cn(
            "absolute left-full top-1/2 h-1 bg-gradient-to-r from-amber-700 to-amber-600 origin-left transition-all duration-700",
            isVisible ? "w-0 opacity-0" : "w-32 opacity-100"
          )} />
        </div>
      </div>
      
      {/* Content Card */}
      <div 
        className={cn(
          "relative bg-card rounded-2xl overflow-hidden shadow-xl transition-all duration-1000 ease-out",
          isVisible ? "translate-x-0 opacity-100" : "translate-x-24 opacity-0"
        )}
      >
        <div className="flex flex-col md:flex-row">
          <div className="relative w-full md:w-1/2 h-64 md:h-auto md:min-h-[300px]">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
          </div>
          <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
            {logo && (
              <div className="w-20 h-12 relative mb-4">
                <Image src={logo} alt={sponsor} fill className="object-contain object-left" />
              </div>
            )}
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{sponsor}</p>
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">{title}</h3>
            <p className="text-muted-foreground mb-6">{description}</p>
            <Button asChild className="w-fit">
              <Link href={link}>
                Explore Now
                <ExternalLink className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Water Drip Animation - content drips down like irrigation
export function WaterDripAd({ image, title, description, sponsor, logo, link = "#" }: Omit<CreativeAdProps, "variant">) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 })
  
  return (
    <div ref={ref} className="relative">
      {/* Drip Animation */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 flex flex-col items-center">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              "w-3 h-3 rounded-full bg-blue-400 transition-all duration-500",
              isVisible ? "opacity-0 translate-y-16" : "opacity-100 translate-y-0"
            )}
            style={{ transitionDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
      
      <div 
        className={cn(
          "relative bg-gradient-to-b from-blue-50 to-card rounded-2xl overflow-hidden transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        )}
      >
        <div className="relative h-56 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-transparent" />
          {logo && (
            <div className="absolute top-4 left-4 w-24 h-10 rounded-lg overflow-hidden bg-white/90 backdrop-blur">
              <Image src={logo} alt={sponsor} fill className="object-contain p-2" />
            </div>
          )}
        </div>
        <div className="p-6 border-t-4 border-blue-400">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">{sponsor}</p>
          <h3 className="text-xl font-serif font-bold text-foreground mb-3">{title}</h3>
          <p className="text-muted-foreground text-sm mb-4">{description}</p>
          <Button asChild variant="outline" size="sm" className="border-blue-400 text-blue-600 hover:bg-blue-50">
            <Link href={link}>
              View Details
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

// Growing Animation - content grows from small to full size
export function GrowingAd({ image, title, description, sponsor, logo, link = "#" }: Omit<CreativeAdProps, "variant">) {
  const { ref, isVisible, scrollProgress } = useScrollAnimation({ threshold: 0.2 })
  
  return (
    <div ref={ref} className="relative">
      <div 
        className={cn(
          "relative bg-card rounded-2xl overflow-hidden shadow-lg transition-all duration-1000 ease-out origin-bottom",
          isVisible ? "scale-100 opacity-100" : "scale-75 opacity-0"
        )}
      >
        {/* Sprouting effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-t from-primary to-transparent transition-all duration-700"
          style={{ height: isVisible ? "0%" : "100%" }}
        />
        
        <div className="relative h-72 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className={cn(
              "object-cover transition-all duration-1000",
              isVisible ? "scale-100 blur-0" : "scale-110 blur-sm"
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            {logo && (
              <div className="w-16 h-8 relative mb-3 bg-white/90 rounded overflow-hidden">
                <Image src={logo} alt={sponsor} fill className="object-contain p-1" />
              </div>
            )}
            <p className="text-xs font-semibold text-primary-foreground/80 uppercase tracking-wider">{sponsor}</p>
            <h3 className="text-2xl font-serif font-bold mt-1">{title}</h3>
            <p className="text-sm text-white/80 mt-2 line-clamp-2">{description}</p>
            <Button asChild size="sm" className="mt-4" variant="secondary">
              <Link href={link}>
                Learn More
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Reveal Animation - curtain reveal effect
export function RevealAd({ image, title, description, sponsor, logo, link = "#" }: Omit<CreativeAdProps, "variant">) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.4 })
  
  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl">
      {/* Curtains */}
      <div 
        className={cn(
          "absolute inset-y-0 left-0 w-1/2 bg-primary z-20 transition-transform duration-1000 ease-out origin-left",
          isVisible ? "-translate-x-full" : "translate-x-0"
        )}
      />
      <div 
        className={cn(
          "absolute inset-y-0 right-0 w-1/2 bg-primary z-20 transition-transform duration-1000 ease-out origin-right",
          isVisible ? "translate-x-full" : "translate-x-0"
        )}
      />
      
      <div className="relative bg-card">
        <div className="grid md:grid-cols-2 gap-0">
          <div className="relative h-64 md:h-80">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8 flex flex-col justify-center bg-gradient-to-br from-card to-muted/30">
            {logo && (
              <div className="w-28 h-12 relative mb-4">
                <Image src={logo} alt={sponsor} fill className="object-contain object-left" />
              </div>
            )}
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{sponsor}</p>
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">{title}</h3>
            <p className="text-muted-foreground mb-6">{description}</p>
            <Button asChild className="w-fit">
              <Link href={link}>
                Discover More
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Parallax Scroll Ad
export function ParallaxAd({ image, title, description, sponsor, logo, link = "#" }: Omit<CreativeAdProps, "variant">) {
  const { ref, scrollProgress, isVisible } = useScrollAnimation({ threshold: 0.1, triggerOnce: false })
  
  return (
    <div ref={ref} className="relative h-[500px] overflow-hidden rounded-2xl">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 scale-110"
        style={{ transform: `translateY(${scrollProgress * 50}px)` }}
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      
      {/* Content */}
      <div 
        className="relative z-10 h-full flex flex-col justify-end p-8 text-white"
        style={{ transform: `translateY(${-scrollProgress * 30}px)` }}
      >
        {logo && (
          <div className="w-32 h-12 relative mb-4 bg-white/90 rounded-lg overflow-hidden">
            <Image src={logo} alt={sponsor} fill className="object-contain p-2" />
          </div>
        )}
        <p className="text-sm font-semibold text-white/80 uppercase tracking-wider">{sponsor}</p>
        <h3 className="text-4xl font-serif font-bold mt-2 text-balance">{title}</h3>
        <p className="text-lg text-white/90 mt-4 max-w-xl">{description}</p>
        <Button asChild size="lg" className="mt-6 w-fit">
          <Link href={link}>
            Explore
            <ExternalLink className="ml-2 w-5 h-5" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
