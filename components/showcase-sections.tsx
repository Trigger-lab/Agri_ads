"use client"

import Image from "next/image"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ShowcaseItem {
  image: string
  title: string
  subtitle: string
  description: string
  cta: string
  link: string
  hasVideo?: boolean
}

const showcaseItems: ShowcaseItem[] = [
  {
    image: "/images/showcase-harvest.jpg",
    title: "Tobacco Excellence",
    subtitle: "Master the Art of Zimbabwe Tobacco",
    description: "From seedbed to auction floor, discover proven techniques that have made Zimbabwe tobacco world-renowned. Our comprehensive guides cover variety selection, curing methods, and grading standards that maximize your returns.",
    cta: "Learn Cultivation Tips",
    link: "/magazine",
  },
  {
    image: "/images/showcase-cattle.jpg",
    title: "Livestock Mastery",
    subtitle: "Build Your Profitable Herd",
    description: "Whether you are raising Brahman beef cattle or dairy operations, our expert guides help you maximize yields. Breeding, nutrition, and disease management from Zimbabwe's top ranchers.",
    cta: "Explore Ranching Guides",
    link: "/magazine",
    hasVideo: true,
  },
  {
    image: "/images/showcase-greenhouse.jpg",
    title: "Modern Agri-Tech",
    subtitle: "Technology-Driven Farming",
    description: "Greenhouse systems, hydroponics, and precision agriculture are transforming Zimbabwe farming. Stay ahead with the latest innovations and equipment reviews from industry leaders.",
    cta: "Discover Technology",
    link: "/services",
  },
  {
    image: "/images/showcase-equipment.jpg",
    title: "Equipment Solutions",
    subtitle: "Power Your Farm's Future",
    description: "From tractors to harvesters, find the right machinery for your operation. Compare brands, explore financing options, and connect with authorized dealers across Zimbabwe.",
    cta: "Browse Equipment",
    link: "/directory",
    hasVideo: true,
  },
]

export function ShowcaseSections() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            Featured Stories
          </span>
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-foreground">
            Farming Excellence Showcase
          </h2>
        </div>

        {/* Alternating Showcase Items */}
        <div className="space-y-20">
          {showcaseItems.map((item, index) => {
            const isReversed = index % 2 !== 0
            return (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image Side */}
                <div className={isReversed ? "lg:order-2" : "lg:order-1"}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Green Glassmorphic Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-primary/10 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    {/* Play Button for Video */}
                    {item.hasVideo && (
                      <button className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform backdrop-blur-sm">
                          <Play className="h-8 w-8 text-primary ml-1" />
                        </div>
                      </button>
                    )}

                    {/* Corner Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-3 py-1 bg-secondary/90 text-secondary-foreground rounded-full text-xs font-semibold backdrop-blur-sm">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className={isReversed ? "lg:order-1" : "lg:order-2"}>
                  <div className="max-w-lg">
                    <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
                      {item.description}
                    </p>
                    <Button 
                      className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-5"
                      asChild
                    >
                      <a href={item.link}>
                        {item.cta}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
