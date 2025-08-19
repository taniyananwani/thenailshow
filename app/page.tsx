"use client"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MainNav } from "@/components/main-nav"
import { db } from "@/lib/database"
import { useRealtimeData } from "@/hooks/use-realtime-data"
import {
  Crown,
  Clock,
  Sparkles,
  Heart,
  Instagram,
  Phone,
  Mail,
  MapPin,
  Calendar,
  ArrowRight,
  Zap,
  Award,
  Users,
} from "lucide-react"

export default function HomePage() {
  const { data: siteSettings } = useRealtimeData(() => db.getSiteSettings(), {
    siteName: "The Nail Show",
    tagline: "Premium Nail Art Studio",
    description: "Transform your nails into works of art with our premium nail designs and professional services.",
    logo: "/images/the-nail-show-logo.png",
    contactEmail: "hello@thenailshow.com",
    contactPhone: "+91 98765 43210",
    whatsappNumber: "+91 98765 43210",
    address: "123 Beauty Street, Fashion District, Mumbai 400001",
    businessHours: {
      weekdays: "Monday - Friday: 9:00 AM - 7:00 PM",
      saturday: "Saturday: 10:00 AM - 6:00 PM",
      sunday: "Sunday: 11:00 AM - 5:00 PM",
    },
    socialMedia: {
      instagram: "https://instagram.com/thenailshow",
    },
    footerText: "© 2024 The Nail Show. All rights reserved. Crafted with love for beautiful nails.",
  })

  const { data: featuredDesigns } = useRealtimeData(() => db.getFeaturedDesigns(), [])

  const { data: recentDesigns } = useRealtimeData(() => db.getRecentDesigns(6), [])

  const { data: stats } = useRealtimeData(() => db.getStats(), {
    total: 0,
    featured: 0,
    categories: { Bridal: 0, Party: 0, Everyday: 0 },
    recent: 0,
    services: 0,
    activeServices: 0,
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-rose-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <MainNav />
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-600/10 to-pink-600/10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-rose-200 mb-6">
            <Crown className="w-4 h-4 text-rose-600" />
            <span className="text-sm font-medium text-rose-700">Premium Nail Art Experience</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-rose-900 mb-6 leading-tight">
            {siteSettings.siteName}
            <span className="block text-2xl md:text-3xl text-rose-600 font-normal mt-2">{siteSettings.tagline}</span>
          </h1>

          <p className="text-lg md:text-xl text-rose-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            {siteSettings.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/gallery">
              <Button
                size="lg"
                className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Explore Designs
              </Button>
            </Link>
            <Link href="/booking">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-rose-300 text-rose-700 hover:bg-rose-50 px-8 py-3 rounded-full transition-all duration-300 bg-transparent"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Appointment
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-rose-900">{stats.total}+</div>
              <div className="text-sm text-rose-600">Unique Designs</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-rose-900">{stats.featured}</div>
              <div className="text-sm text-rose-600">Featured Designs</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-rose-900">{stats.services}</div>
              <div className="text-sm text-rose-600">Premium Services</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-rose-900">1000+</div>
              <div className="text-sm text-rose-600">Happy Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Designs */}
      {featuredDesigns.length > 0 && (
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                <Crown className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-medium text-amber-700">Featured Collection</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-rose-900 mb-4">Our Signature Designs</h2>
              <p className="text-lg text-rose-600 max-w-2xl mx-auto">
                Handpicked masterpieces that showcase the artistry and elegance of premium nail design
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredDesigns.slice(0, 6).map((design) => (
                <Card
                  key={design.id}
                  className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/90 backdrop-blur-sm"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={design.imageUrl || "/placeholder.svg"}
                      alt={design.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = `/placeholder.svg?height=400&width=400&text=${encodeURIComponent(design.title)}`
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-amber-500 text-white border-0">
                        <Crown className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge
                        className={`border-0 text-white ${
                          design.difficulty === "Beginner"
                            ? "bg-green-500"
                            : design.difficulty === "Intermediate"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                      >
                        {design.difficulty}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="border-rose-300 text-rose-600">
                        {design.category}
                      </Badge>
                      {design.price && <span className="font-bold text-rose-900">{design.price}</span>}
                    </div>
                    <h3 className="font-bold text-rose-900 mb-2 text-lg group-hover:text-rose-700 transition-colors">
                      {design.title}
                    </h3>
                    <p className="text-rose-600 text-sm mb-4 line-clamp-2">{design.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-rose-500 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {design.timeRequired}
                      </div>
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

            <div className="text-center mt-12">
              <Link href="/gallery">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-rose-300 text-rose-700 hover:bg-rose-50 px-8 py-3 rounded-full bg-transparent"
                >
                  View All Designs
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Recent Designs */}
      {recentDesigns.length > 0 && (
        <section className="py-20 px-4 bg-white/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full mb-4">
                <Zap className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-700">Fresh & New</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-rose-900 mb-4">Latest Creations</h2>
              <p className="text-lg text-rose-600 max-w-2xl mx-auto">
                Discover our newest nail art designs, fresh from our creative studio
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentDesigns.map((design) => (
                <Card
                  key={design.id}
                  className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/90 backdrop-blur-sm"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={design.imageUrl || "/placeholder.svg"}
                      alt={design.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = `/placeholder.svg?height=400&width=400&text=${encodeURIComponent(design.title)}`
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-green-500 text-white border-0">
                        <Zap className="w-3 h-3 mr-1" />
                        New
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge
                        className={`border-0 text-white ${
                          design.difficulty === "Beginner"
                            ? "bg-green-500"
                            : design.difficulty === "Intermediate"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                      >
                        {design.difficulty}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="border-rose-300 text-rose-600">
                        {design.category}
                      </Badge>
                      {design.price && <span className="font-bold text-rose-900">{design.price}</span>}
                    </div>
                    <h3 className="font-bold text-rose-900 mb-2 text-lg group-hover:text-rose-700 transition-colors">
                      {design.title}
                    </h3>
                    <p className="text-rose-600 text-sm mb-4 line-clamp-2">{design.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-rose-500 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {design.timeRequired}
                      </div>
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
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-rose-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10" />
          </div>
          <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">Ready to Transform Your Nails?</h2>
          <p className="text-xl mb-8 opacity-90">
            Book your appointment today and experience the artistry of premium nail design
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button
                size="lg"
                className="bg-white text-rose-600 hover:bg-rose-50 px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-full bg-transparent"
              >
                <Phone className="w-5 h-5 mr-2" />
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-rose-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src={siteSettings.logo || "/placeholder.svg"}
                  alt={siteSettings.siteName}
                  width={40}
                  height={40}
                  className="rounded-lg"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = "/placeholder.svg?height=40&width=40&text=Logo"
                  }}
                />
                <div>
                  <h3 className="text-xl font-playfair font-bold">{siteSettings.siteName}</h3>
                  <p className="text-rose-300">{siteSettings.tagline}</p>
                </div>
              </div>
              <p className="text-rose-200 mb-4 max-w-md">{siteSettings.description}</p>
              <div className="flex space-x-4">
                <a
                  href={siteSettings.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-rose-800 rounded-full flex items-center justify-center hover:bg-rose-700 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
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
              <h4 className="font-bold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-rose-300" />
                  <span className="text-rose-200">{siteSettings.contactPhone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-rose-300" />
                  <span className="text-rose-200">{siteSettings.contactEmail}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-rose-300 mt-1" />
                  <span className="text-rose-200">{siteSettings.address}</span>
                </div>
              </div>
              <div className="mt-4">
                <h5 className="font-semibold mb-2">Business Hours</h5>
                <div className="text-sm text-rose-200 space-y-1">
                  <div>{siteSettings.businessHours.weekdays}</div>
                  <div>{siteSettings.businessHours.saturday}</div>
                  <div>{siteSettings.businessHours.sunday}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-rose-800 mt-8 pt-8 text-center">
            <p className="text-rose-200">{siteSettings.footerText}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
