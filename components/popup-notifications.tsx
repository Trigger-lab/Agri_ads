"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { X, TrendingUp, Lightbulb, Tag, Bell, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Notification {
  id: string
  type: "tip" | "price" | "promo" | "news"
  title: string
  message: string
  icon: typeof TrendingUp
  image: string
  cta: string
  link: string
}

const notifications: Notification[] = [
  {
    id: "1",
    type: "tip",
    title: "Farming Tip",
    message: "Optimal transplanting times for Kutsaga tobacco varieties just released!",
    icon: Lightbulb,
    image: "/images/showcase-harvest.jpg",
    cta: "Read Guide",
    link: "#",
  },
  {
    id: "2",
    type: "price",
    title: "Market Update",
    message: "Tobacco auction floor prices up 12% this week. Grade A averaging $4.50/kg.",
    icon: TrendingUp,
    image: "/images/hero-tobacco-field.jpg",
    cta: "View Prices",
    link: "#",
  },
  {
    id: "3",
    type: "promo",
    title: "Special Offer",
    message: "ProFeeds: 15% off on bulk cattle feed orders this month!",
    icon: Tag,
    image: "/images/popup-feed.jpg",
    cta: "Shop Now",
    link: "#",
  },
  {
    id: "4",
    type: "news",
    title: "Industry News",
    message: "New irrigation subsidies announced for smallholder farmers.",
    icon: Bell,
    image: "/images/irrigation-system.jpg",
    cta: "Learn More",
    link: "#",
  },
  {
    id: "5",
    type: "promo",
    title: "Equipment Sale",
    message: "Irvines Tractors: End of season clearance on John Deere 5E series!",
    icon: Tag,
    image: "/images/popup-tractor.jpg",
    cta: "View Deals",
    link: "#",
  },
  {
    id: "6",
    type: "tip",
    title: "Cattle Tip",
    message: "Best time to deworm cattle is early dry season. Consult your vet.",
    icon: Lightbulb,
    image: "/images/showcase-cattle.jpg",
    cta: "Read More",
    link: "#",
  },
]

export function PopupNotifications() {
  const [activeNotification, setActiveNotification] = useState<Notification | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [progress, setProgress] = useState(100)

  useEffect(() => {
    const initialDelay = setTimeout(() => {
      showRandomNotification()
    }, 5000)

    return () => clearTimeout(initialDelay)
  }, [])

  useEffect(() => {
    if (!isVisible) {
      const nextDelay = Math.random() * 12000 + 10000
      const timer = setTimeout(() => {
        showRandomNotification()
      }, nextDelay)

      return () => clearTimeout(timer)
    }
  }, [isVisible])

  useEffect(() => {
    if (isVisible) {
      setProgress(100)
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev <= 0) {
            clearInterval(interval)
            setIsVisible(false)
            return 0
          }
          return prev - 1.25
        })
      }, 100)

      return () => clearInterval(interval)
    }
  }, [isVisible, activeNotification])

  const showRandomNotification = () => {
    const randomIndex = Math.floor(Math.random() * notifications.length)
    setActiveNotification(notifications[randomIndex])
    setIsVisible(true)
  }

  const dismiss = () => {
    setIsVisible(false)
  }

  if (!activeNotification) return null

  const Icon = activeNotification.icon
  const typeStyles = {
    tip: "border-l-primary",
    price: "border-l-secondary",
    promo: "border-l-accent",
    news: "border-l-foreground",
  }
  const iconBgStyles = {
    tip: "bg-primary text-primary-foreground",
    price: "bg-secondary text-secondary-foreground",
    promo: "bg-accent text-accent-foreground",
    news: "bg-foreground text-background",
  }

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-50 transition-all duration-500",
        isVisible
          ? "opacity-100 translate-x-0 scale-100"
          : "opacity-0 translate-x-8 scale-95 pointer-events-none"
      )}
    >
      <div
        className={cn(
          "w-80 bg-card rounded-xl border border-border shadow-2xl overflow-hidden border-l-4",
          typeStyles[activeNotification.type]
        )}
      >
        {/* Image Header */}
        <div className="relative h-28 overflow-hidden">
          <Image
            src={activeNotification.image}
            alt={activeNotification.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          
          {/* Close Button */}
          <button
            onClick={dismiss}
            className="absolute top-2 right-2 p-1.5 bg-black/50 backdrop-blur-sm hover:bg-black/70 rounded-full transition-colors"
          >
            <X className="h-3.5 w-3.5 text-white" />
          </button>

          {/* Badge */}
          <div className="absolute bottom-2 left-3 flex items-center gap-2">
            <div className={cn("p-1.5 rounded-lg", iconBgStyles[activeNotification.type])}>
              <Icon className="h-3.5 w-3.5" />
            </div>
            <span className="text-white text-xs font-semibold uppercase tracking-wide">
              {activeNotification.title}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-sm text-foreground leading-relaxed mb-3">
            {activeNotification.message}
          </p>
          <a
            href={activeNotification.link}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            {activeNotification.cta}
            <ArrowRight className="h-3 w-3" />
          </a>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-primary/50 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
