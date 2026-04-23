"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Tractor, Wheat, Milk, Leaf, Sprout, Factory, TrendingUp, Users, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { AIAssistant } from "@/components/ai-assistant"

const services = [
  {
    icon: Wheat,
    title: "Crop Advisory",
    description: "Expert guidance on tobacco, maize, wheat, and cotton cultivation. From seed selection to harvest optimization.",
    image: "/images/wheat-field.jpg",
  },
  {
    icon: Milk,
    title: "Dairy & Livestock",
    description: "Comprehensive support for cattle ranching, dairy operations, and animal husbandry best practices.",
    image: "/images/dairy-farming.jpg",
  },
  {
    icon: Tractor,
    title: "Equipment Solutions",
    description: "Connect with authorized dealers for tractors, harvesters, and farming machinery with financing options.",
    image: "/images/irvines-tractor.jpg",
  },
  {
    icon: Sprout,
    title: "Seed & Inputs",
    description: "Access certified seeds, fertilizers, and agrochemicals from trusted Zimbabwe suppliers.",
    image: "/images/seed-nursery.jpg",
  },
  {
    icon: Factory,
    title: "Processing & Storage",
    description: "Post-harvest solutions including silos, cold storage, and processing facilities.",
    image: "/images/showcase-equipment.jpg",
  },
  {
    icon: TrendingUp,
    title: "Market Access",
    description: "Connect directly with buyers, auction floors, and export markets for your produce.",
    image: "/images/showcase-harvest.jpg",
  },
]

const features = [
  { icon: Users, label: "15,000+ Farmers Connected" },
  { icon: Shield, label: "Verified Suppliers Only" },
  { icon: Zap, label: "Real-time Market Prices" },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AIAssistant />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-secondary/10 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              Our Services
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
              Agricultural Solutions for Zimbabwe Farmers
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              From crop advisory to equipment financing, we connect you with everything your farm needs to thrive.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-primary-foreground/90">
                  <feature.icon className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-medium">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <article
                key={index}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="p-2.5 bg-primary/90 backdrop-blur-sm rounded-lg">
                      <service.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary">
                    Learn More
                    <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Transform Your Farm?
            </h2>
            <p className="text-muted-foreground mb-8">
              Connect with our agricultural experts and start your journey to better yields today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-8" asChild>
                <Link href="/contact">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
                <Link href="/directory">
                  Browse Directory
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
