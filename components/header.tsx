"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, Menu, X, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "The Magazine", href: "/magazine" },
  { label: "Directory", href: "/directory" },
  { label: "Contact", href: "/contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchExpanded, setIsSearchExpanded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg py-3"
          : "bg-white/10 backdrop-blur-sm py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className={cn(
            "p-2 rounded-full transition-all duration-300",
            isScrolled ? "bg-primary" : "bg-white/20 backdrop-blur-md"
          )}>
            <Leaf className={cn(
              "h-5 w-5 transition-colors",
              isScrolled ? "text-primary-foreground" : "text-white"
            )} />
          </div>
          <span className={cn(
            "font-serif text-xl font-bold tracking-tight transition-colors",
            isScrolled ? "text-foreground" : "text-white"
          )}>
            Agri-<span className="text-secondary">Ad</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 hover:bg-white/20",
                isScrolled
                  ? "text-foreground hover:bg-primary/10"
                  : "text-white/90 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Search & Actions */}
        <div className="flex items-center gap-3">
          {/* Search Bar */}
          <div className={cn(
            "hidden md:flex items-center transition-all duration-300 rounded-full overflow-hidden",
            isScrolled
              ? "bg-muted"
              : "bg-white/20 backdrop-blur-md",
            isSearchExpanded ? "w-64" : "w-10"
          )}>
            <button
              onClick={() => setIsSearchExpanded(!isSearchExpanded)}
              className={cn(
                "p-2.5 transition-colors",
                isScrolled ? "text-foreground" : "text-white"
              )}
            >
              <Search className="h-5 w-5" />
            </button>
            {isSearchExpanded && (
              <Input
                type="search"
                placeholder="Search farming tips, products..."
                className="border-0 bg-transparent focus-visible:ring-0 text-sm placeholder:text-muted-foreground"
                autoFocus
              />
            )}
          </div>

          {/* CTA Button */}
          <Button
            className={cn(
              "hidden sm:flex rounded-full font-medium transition-all duration-300",
              isScrolled
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/30"
            )}
            asChild
          >
            <Link href="/contact">Advertise</Link>
          </Button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "lg:hidden p-2 rounded-full transition-colors",
              isScrolled
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/20"
            )}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-lg border-b border-border shadow-xl">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-2">
            {/* Mobile Search */}
            <div className="flex items-center gap-2 bg-muted rounded-full px-4 py-2 mb-4">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="border-0 bg-transparent focus-visible:ring-0 text-sm"
              />
            </div>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-4 py-3 text-foreground font-medium rounded-lg hover:bg-muted transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button className="mt-4 rounded-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <Link href="/contact">Advertise With Us</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
