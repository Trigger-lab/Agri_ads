"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CarouselItem {
  image: string
  title: string
  description: string
  sponsor: string
  link: string
}

const carouselItems: CarouselItem[] = [
  {
    image: "/images/irvines-tractor.jpg",
    title: "John Deere 5E Series",
    description: "Power meets efficiency. Finance options available.",
    sponsor: "Irvines Farm Equipment",
    link: "/directory",
  },
  {
    image: "/images/profeeds-bags.jpg",
    title: "Premium Cattle Feed",
    description: "Scientifically formulated for maximum yield.",
    sponsor: "ProFeeds Zimbabwe",
    link: "/directory",
  },
  {
    image: "/images/maize-field.jpg",
    title: "SC513 Maize Seed",
    description: "Drought-tolerant variety with 40% higher yields.",
    sponsor: "Seedco Zimbabwe",
    link: "/directory",
  },
  {
    image: "/images/dairy-farming.jpg",
    title: "Dairy Equipment",
    description: "Modern milking parlors and cooling systems.",
    sponsor: "ZimDairy Solutions",
    link: "/directory",
  },
  {
    image: "/images/wheat-field.jpg",
    title: "Winter Wheat Seed",
    description: "Premium certified wheat for Zimbabwe winter.",
    sponsor: "Seedco Zimbabwe",
    link: "/directory",
  },
  {
    image: "/images/cotton-harvest.jpg",
    title: "Cotton Marketing",
    description: "Fair prices and reliable cotton buying services.",
    sponsor: "Cottco Zimbabwe",
    link: "/directory",
  },
  {
    image: "/images/irrigation-system.jpg",
    title: "Drip Irrigation Kits",
    description: "Save 60% water with precision drip systems.",
    sponsor: "Agritex Solutions",
    link: "/directory",
  },
  {
    image: "/images/cattle-ranching.jpg",
    title: "Livestock Insurance",
    description: "Protect your herd with comprehensive coverage.",
    sponsor: "FarmGuard Insurance",
    link: "/directory",
  },
]

export function HorizontalCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let animationId: number
    let scrollPosition = 0
    const scrollSpeed = 0.5

    const animate = () => {
      scrollPosition += scrollSpeed
      
      // Reset when scrolled past halfway
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0
      }
      
      scrollContainer.scrollLeft = scrollPosition
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    // Pause on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId)
    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(animate)
    }

    scrollContainer.addEventListener("mouseenter", handleMouseEnter)
    scrollContainer.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      cancelAnimationFrame(animationId)
      scrollContainer.removeEventListener("mouseenter", handleMouseEnter)
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  // Duplicate items for infinite scroll effect
  const displayItems = [...carouselItems, ...carouselItems]

  return (
    <section className="py-12 bg-muted/50 overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <span className="inline-block px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
              Trending Now
            </span>
            <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground">
              Hot Deals & New Arrivals
            </h2>
          </div>
          <a href="#" className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80">
            View All
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Scrolling Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-hidden cursor-grab active:cursor-grabbing"
        style={{ scrollBehavior: "auto" }}
      >
        {displayItems.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className={cn(
              "flex-shrink-0 w-72 bg-card rounded-xl overflow-hidden border border-border",
              "hover:shadow-xl hover:border-primary/30 transition-all duration-300 group"
            )}
          >
            <div className="relative h-40 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-white/90 text-xs font-medium rounded text-foreground">
                {item.sponsor}
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-foreground text-sm mb-1 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {item.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
