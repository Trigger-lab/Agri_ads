"use client"

import { useState } from "react"
import Image from "next/image"
import { Play, Clock, Eye } from "lucide-react"
import { cn } from "@/lib/utils"

interface VideoItem {
  thumbnail: string
  title: string
  duration: string
  views: string
  category: string
}

const videos: VideoItem[] = [
  {
    thumbnail: "/images/showcase-harvest.jpg",
    title: "Complete Guide to Tobacco Curing",
    duration: "12:45",
    views: "24.5K",
    category: "Tobacco",
  },
  {
    thumbnail: "/images/showcase-cattle.jpg",
    title: "Brahman Cattle: Breeding for Success",
    duration: "18:30",
    views: "15.2K",
    category: "Livestock",
  },
  {
    thumbnail: "/images/showcase-greenhouse.jpg",
    title: "Drip Irrigation Installation Guide",
    duration: "09:15",
    views: "32.1K",
    category: "Technology",
  },
  {
    thumbnail: "/images/showcase-equipment.jpg",
    title: "Tractor Maintenance Essentials",
    duration: "14:20",
    views: "19.8K",
    category: "Equipment",
  },
]

export function VideoSection() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null)

  return (
    <section className="py-16 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-secondary/20 text-secondary rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            AgriHub TV
          </span>
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-background mb-3">
            Learn From The Experts
          </h2>
          <p className="text-background/70 max-w-xl mx-auto text-sm">
            Watch tutorials, farm tours, and expert interviews to enhance your agricultural knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, index) => (
            <article
              key={index}
              className="group cursor-pointer"
              onClick={() => setActiveVideo(activeVideo === index ? null : index)}
            >
              <div className="relative aspect-video rounded-xl overflow-hidden mb-3">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Green Glassmorphic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={cn(
                    "w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transition-all",
                    "group-hover:scale-110 group-hover:bg-white"
                  )}>
                    <Play className="h-6 w-6 text-primary ml-0.5" />
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 backdrop-blur-sm text-white text-xs font-medium rounded flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {video.duration}
                </span>

                {/* Category Badge */}
                <span className="absolute top-2 left-2 px-2 py-0.5 bg-primary/90 text-primary-foreground text-xs font-medium rounded">
                  {video.category}
                </span>
              </div>

              <h3 className="font-semibold text-background text-sm mb-2 group-hover:text-secondary transition-colors line-clamp-2">
                {video.title}
              </h3>
              <div className="flex items-center gap-1 text-background/60 text-xs">
                <Eye className="h-3 w-3" />
                <span>{video.views} views</span>
              </div>
            </article>
          ))}
        </div>

        {/* Video Modal */}
        {activeVideo !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <div className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Play className="h-10 w-10 text-primary" />
                  </div>
                  <p className="text-white/80 text-lg">{videos[activeVideo].title}</p>
                  <p className="text-white/50 text-sm mt-2">Video player placeholder - Connect your video source</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
