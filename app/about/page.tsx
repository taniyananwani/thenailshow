"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, Crown, Users, Sparkles } from "lucide-react"
import Link from "next/link"
import { db, type AboutContent } from "@/lib/database"

export default function AboutPage() {
  const [aboutContent, setAboutContent] = useState<AboutContent | null>(null)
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
      const content = await db.getAboutContent()
      setAboutContent(content)
    } catch (error) {
      console.error("Error loading about content:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !aboutContent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-cream-50">
        <div className="animate-pulse">
          <div className="max-w-6xl mx-auto px-4 py-8">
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
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="bg-rose-100 text-rose-700 px-4 py-2 rounded-full mb-4">
            <Heart className="w-4 h-4 mr-2" />
            Our Story
          </Badge>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-rose-900 mb-4">{aboutContent.heroTitle}</h1>
          <p className="text-xl text-rose-600 max-w-3xl mx-auto leading-relaxed">{aboutContent.heroSubtitle}</p>
        </div>

        {/* Founder Story */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl rounded-3xl mb-12 overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 relative h-96 md:h-auto">
              <Image
                src={aboutContent.founderImage || "/placeholder.svg"}
                alt={`${aboutContent.founderName} - Founder`}
                width={500}
                height={500}
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-rose-900/20 to-transparent"></div>
            </div>
            <div className="md:w-1/2 p-8 md:p-12">
              <Badge className="bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 px-4 py-2 rounded-full mb-6">
                <Crown className="w-4 h-4 mr-2" />
                Founder's Journey
              </Badge>
              <h2 className="text-3xl font-playfair font-bold text-rose-900 mb-6">Meet {aboutContent.founderName}</h2>
              <div className="space-y-4 text-rose-700 leading-relaxed">
                <p>{aboutContent.founderStory}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Brand Values */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-rose-900 mb-4">Our Brand Values</h2>
            <p className="text-xl text-rose-600 max-w-2xl mx-auto">
              The principles that guide everything we do at The Nail Show
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aboutContent.values.map((value, index) => (
              <Card
                key={index}
                className="group bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 rounded-3xl"
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {value.icon === "Sparkles" && <Sparkles className="w-8 h-8 text-white" />}
                    {value.icon === "Heart" && <Heart className="w-8 h-8 text-white" />}
                    {value.icon === "Crown" && <Crown className="w-8 h-8 text-white" />}
                  </div>
                  <CardTitle className="text-rose-900 text-xl font-bold mb-2">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-rose-600 text-center leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <Card className="bg-gradient-to-r from-rose-900 to-pink-900 text-white rounded-3xl p-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">Our Journey in Numbers</h2>
            <p className="text-xl text-rose-200">Milestones that make us proud</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold mb-2">{aboutContent.stats.customers}</div>
              <div className="text-rose-200">Happy Customers</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold mb-2">{aboutContent.stats.designs}</div>
              <div className="text-rose-200">Unique Designs</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold mb-2">{aboutContent.stats.cities}</div>
              <div className="text-rose-200">Cities Served</div>
            </div>
          </div>
        </Card>

        {/* Mission Statement */}
        <Card className="bg-gradient-to-r from-rose-100 to-pink-100 border-0 shadow-xl rounded-3xl p-12 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6 text-rose-600" />
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-rose-900 mb-6">Our Mission</h2>
          <p className="text-xl text-rose-700 max-w-3xl mx-auto leading-relaxed mb-8">
            {aboutContent.missionStatement}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/gallery">Explore Our Collections</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-rose-400 text-rose-600 hover:bg-rose-50 px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
