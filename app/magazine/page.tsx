"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock, Eye, Bookmark, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { AIAssistant } from "@/components/ai-assistant"

const featuredArticle = {
  image: "/images/showcase-harvest.jpg",
  category: "Tobacco",
  title: "The Complete Guide to Zimbabwe Tobacco Cultivation in 2026",
  excerpt: "From selecting the right Kutsaga variety to mastering the curing process, this comprehensive guide covers everything you need to achieve top auction prices.",
  author: "Dr. Moses Chirinda",
  readTime: "12 min read",
  views: "4.2K",
}

const articles = [
  {
    image: "/images/cattle-ranching.jpg",
    category: "Livestock",
    title: "Brahman Cattle: Breeding for Zimbabwe's Climate",
    excerpt: "Why Brahman cattle are ideal for Zimbabwe's conditions and how to build a profitable herd.",
    readTime: "8 min",
  },
  {
    image: "/images/dairy-farming.jpg",
    category: "Dairy",
    title: "Modern Dairy Farming Techniques",
    excerpt: "Boost your milk production with these proven dairy management practices.",
    readTime: "6 min",
  },
  {
    image: "/images/maize-field.jpg",
    category: "Crops",
    title: "Maize Cultivation: Maximize Your Harvest",
    excerpt: "Expert tips on soil preparation, planting schedules, and pest management for maize.",
    readTime: "7 min",
  },
  {
    image: "/images/wheat-field.jpg",
    category: "Crops",
    title: "Winter Wheat: A Profitable Off-Season Crop",
    excerpt: "Everything you need to know about growing wheat in Zimbabwe's winter season.",
    readTime: "5 min",
  },
  {
    image: "/images/cotton-harvest.jpg",
    category: "Cotton",
    title: "Cotton Farming Revival in Zimbabwe",
    excerpt: "The resurgence of cotton farming and how to capitalize on growing demand.",
    readTime: "6 min",
  },
  {
    image: "/images/irrigation-system.jpg",
    category: "Technology",
    title: "Smart Irrigation for Water Conservation",
    excerpt: "How to reduce water usage by 40% while improving crop yields.",
    readTime: "9 min",
  },
]

const categories = ["All", "Tobacco", "Livestock", "Crops", "Dairy", "Technology", "Equipment"]

export default function MagazinePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AIAssistant />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              The Magazine
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
              Agri-Ad <span className="text-secondary">Insights</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Expert knowledge, farming tips, and industry news from Zimbabwe&apos;s leading agricultural publication.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border hover:border-primary/50 text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <article className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-card rounded-2xl overflow-hidden border border-border shadow-lg">
            <div className="relative h-80 lg:h-full min-h-[400px]">
              <Image
                src={featuredArticle.image}
                alt={featuredArticle.title}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-semibold">
                  Featured
                </span>
              </div>
            </div>
            <div className="p-8 lg:p-12">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold mb-4">
                {featuredArticle.category}
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
                {featuredArticle.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {featuredArticle.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="font-medium text-foreground">{featuredArticle.author}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {featuredArticle.readTime}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {featuredArticle.views}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Read Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <button className="p-2.5 rounded-full border border-border hover:bg-muted transition-colors">
                  <Bookmark className="h-5 w-5 text-muted-foreground" />
                </button>
                <button className="p-2.5 rounded-full border border-border hover:bg-muted transition-colors">
                  <Share2 className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-serif text-xl font-bold text-foreground">Latest Articles</h3>
            <Button variant="outline" className="rounded-full">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <article
                key={index}
                className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-foreground rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-serif text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
