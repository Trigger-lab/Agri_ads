"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ShowcaseItem {
  image: string
  title: string
  subtitle: string
  description: string
  cta: string
  link: string
  video?: string
}

const showcaseItems: ShowcaseItem[] = [
  {
    image: "/images/showcase-harvest.jpg",
    title: "Tobacco Excellence",
    subtitle: "Master the Art of Zimbabwe Tobacco",
    description: "From seedbed to auction floor, discover proven techniques that have made Zimbabwe tobacco world-renowned. Our comprehensive guides cover variety selection, curing methods, and grading standards.",
    cta: "Learn Cultivation Tips",
    link: "#",
  },
  {
    image: "/images/showcase-cattle.jpg",
    title: "Livestock Mastery",
    subtitle: "Build Your Profitable Herd",
    description: "Whether you are raising Brahman beef cattle or dairy operations, our expert guides help you maximize yields. Breeding, nutrition, and disease management from Zimbabwe&apos;s top ranchers.",
    cta: "Explore Ranching Guides",
    link: "#",
  },
  {
    image: "/images/showcase-greenhouse.jpg",
    title: "Modern Agri-Tech",
    subtitle: "Technology-Driven Farming",
    description: "Greenhouse systems, hydroponics, and precision agriculture are transforming Zimbabwe farming. Stay ahead with the latest innovations and equipment reviews.",
    cta: "Discover Technology",
    link: "#",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    image: "/images/showcase-equipment.jpg",
    title: "Equipment Solutions",
    subtitle: "Power Your Farm&apos;s Future",
    description: "From tractors to harvesters, find the right machinery for your operation. Compare brands, explore financing options, and connect with authorized dealers across Zimbabwe.",
    cta: "Browse Equipment",
    link: "#",
  },
]

export function ShowcaseSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isReversed, setIsReversed] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % showcaseItems.length)
      setIsReversed((prev) => !prev)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    setIsReversed(index % 2 !== 0)
    setCurrentIndex(index)
  }

  const nextSlide = () => {
    setIsReversed((prev) => !prev)
    setCurrentIndex((prev) => (prev + 1) % showcaseItems.length)
  }

  const prevSlide = () => {
    setIsReversed((prev) => !prev)
    setCurrentIndex((prev) => (prev - 1 + showcaseItems.length) % showcaseItems.length)
  }

  const currentItem = showcaseItems[currentIndex]

  return (
    <section className="py-16 md:py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            Featured Stories
          </span>
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-foreground">
            Farming Excellence Showcase
          </h2>
        </div>

        {/* Main Showcase */}
        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center transition-all duration-700",
            isReversed ? "lg:flex-row-reverse" : ""
          )}
        >
          {/* Image Side */}
          <div className={cn("order-1", isReversed ? "lg:order-2" : "lg:order-1")}>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src={currentItem.image}
                alt={currentItem.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Green Glassmorphic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-primary/10 opacity-60" />
              
              {/* Play Button for Video */}
              {currentItem.video && (
                <button className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="h-8 w-8 text-primary ml-1" />
                  </div>
                </button>
              )}

              {/* Navigation Arrows on Image */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-primary" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
              >
                <ChevronRight className="h-5 w-5 text-primary" />
              </button>
            </div>
          </div>

          {/* Content Side */}
          <div className={cn("order-2", isReversed ? "lg:order-1" : "lg:order-2")}>
            <div className="max-w-lg">
              <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary-foreground rounded-full text-xs font-semibold mb-4">
                {currentItem.subtitle}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
                {currentItem.title}
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed mb-6">
                {currentItem.description}
              </p>
              <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-6">
                {currentItem.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Slide Indicators */}
            <div className="flex gap-2 mt-8">
              {showcaseItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    index === currentIndex
                      ? "w-8 bg-primary"
                      : "w-4 bg-primary/30 hover:bg-primary/50"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
