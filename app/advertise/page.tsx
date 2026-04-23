"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { AnimatedHeading } from "@/components/animated-text"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { 
  Check, 
  Newspaper, 
  Monitor, 
  Smartphone, 
  Mail, 
  CreditCard, 
  Building2, 
  DollarSign,
  Image as ImageIcon,
  LayoutGrid,
  Megaphone,
  Star,
  Zap,
  Eye
} from "lucide-react"
import Image from "next/image"

const adSpaces = [
  {
    id: "hero-banner",
    name: "Hero Banner",
    description: "Premium full-width banner at the top of homepage",
    size: "1920x600px",
    price: "$500/month",
    views: "50K+ impressions",
    position: "Homepage Top",
    popular: true,
  },
  {
    id: "sidebar",
    name: "Sidebar Ad",
    description: "Sticky sidebar advertisement on all pages",
    size: "300x600px",
    price: "$200/month",
    views: "30K+ impressions",
    position: "All Pages",
    popular: false,
  },
  {
    id: "magazine-feature",
    name: "Magazine Feature",
    description: "Full article feature in our digital magazine",
    size: "Article + Images",
    price: "$350/month",
    views: "25K+ readers",
    position: "Magazine Section",
    popular: true,
  },
  {
    id: "carousel",
    name: "Carousel Slot",
    description: "Rotating product card in horizontal carousel",
    size: "400x300px",
    price: "$150/month",
    views: "40K+ impressions",
    position: "Homepage Carousel",
    popular: false,
  },
  {
    id: "popup",
    name: "Popup Notification",
    description: "Attention-grabbing popup ad with image",
    size: "350x150px",
    price: "$100/month",
    views: "20K+ impressions",
    position: "Site-wide",
    popular: false,
  },
  {
    id: "directory-listing",
    name: "Directory Listing",
    description: "Featured listing in supplier directory",
    size: "Logo + Details",
    price: "$75/month",
    views: "15K+ views",
    position: "Directory Page",
    popular: false,
  },
]

const paymentMethods = [
  { name: "EcoCash", icon: Smartphone },
  { name: "Bank Transfer", icon: Building2 },
  { name: "USD Cash", icon: DollarSign },
  { name: "Visa/Mastercard", icon: CreditCard },
]

const conditions = [
  "All advertisements must be related to agriculture, farming, or rural development",
  "Content must be appropriate and not contain offensive material",
  "Images must be high-quality (minimum 72dpi, preferably 150dpi)",
  "Advertisements are reviewed within 24-48 hours before publishing",
  "Payment is required upfront before ad placement",
  "Cancellation requires 7 days notice for refund eligibility",
  "Agri-Ad reserves the right to reject inappropriate content",
  "Ad performance reports provided monthly",
]

