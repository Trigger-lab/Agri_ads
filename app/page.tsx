"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Tractor, Wheat, Milk, Droplets, ChevronDown, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Leaf, Users, TrendingUp, Award, Sprout } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { AIAssistant } from "@/components/ai-assistant"
import { PopupNotifications } from "@/components/popup-notifications"
import { AdCard } from "@/components/ad-card"
import { ShowcaseSections } from "@/components/showcase-sections"
import { HorizontalCarousel } from "@/components/horizontal-carousel"
import { VideoSection } from "@/components/video-section"

const featuredAds = [
  {
    image: "/images/profeeds-bags.jpg",
    title: "Premium Cattle & Poultry Feed Solutions",
    sponsor: "ProFeeds Zimbabwe",
    category: "Animal Nutrition",
    description: "High-quality, locally formulated feeds for maximum yield. Trusted by over 5,000 farmers nationwide.",
    featured: true,
    size: "large" as const,
  },
  {
    image: "/images/irvines-tractor.jpg",
    title: "John Deere 5E Series Now Available",
    sponsor: "Irvines Farm Equipment",
    category: "Machinery",
    description: "Finance options available. Trade-in your old tractor today.",
    featured: true,
    size: "large" as const,
  },
  {
    image: "/images/seed-nursery.jpg",
    title: "Kutsaga Certified Tobacco Seeds",
    sponsor: "Zimbabwe Seeds Co.",
    category: "Seeds",
    size: "medium" as const,
  },
  {
    image: "/images/irrigation-system.jpg",
    title: "Center Pivot Irrigation Systems",
    sponsor: "Agritex Solutions",
    category: "Irrigation",
    size: "medium" as const,
  },
]

const farmingTips = [
  {
    icon: Wheat,
    title: "Tobacco Cultivation",
    description: "Optimal planting times, curing techniques, and auction preparation for maximum returns.",
    link: "/magazine",
  },
  {
    icon: Milk,
    title: "Dairy Farming",
    description: "Modern dairy techniques, herd management, and milk production optimization strategies.",
    link: "/magazine",
  },
  {
    icon: Sprout,
    title: "Maize & Wheat",
    description: "Soil preparation, planting schedules, and pest management for grain crops.",
    link: "/magazine",
  },
  {
    icon: Tractor,
    title: "Mechanization",
    description: "Equipment selection, maintenance schedules, and cost-effective farming practices.",
    link: "/magazine",
  },
  {
    icon: Droplets,
    title: "Irrigation Mastery",
    description: "Water-saving techniques and system selection for Zimbabwe's changing climate.",
    link: "/magazine",
  },
  {
    icon: Leaf,
    title: "Cotton Farming",
    description: "Complete guide to cotton cultivation, from planting to ginning for best prices.",
    link: "/magazine",
  },
]

