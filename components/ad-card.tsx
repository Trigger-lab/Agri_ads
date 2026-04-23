"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface AdCardProps {
  image: string
  title: string
  sponsor: string
  category: string
  description?: string
  featured?: boolean
  size?: "small" | "medium" | "large"
  className?: string
}

export function AdCard({
  image,
  title,
  sponsor,
  category,
  description,
  featured = false,
  size = "medium",
  className,
}: AdCardProps) {
  const sizeStyles = {
    small: "aspect-square",
    medium: "aspect-[4/5]",
    large: "aspect-[3/4] md:aspect-[4/3]",
  }

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xl bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer",
        featured && "ring-2 ring-secondary/50",
        className
      )}
    >
      {/* Image */}
      <div className={cn("relative overflow-hidden", sizeStyles[size])}>
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Category Badge */}
        <Badge
          className={cn(
            "absolute top-3 left-3 text-xs font-medium",
            featured
              ? "bg-secondary text-secondary-foreground"
              : "bg-white/90 text-foreground backdrop-blur-sm"
          )}
        >
          {category}
        </Badge>

        {/* Featured Tag */}
        {featured && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-accent text-accent-foreground rounded-full">
              Featured
            </span>
          </div>
        )}

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/70 mb-1">
            {sponsor}
          </p>
          <h3 className="font-serif text-lg md:text-xl font-bold text-white leading-tight text-balance">
            {title}
          </h3>
          {description && (
            <p className="text-sm text-white/80 mt-2 line-clamp-2 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Hover border effect */}
      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-secondary/50 transition-colors duration-300 pointer-events-none" />
    </article>
  )
}
