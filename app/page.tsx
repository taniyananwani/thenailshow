"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MainNav } from "@/components/main-nav"
import { db, type NailDesign, type SiteSettings } from "@/lib/database"
import { Sparkles, Crown, ArrowRight, Calendar, Phone, Mail, Clock, Instagram } from "lucide-react"

export default function HomePage() {
  const [featuredDesigns, setFeaturedDesigns] = useState<NailDesign[]>([])
  const [recentDesigns, setRecentDesigns] = useState<NailDesign[]>([])
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()

    // Listen for database changes
    const handleDataChange = () => {
      loadData()
    }

    db.addListener(handleDataChange)

    return () => {
      db.removeListener(handleDataChange)
    }
  }, [])

  const loadData = async () => {
    try {
      const [featured, recent, settings] = await Promise.all([
        db.getFeaturedDesigns(),
        db.getRecentDesigns(6),
        db.getSiteSettings(),
      ])
      setFeaturedDesigns(featured)
      setRecentDesigns(recent)
      setSiteSettings(settings)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-cream-50">
        <div className="animate-pulse">
          <div className="h-20 bg-white/50 mb-8"></div>
          <div className="max-w-6xl mx-auto px-4">
            <div className="h-96 bg-white/50 rounded-3xl mb-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-white/50 rounded-3xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-cream-50">
      {/* Navigation */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-rose-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <MainNav />
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-600/10 to-pink-600/10"></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <Badge className="bg-rose-100 text-rose-700 px-6 py-2 rounded-full mb-6 text-lg">
            <Crown className="w-5 h-5 mr-2" />
            {siteSettings?.tagline || "Premium Nail Art Studio"}
          </Badge>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-rose-900 mb-6 leading-tight">
            Transform Your Nails Into
            <span className="block bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Works of Art
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-rose-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            {siteSettings?.description ||
              "Premium nail art designs and professional services. Transform your nails into works of art."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/gallery">
                <Sparkles className="w-5 h-5 mr-2" />
                Explore Designs
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-rose-400 text-rose-600 hover:bg-rose-50 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm"
            >
              <Link href="/booking">
                <Calendar className="w-5 h-5 mr-2" />
                Book Appointment
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Designs */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full mb-4">
              <Crown className="w-4 h-4 mr-2" />
              Featured Collection
            </Badge>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-rose-900 mb-4">Our Signature Designs</h2>
            <p className="text-xl text-rose-600 max-w-2xl mx-auto">
              Handpicked designs that showcase our artistry and attention to detail
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredDesigns.slice(0, 6).map((design) => (
              <Card
                key={design.id}
                className="group bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 rounded-3xl overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={design.imageUrl || "/placeholder.svg"}
                    alt={design.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-amber-500 text-white">
                      <Crown className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge
                      className={`${
                        design.difficulty === "Beginner"
                          ? "bg-green-100 text-green-700"
                          : design.difficulty === "Intermediate"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {design.difficulty}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="border-rose-300 text-rose-600">
                      {design.category}
                    </Badge>
                    {design.price && <span className="text-xl font-bold text-rose-900">{design.price}</span>}
                  </div>
                  <h3 className="text-xl font-bold text-rose-900 mb-2 group-hover:text-rose-700 transition-colors">
                    {design.title}
                  </h3>
                  <p className="text-rose-600 mb-4 line-clamp-2">{design.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-rose-500">{design.timeRequired}</span>
                    <div className="flex flex-wrap gap-1">
                      {design.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs border-rose-200 text-rose-500">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/gallery">
                View All Designs
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Recent Designs */}
      <section className="py-20 bg-gradient-to-r from-rose-100/50 to-pink-100/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-700 px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4 mr-2" />
              Latest Creations
            </Badge>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-rose-900 mb-4">Fresh Off Our Studio</h2>
            <p className="text-xl text-rose-600 max-w-2xl mx-auto">
              Discover our newest nail art designs and trending styles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentDesigns.map((design) => (
              <Card
                key={design.id}
                className="group bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-3xl overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={design.imageUrl || "/placeholder.svg"}
                    alt={design.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-500 text-white text-xs">New</Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="border-rose-300 text-rose-600 text-xs">
                      {design.category}
                    </Badge>
                    {design.price && <span className="font-bold text-rose-900">{design.price}</span>}
                  </div>
                  <h3 className="font-bold text-rose-900 mb-2">{design.title}</h3>
                  <p className="text-rose-600 text-sm mb-3 line-clamp-2">{design.description}</p>
                  <div className="flex items-center justify-between text-xs text-rose-500">
                    <span>{design.timeRequired}</span>
                    <span>{design.difficulty}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Card className="bg-gradient-to-r from-rose-900 to-pink-900 text-white border-0 shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-12">
              <Crown className="w-16 h-16 mx-auto mb-6 text-amber-300" />
              <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">Ready to Transform Your Nails?</h2>
              <p className="text-xl text-rose-200 mb-8 max-w-2xl mx-auto">
                Book your appointment today and let our expert artists create the perfect nail design for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-rose-900 hover:bg-rose-50 px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Link href="/booking">
                    <Calendar className="w-5 h-5 mr-2" />
                    Book Now
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-rose-900 px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-transparent"
                >
                  <Link href="/contact">
                    <Phone className="w-5 h-5 mr-2" />
                    Contact Us
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-rose-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair font-bold">{siteSettings?.siteName || "The Nail Show"}</h3>
                  <p className="text-rose-200">{siteSettings?.tagline || "Premium Nail Art Studio"}</p>
                </div>
              </div>
              <p className="text-rose-200 mb-6 max-w-md">
                {siteSettings?.description ||
                  "Transform your nails into works of art with our premium nail designs and professional services."}
              </p>
              <div className="flex space-x-4">
                {siteSettings?.socialMedia.instagram && (
                  <a
                    href={siteSettings.socialMedia.instagram}
                    className="w-10 h-10 bg-rose-800 rounded-full flex items-center justify-center hover:bg-rose-700 transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/gallery" className="text-rose-200 hover:text-white transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-rose-200 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="text-rose-200 hover:text-white transition-colors">
                    Book Appointment
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-rose-200 hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-rose-300" />
                  <span className="text-rose-200">{siteSettings?.contactEmail || "hello@thenailshow.com"}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-rose-300" />
                  <span className="text-rose-200">{siteSettings?.contactPhone || "+91 98765 43210"}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-rose-300 mt-1" />
                  <div className="text-rose-200 text-sm">
                    <div>{siteSettings?.businessHours.weekdays || "Monday - Friday: 9:00 AM - 7:00 PM"}</div>
                    <div>{siteSettings?.businessHours.saturday || "Saturday: 10:00 AM - 6:00 PM"}</div>
                    <div>{siteSettings?.businessHours.sunday || "Sunday: 11:00 AM - 5:00 PM"}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-rose-800 pt-8 text-center">
            <p className="text-rose-200">
              {siteSettings?.footerText ||
                "© 2024 The Nail Show. All rights reserved. Crafted with love for beautiful nails."}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
