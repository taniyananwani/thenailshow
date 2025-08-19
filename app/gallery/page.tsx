"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { db, type NailDesign } from "@/lib/database"
import { Search, Filter, Crown, Clock, Sparkles } from "lucide-react"

export default function GalleryPage() {
  const [designs, setDesigns] = useState<NailDesign[]>([])
  const [filteredDesigns, setFilteredDesigns] = useState<NailDesign[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")

  useEffect(() => {
    loadDesigns()

    // Listen for database changes
    const handleDataChange = () => {
      loadDesigns()
    }

    db.addListener(handleDataChange)

    return () => {
      db.removeListener(handleDataChange)
    }
  }, [])

  useEffect(() => {
    filterDesigns()
  }, [designs, searchQuery, selectedCategory, selectedDifficulty])

  const loadDesigns = async () => {
    try {
      const allDesigns = await db.getAllDesigns()
      setDesigns(allDesigns)
    } catch (error) {
      console.error("Error loading designs:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterDesigns = () => {
    let filtered = designs

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (design) =>
          design.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          design.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          design.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((design) => design.category === selectedCategory)
    }

    // Filter by difficulty
    if (selectedDifficulty !== "all") {
      filtered = filtered.filter((design) => design.difficulty === selectedDifficulty)
    }

    setFilteredDesigns(filtered)
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setSelectedDifficulty("all")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-cream-50">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-32 bg-white/50 rounded-3xl mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="h-80 bg-white/50 rounded-3xl"></div>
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
        <div className="text-center mb-12">
          <Badge className="bg-rose-100 text-rose-700 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Design Gallery
          </Badge>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-rose-900 mb-4">Our Nail Art Collection</h1>
          <p className="text-xl text-rose-600 max-w-2xl mx-auto">
            Explore our complete collection of stunning nail art designs, from elegant everyday looks to glamorous party
            styles
          </p>
        </div>

        {/* Filters */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-3xl mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-rose-400 w-4 h-4" />
                <Input
                  placeholder="Search designs, tags, or descriptions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-rose-200 focus:border-rose-400 rounded-xl"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40 border-rose-200 focus:border-rose-400 rounded-xl">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Bridal">Bridal</SelectItem>
                    <SelectItem value="Party">Party</SelectItem>
                    <SelectItem value="Everyday">Everyday</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="w-40 border-rose-200 focus:border-rose-400 rounded-xl">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="border-rose-300 text-rose-600 hover:bg-rose-50 rounded-xl bg-transparent"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              </div>
            </div>

            {/* Results count */}
            <div className="mt-4 text-sm text-rose-600">
              Showing {filteredDesigns.length} of {designs.length} designs
            </div>
          </CardContent>
        </Card>

        {/* Gallery Grid */}
        {filteredDesigns.length === 0 ? (
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-3xl">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-rose-400" />
              </div>
              <h3 className="text-xl font-bold text-rose-900 mb-2">No designs found</h3>
              <p className="text-rose-600 mb-4">Try adjusting your search criteria or browse all our designs</p>
              <Button
                onClick={clearFilters}
                className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-full"
              >
                View All Designs
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDesigns.map((design) => (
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
                    {design.isFeatured ? (
                      <Badge className="bg-amber-500 text-white">
                        <Crown className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    ) : (
                      <Badge className="bg-rose-500 text-white">{design.category}</Badge>
                    )}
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
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-rose-500">
                      <Clock className="w-4 h-4 mr-1" />
                      {design.timeRequired}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {design.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs border-rose-200 text-rose-500">
                          {tag}
                        </Badge>
                      ))}
                      {design.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs border-rose-200 text-rose-500">
                          +{design.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-full">
                    Book This Design
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