export default function AdvertisePage() {
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null)
  
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-tractor-tobacco.jpg"
            alt="Advertise with Agri-Ad"
            fill
            className="object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-background/80 to-background" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <Badge className="mb-4 bg-accent text-accent-foreground">Grow Your Business</Badge>
          <AnimatedHeading className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
            Advertise With Agri-Ad
          </AnimatedHeading>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Reach thousands of Zimbabwean farmers, agricultural businesses, and rural communities 
            through our premium digital advertising platform.
          </p>
          
          <div className="flex flex-wrap gap-8 mt-12">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">50K+</p>
                <p className="text-sm text-muted-foreground">Monthly Views</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                <Megaphone className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">15K+</p>
                <p className="text-sm text-muted-foreground">Active Farmers</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">98%</p>
                <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Ad Spaces Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Choose Your Space</Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Advertisement Spaces
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select from our range of premium ad placements designed to maximize your visibility 
              and reach your target audience effectively.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adSpaces.map((space) => (
              <Card 
                key={space.id}
                className={`relative cursor-pointer transition-all duration-300 hover:shadow-xl ${
                  selectedSpace === space.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedSpace(space.id)}
              >
                {space.popular && (
                  <div className="absolute -top-3 -right-3 z-10">
                    <Badge className="bg-accent text-accent-foreground">
                      <Star className="w-3 h-3 mr-1" /> Popular
                    </Badge>
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      {space.id === "hero-banner" && <Monitor className="w-5 h-5 text-primary" />}
                      {space.id === "sidebar" && <LayoutGrid className="w-5 h-5 text-primary" />}
                      {space.id === "magazine-feature" && <Newspaper className="w-5 h-5 text-primary" />}
                      {space.id === "carousel" && <ImageIcon className="w-5 h-5 text-primary" />}
                      {space.id === "popup" && <Megaphone className="w-5 h-5 text-primary" />}
                      {space.id === "directory-listing" && <Building2 className="w-5 h-5 text-primary" />}
                    </div>
                    <CardTitle className="text-lg">{space.name}</CardTitle>
                  </div>
                  <CardDescription>{space.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Size:</span>
                      <span className="font-medium">{space.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Position:</span>
                      <span className="font-medium">{space.position}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Reach:</span>
                      <span className="font-medium text-primary">{space.views}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t">
                      <span className="text-muted-foreground">Price:</span>
                      <span className="text-xl font-bold text-foreground">{space.price}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant={selectedSpace === space.id ? "default" : "outline"}>
                    {selectedSpace === space.id ? "Selected" : "Select This Space"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Visual Guide Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Visual Guide</Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Where Your Ad Will Appear
            </h2>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl shadow-2xl overflow-hidden border">
              {/* Mock Website Layout */}
              <div className="bg-primary/10 p-4 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-white/50 rounded h-6 mx-4" />
              </div>
              
              <div className="p-4">
                {/* Hero Banner Position */}
                <div className="bg-accent/20 border-2 border-dashed border-accent rounded-lg p-8 mb-4 text-center">
                  <p className="font-semibold text-accent">Hero Banner (1920x600px)</p>
                  <p className="text-sm text-muted-foreground">Premium top placement</p>
                </div>
                
                <div className="flex gap-4">
                  {/* Main Content */}
                  <div className="flex-1 space-y-4">
                    <div className="bg-muted/50 rounded-lg p-4 h-32" />
                    
                    {/* Carousel Position */}
                    <div className="bg-secondary/20 border-2 border-dashed border-secondary rounded-lg p-4 text-center">
                      <p className="font-semibold text-secondary-foreground">Carousel Slot (400x300px)</p>
                    </div>
                    
                    <div className="bg-muted/50 rounded-lg p-4 h-24" />
                    
                    {/* Magazine Feature */}
                    <div className="bg-primary/20 border-2 border-dashed border-primary rounded-lg p-4 text-center">
                      <p className="font-semibold text-primary">Magazine Feature Article</p>
                    </div>
                  </div>
                  
                  {/* Sidebar */}
                  <div className="w-48 space-y-4">
                    <div className="bg-blue-100 border-2 border-dashed border-blue-400 rounded-lg p-4 h-64 flex items-center justify-center text-center">
                      <div>
                        <p className="font-semibold text-blue-600">Sidebar Ad</p>
                        <p className="text-xs text-blue-500">(300x600px)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Popup Indicator */}
              <div className="absolute bottom-20 right-8 bg-green-100 border-2 border-dashed border-green-500 rounded-lg p-3 shadow-lg">
                <p className="text-xs font-semibold text-green-600">Popup (350x150px)</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Payment Methods */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Easy Payment</Badge>
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Payment Methods
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {paymentMethods.map((method) => (
              <div 
                key={method.name}
                className="bg-card rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow"
              >
                <method.icon className="w-10 h-10 mx-auto mb-3 text-primary" />
                <p className="font-semibold">{method.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Terms & Conditions */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <Badge className="mb-4">Important</Badge>
              <h2 className="text-3xl font-serif font-bold text-foreground">
                Terms & Conditions
              </h2>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {conditions.map((condition, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{condition}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <Badge className="mb-4">Get Started</Badge>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
                Submit Your Advertisement
              </h2>
              <p className="text-muted-foreground">
                Fill out the form below and our team will contact you within 24 hours.
              </p>
            </div>
            
            <Card>
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Company Name</label>
                      <Input placeholder="Your company name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Contact Person</label>
                      <Input placeholder="Full name" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email</label>
                      <Input type="email" placeholder="email@company.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone</label>
                      <Input placeholder="+263 77 123 4567" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Ad Space Interest</label>
                    <select className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="">Select an ad space</option>
                      {adSpaces.map((space) => (
                        <option key={space.id} value={space.id}>
                          {space.name} - {space.price}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Advertisement Description</label>
                    <Textarea 
                      placeholder="Describe your product/service and what you want to advertise..."
                      rows={4}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Upload Materials (Optional)</label>
                    <div className="border-2 border-dashed border-input rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                      <ImageIcon className="w-10 h-10 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Drag & drop your images here, or click to browse
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Supports: JPG, PNG, GIF (Max 10MB)
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <input type="checkbox" id="terms" className="mt-1" />
                    <label htmlFor="terms" className="text-sm text-muted-foreground">
                      I agree to the terms and conditions and understand that my advertisement 
                      will be reviewed before publication.
                    </label>
                  </div>
                  
                  <Button size="lg" className="w-full">
                    <Mail className="mr-2 w-5 h-5" />
                    Submit Advertisement Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-80">
            © 2024 Agri-Ad Zimbabwe. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
