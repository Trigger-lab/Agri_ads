"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"

const brands = [
  { name: "Seedco", logo: "/images/brands/seedco-logo.jpg", link: "/directory" },
  { name: "ProFeeds", logo: "/images/brands/profeeds-logo.jpg", link: "/directory" },
  { name: "Irvines", logo: "/images/brands/irvines-logo.jpg", link: "/directory" },
  { name: "DripTech", logo: "/images/brands/driptech-logo.jpg", link: "/directory" },
  { name: "Tobacco Today", logo: "/images/brands/tobacco-today-logo.jpg", link: "/magazine" },
  { name: "Cottco", logo: "/images/brands/cottco-logo.jpg", link: "/directory" },
  { name: "Agritex", logo: "/images/brands/agritex-logo.jpg", link: "/directory" },
]

export function BrandPartners() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 })
  
  return (
    <section ref={ref} className="py-16 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <p className={cn(
            "text-sm font-semibold text-primary uppercase tracking-wider mb-2 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            Trusted Partners
          </p>
          <h2 className={cn(
            "text-3xl md:text-4xl font-serif font-bold text-foreground transition-all duration-700 delay-100",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            Leading Agricultural Brands
          </h2>
        </div>
        
        {/* Scrolling Brand Logos */}
        <div className="relative">
          <div className="flex gap-8 animate-scroll">
            {[...brands, ...brands].map((brand, index) => (
              <Link
                key={`${brand.name}-${index}`}
                href={brand.link}
                className={cn(
                  "flex-shrink-0 w-40 h-24 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden group",
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                )}
                style={{ transitionDelay: `${(index % brands.length) * 100}ms` }}
              >
                <div className="relative w-full h-full p-4 group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
        
        {/* CTA */}
        <div className={cn(
          "text-center mt-12 transition-all duration-700 delay-500",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}>
          <p className="text-muted-foreground mb-4">Want to feature your brand here?</p>
          <Link 
            href="/advertise"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors"
          >
            Become a Partner
          </Link>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
