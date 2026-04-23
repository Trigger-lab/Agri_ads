"use client"

import Image from "next/image"
import Link from "next/link"
import { Search, MapPin, Phone, Star, ArrowRight, Filter, Tractor, Wheat, Milk, Leaf, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { AIAssistant } from "@/components/ai-assistant"

const categories = [
  { icon: Tractor, label: "Equipment", count: 124 },
  { icon: Wheat, label: "Seeds & Inputs", count: 89 },
  { icon: Package, label: "Animal Feed", count: 56 },
  { icon: Milk, label: "Dairy", count: 34 },
  { icon: Leaf, label: "Fertilizers", count: 67 },
]

const featuredSuppliers = [
  {
    image: "/images/profeeds-bags.jpg",
    name: "ProFeeds Zimbabwe",
    category: "Animal Nutrition",
    description: "Premium cattle, poultry, and pig feeds. Locally formulated for maximum yield.",
    location: "Harare, Zimbabwe",
    rating: 4.9,
    reviews: 234,
    featured: true,
    badge: "Top Rated",
  },
  {
    image: "/images/irvines-tractor.jpg",
    name: "Irvines Farm Equipment",
    category: "Machinery & Tractors",
    description: "Authorized John Deere dealer. New and used tractors, parts, and servicing.",
    location: "Bulawayo, Zimbabwe",
    rating: 4.8,
    reviews: 189,
    featured: true,
    badge: "Verified",
  },
  {
    image: "/images/seed-nursery.jpg",
    name: "Zimbabwe Seeds Co.",
    category: "Seeds & Nursery",
    description: "Kutsaga certified tobacco seeds, maize, and vegetable seedlings.",
    location: "Marondera, Zimbabwe",
    rating: 4.7,
    reviews: 156,
    featured: false,
  },
  {
    image: "/images/irrigation-system.jpg",
    name: "Agritex Solutions",
    category: "Irrigation Systems",
    description: "Center pivot, drip, and sprinkler irrigation. Installation and maintenance.",
    location: "Harare, Zimbabwe",
    rating: 4.6,
    reviews: 98,
    featured: false,
  },
  {
    image: "/images/animal-feed.jpg",
    name: "National Foods Agri",
    category: "Animal Feed",
    description: "Complete range of livestock feeds and supplements.",
    location: "Harare, Zimbabwe",
    rating: 4.5,
    reviews: 145,
    featured: false,
  },
  {
    image: "/images/tractor-farming.jpg",
    name: "FarmParts Direct",
    category: "Spare Parts",
    description: "Genuine spare parts for all major tractor brands. Same-day delivery.",
    location: "Gweru, Zimbabwe",
    rating: 4.4,
    reviews: 87,
    featured: false,
  },
]

export default function DirectoryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AIAssistant />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-6">
              Agricultural Business Directory
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Find trusted suppliers, dealers, and service providers across Zimbabwe.
            </p>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search suppliers, products, services..."
                  className="pl-12 h-14 rounded-full bg-white text-foreground border-0 focus-visible:ring-2 focus-visible:ring-secondary"
                />
              </div>
              <Button size="lg" className="h-14 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-8">
                <Filter className="h-5 w-5 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat, index) => (
              <button
                key={index}
                className="flex items-center gap-3 px-6 py-4 bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all group"
              >
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <cat.icon className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className="block font-semibold text-foreground">{cat.label}</span>
                  <span className="text-xs text-muted-foreground">{cat.count} listings</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Suppliers */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                Featured Suppliers
              </h2>
              <p className="text-muted-foreground mt-1">Top-rated businesses in Zimbabwe</p>
            </div>
            <Button variant="outline" className="rounded-full hidden md:flex">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Suppliers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredSuppliers.map((supplier, index) => (
              <article
                key={index}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={supplier.image}
                    alt={supplier.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  {supplier.badge && (
                    <div className="absolute top-3 right-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        supplier.badge === "Top Rated" 
                          ? "bg-secondary text-secondary-foreground" 
                          : "bg-primary text-primary-foreground"
                      }`}>
                        {supplier.badge}
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-foreground rounded-full text-xs font-medium">
                      {supplier.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {supplier.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3 line-clamp-2">
                    {supplier.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {supplier.location}
                    </span>
                    <span className="flex items-center gap-1 text-secondary">
                      <Star className="h-4 w-4 fill-secondary" />
                      {supplier.rating} ({supplier.reviews})
                    </span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border flex gap-3">
                    <Button size="sm" className="flex-1 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                      <Phone className="h-4 w-4 mr-2" />
                      Contact
                    </Button>
                    <Button size="sm" variant="outline" className="rounded-full">
                      View
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-10 md:hidden">
            <Button variant="outline" className="rounded-full">
              View All Listings
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* List Your Business CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-foreground mb-4">
              List Your Business
            </h2>
            <p className="text-muted-foreground mb-8">
              Join Zimbabwe&apos;s largest agricultural marketplace and connect with thousands of farmers.
            </p>
            <Button size="lg" className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-8" asChild>
              <Link href="/contact">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
