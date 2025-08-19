"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { db, type SiteSettings } from "@/lib/database"
import { Menu, Crown, Sparkles, Calendar, Phone, Mail, User, ShoppingBag } from "lucide-react"

export function MainNav() {
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    loadSiteSettings()

    // Listen for database changes
    const handleDataChange = () => {
      loadSiteSettings()
    }

    db.addListener(handleDataChange)

    return () => {
      db.removeListener(handleDataChange)
    }
  }, [])

  const loadSiteSettings = async () => {
    try {
      const settings = await db.getSiteSettings()
      setSiteSettings(settings)
    } catch (error) {
      console.error("Error loading site settings:", error)
    }
  }

  const navItems = [
    { name: "Gallery", href: "/gallery", icon: Sparkles },
    { name: "About", href: "/about", icon: User },
    { name: "Shop", href: "/shop", icon: ShoppingBag },
    { name: "Book Appointment", href: "/booking", icon: Calendar },
    { name: "Contact", href: "/contact", icon: Phone },
  ]

  return (
    <nav className="flex items-center justify-between w-full">
      {/* Logo */}
      <Link href="/" className="flex items-center space-x-3">
        <div className="relative w-12 h-12">
          <Image
            src={siteSettings?.logo || "/images/the-nail-show-logo.png"}
            alt={siteSettings?.siteName || "The Nail Show"}
            width={48}
            height={48}
            className="object-contain rounded-lg"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = "/placeholder.svg?height=48&width=48&text=Logo"
            }}
          />
        </div>
        <div className="hidden sm:block">
          <h1 className="text-xl font-playfair font-bold text-rose-900">{siteSettings?.siteName || "The Nail Show"}</h1>
          <p className="text-sm text-rose-600">{siteSettings?.tagline || "Premium Nail Art Studio"}</p>
        </div>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center space-x-8">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center space-x-2 text-rose-700 hover:text-rose-900 transition-colors font-medium"
          >
            <item.icon className="w-4 h-4" />
            <span>{item.name}</span>
          </Link>
        ))}
        <Link href="/admin">
          <Button variant="outline" size="sm" className="border-rose-300 text-rose-700 hover:bg-rose-50 bg-transparent">
            <Crown className="w-4 h-4 mr-2" />
            Admin
          </Button>
        </Link>
      </div>

      {/* Mobile Navigation */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild className="lg:hidden">
          <Button variant="ghost" size="sm" className="text-rose-700">
            <Menu className="w-6 h-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-80 bg-gradient-to-b from-rose-50 to-pink-50">
          <div className="flex flex-col h-full">
            {/* Mobile Logo */}
            <div className="flex items-center space-x-3 mb-8 pb-6 border-b border-rose-200">
              <div className="relative w-10 h-10">
                <Image
                  src={siteSettings?.logo || "/images/the-nail-show-logo.png"}
                  alt={siteSettings?.siteName || "The Nail Show"}
                  width={40}
                  height={40}
                  className="object-contain rounded-lg"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = "/placeholder.svg?height=40&width=40&text=Logo"
                  }}
                />
              </div>
              <div>
                <h2 className="font-playfair font-bold text-rose-900">{siteSettings?.siteName || "The Nail Show"}</h2>
                <p className="text-sm text-rose-600">{siteSettings?.tagline || "Premium Nail Art Studio"}</p>
              </div>
            </div>

            {/* Mobile Menu Items */}
            <div className="flex-1 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center space-x-3 p-3 rounded-xl text-rose-700 hover:text-rose-900 hover:bg-rose-100 transition-all duration-200"
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-3 p-3 rounded-xl text-rose-700 hover:text-rose-900 hover:bg-rose-100 transition-all duration-200"
              >
                <Crown className="w-5 h-5" />
                <span className="font-medium">Admin Panel</span>
              </Link>
            </div>

            {/* Mobile Contact Info */}
            <div className="pt-6 border-t border-rose-200 space-y-3">
              <div className="flex items-center space-x-3 text-rose-600">
                <Phone className="w-4 h-4" />
                <span className="text-sm">{siteSettings?.contactPhone || "+91 98765 43210"}</span>
              </div>
              <div className="flex items-center space-x-3 text-rose-600">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{siteSettings?.contactEmail || "hello@thenailshow.com"}</span>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  )
}