const stats = [
  { value: "15K+", label: "Active Farmers", icon: Users },
  { value: "500+", label: "Suppliers", icon: TrendingUp },
  { value: "98%", label: "Satisfaction", icon: Award },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AIAssistant />
      <PopupNotifications />

      {/* Hero Section - Redesigned with Green Effects */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image - Tractor on Tobacco Farm */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-tractor-tobacco.jpg"
            alt="Tractor on Zimbabwean tobacco farm"
            fill
            className="object-cover"
            priority
          />
          {/* Green Glassmorphic Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-primary/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
          
          {/* Animated Green Particles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-10 w-32 h-32 bg-primary/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute top-40 right-20 w-48 h-48 bg-secondary/30 rounded-full blur-3xl animate-pulse delay-1000" />
            <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse delay-500" />
            <div className="absolute bottom-20 right-1/3 w-36 h-36 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-700" />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-xs font-medium mb-6 border border-white/20">
              <Leaf className="h-3.5 w-3.5 text-secondary" />
              Zimbabwe&apos;s Premier Agricultural Platform
            </span>
            <h1 className="font-serif text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 text-balance">
              Cultivating Success in{" "}
              <span className="text-secondary">Zimbabwe&apos;s</span> Agricultural Future
            </h1>
            <p className="text-sm md:text-base text-white/80 max-w-xl mx-auto mb-6 leading-relaxed">
              Your digital companion for farming excellence. Connect with suppliers, discover insights, and grow your agricultural enterprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                size="lg"
                className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-6 py-5 text-sm font-semibold shadow-xl hover:shadow-2xl transition-all"
                asChild
              >
                <Link href="/directory">
                  Explore Marketplace
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 px-6 py-5 text-sm"
                asChild
              >
                <Link href="/magazine">Read The Magazine</Link>
              </Button>
            </div>

            {/* Stats - Glassmorphic Cards */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 px-5 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20"
                >
                  <div className="p-2 bg-secondary/30 rounded-lg">
                    <stat.icon className="h-4 w-4 text-secondary" />
                  </div>
                  <div className="text-left">
                    <span className="block text-lg md:text-xl font-bold text-white">{stat.value}</span>
                    <span className="text-xs text-white/70">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="p-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <ChevronDown className="h-5 w-5 text-white/70" />
          </div>
        </div>
      </section>

      {/* Showcase Sections - Alternating Image/Text Layout */}
      <ShowcaseSections />

      {/* Featured Ads - Masonry Grid */}
      <section id="magazine" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary-foreground rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
              Featured Partners
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
              Marketplace Spotlight
            </h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Discover premium agricultural products, equipment, and services from Zimbabwe&apos;s trusted suppliers.
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-auto">
            {/* Large featured cards */}
            <div className="md:col-span-2 lg:col-span-1 lg:row-span-2">
              <AdCard {...featuredAds[0]} size="large" className="h-full" />
            </div>
            <div className="lg:row-span-2">
              <AdCard {...featuredAds[1]} size="large" className="h-full" />
            </div>
            
            {/* Medium cards */}
            {featuredAds.slice(2).map((ad, index) => (
              <AdCard key={index} {...ad} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" size="lg" className="rounded-full" asChild>
              <Link href="/directory">
                View All Listings
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Horizontal Carousel */}
      <HorizontalCarousel />

      {/* Video Section */}
      <VideoSection />

      {/* Knowledge Center / Farming Tips */}
      <section id="services" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
              Knowledge Center
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
              Expert Farming Insights
            </h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Learn from Zimbabwe&apos;s top agronomists. Practical guides for tobacco, cattle, dairy, maize, wheat, cotton, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {farmingTips.map((tip, index) => (
              <Link
                key={index}
                href={tip.link}
                className="group bg-card rounded-xl p-5 border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="p-2.5 bg-primary/10 rounded-lg w-fit mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <tip.icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {tip.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {tip.description}
                </p>
                <span className="inline-flex items-center text-xs font-medium text-primary">
                  Learn More
                  <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ProFeeds & Irvines Featured Ads */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* ProFeeds Ad */}
            <div className="relative rounded-2xl overflow-hidden group">
              <Image
                src="/images/profeeds-bags.jpg"
                alt="ProFeeds Zimbabwe"
                width={600}
                height={400}
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <span className="inline-block px-3 py-1 bg-secondary/90 text-secondary-foreground rounded-full text-xs font-semibold mb-3">
                  Premium Partner
                </span>
                <h3 className="font-serif text-2xl font-bold mb-2">ProFeeds Zimbabwe</h3>
                <p className="text-white/90 text-sm mb-4">
                  Premium cattle, poultry, and pig feeds formulated for Zimbabwe&apos;s livestock. Boost your yields with our scientifically balanced nutrition.
                </p>
                <Button size="sm" className="rounded-full bg-white text-primary hover:bg-white/90">
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Supplier
                </Button>
              </div>
            </div>

            {/* Irvines Ad */}
            <div className="relative rounded-2xl overflow-hidden group">
              <Image
                src="/images/irvines-tractor.jpg"
                alt="Irvines Farm Equipment"
                width={600}
                height={400}
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <span className="inline-block px-3 py-1 bg-secondary/90 text-secondary-foreground rounded-full text-xs font-semibold mb-3">
                  Authorized Dealer
                </span>
                <h3 className="font-serif text-2xl font-bold mb-2">Irvines Farm Equipment</h3>
                <p className="text-white/90 text-sm mb-4">
                  Official John Deere dealer in Zimbabwe. New tractors, combine harvesters, parts, and servicing. Flexible finance options available.
                </p>
                <Button size="sm" className="rounded-full bg-white text-primary hover:bg-white/90">
                  <Phone className="h-4 w-4 mr-2" />
                  Get Quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Directory Banner */}
      <section id="directory" className="py-16 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Green Glassmorphic Background */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
              Connect with Zimbabwe&apos;s Agricultural Network
            </h2>
            <p className="text-sm text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              From seed suppliers to equipment dealers, veterinary services to financial institutions - find every resource your farm needs.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button size="lg" className="rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 px-6" asChild>
                <Link href="/directory">Browse Directory</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-6"
                asChild
              >
                <Link href="/contact">List Your Business</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Ads Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
              Sponsored Content
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
              More from Our Partners
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <AdCard
              image="/images/dairy-farming.jpg"
              title="Dairy Equipment & Supplies"
              sponsor="ZimDairy Solutions"
              category="Dairy"
              size="small"
            />
            <AdCard
              image="/images/wheat-field.jpg"
              title="Winter Wheat Seeds"
              sponsor="Seedco Zimbabwe"
              category="Seeds"
              size="small"
            />
            <AdCard
              image="/images/cotton-harvest.jpg"
              title="Cotton Marketing"
              sponsor="Cottco Zimbabwe"
              category="Cotton"
              size="small"
            />
            <AdCard
              image="/images/maize-field.jpg"
              title="SC513 Maize Seed"
              sponsor="Seedco Zimbabwe"
              category="Maize"
              size="small"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-primary rounded-full">
                  <Leaf className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-serif text-lg font-bold">
                  Agri-<span className="text-secondary">Ad</span>
                </span>
              </div>
              <p className="text-background/70 text-sm leading-relaxed mb-5">
                Zimbabwe&apos;s premier digital platform connecting farmers with suppliers, knowledge, and opportunities.
              </p>
              <div className="flex gap-3">
                <a href="#" className="p-2 bg-background/10 rounded-full hover:bg-background/20 transition-colors">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 bg-background/10 rounded-full hover:bg-background/20 transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 bg-background/10 rounded-full hover:bg-background/20 transition-colors">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 bg-background/10 rounded-full hover:bg-background/20 transition-colors">
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-sm mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link href="/directory" className="hover:text-background transition-colors">Marketplace</Link></li>
                <li><Link href="/magazine" className="hover:text-background transition-colors">Knowledge Center</Link></li>
                <li><Link href="/directory" className="hover:text-background transition-colors">Business Directory</Link></li>
                <li><Link href="/services" className="hover:text-background transition-colors">Market Prices</Link></li>
                <li><Link href="/services" className="hover:text-background transition-colors">Weather Updates</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-sm mb-3">Services</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link href="/contact" className="hover:text-background transition-colors">Advertise With Us</Link></li>
                <li><Link href="/contact" className="hover:text-background transition-colors">List Your Products</Link></li>
                <li><Link href="/contact" className="hover:text-background transition-colors">Premium Membership</Link></li>
                <li><Link href="/services" className="hover:text-background transition-colors">Agricultural Consulting</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-sm mb-3">Contact Us</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-secondary" />
                  <span>14 Samora Machel Ave, Harare</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-secondary" />
                  <span>+263 242 123 456</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-secondary" />
                  <span>hello@agri-ad.co.zw</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-6 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-background/50">
            <p>&copy; 2026 Agri-Ad Zimbabwe. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-background transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
