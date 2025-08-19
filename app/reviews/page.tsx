"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Star, Search, Filter, ExternalLink, Edit, MessageSquare, TrendingUp, Clock, BookOpen } from "lucide-react"

// Enhanced reviews data
const reviews = [
  {
    id: 1,
    title: "The God of Small Things",
    author: "Arundhati Roy",
    rating: 5,
    genre: "Literary Fiction",
    language: "English",
    mood: "Contemplative",
    tags: ["Family", "India", "Tragedy"],
    excerpt:
      "A haunting tale of forbidden love and family secrets set in Kerala, exploring themes of caste, class, and the complexities of human relationships. Roy's prose is lyrical and deeply evocative, drawing the reader into a world both beautiful and heartbreaking.",
    image: "/placeholder.svg?height=300&width=200",
    amazonLink: "#",
    flipkartLink: "#",
    goodreadsLink: "#",
    trending: true,
    readTime: "8 min read",
    publishedDate: "2 days ago",
  },
  {
    id: 2,
    title: "गोदान",
    author: "मुंशी प्रेमचंद",
    rating: 4,
    genre: "Classic",
    language: "Hindi",
    mood: "Reflective",
    tags: ["Rural", "Social Issues", "Classic"],
    excerpt:
      "प्रेमचंद का यह उपन्यास भारतीय किसान जीवन की गहरी पड़ताल करता है, जिसमें होरी नामक किसान के संघर्ष और आदर्शों को दर्शाया गया है। यह ग्रामीण भारत की सामाजिक-आर्थिक वास्तविकताओं का एक मार्मिक चित्रण है।",
    image: "/placeholder.svg?height=300&width=200",
    amazonLink: "#",
    flipkartLink: "#",
    goodreadsLink: "#",
    trending: false,
    readTime: "6 min read",
    publishedDate: "1 week ago",
  },
  {
    id: 3,
    title: "Midnight's Children",
    author: "Salman Rushdie",
    rating: 4,
    genre: "Magical Realism",
    language: "English",
    mood: "Epic",
    tags: ["History", "Partition", "Magic"],
    excerpt:
      "A sweeping narrative that mirrors India's tumultuous birth, following the life of Saleem Sinai, born at the stroke of midnight on India's Independence Day. It's a vibrant, complex, and often humorous exploration of identity and nationhood.",
    image: "/placeholder.svg?height=300&width=200",
    amazonLink: "#",
    flipkartLink: "#",
    goodreadsLink: "#",
    trending: true,
    readTime: "12 min read",
    publishedDate: "3 days ago",
  },
  {
    id: 4,
    title: "The Palace of Illusions",
    author: "Chitra Banerjee Divakaruni",
    rating: 5,
    genre: "Mythological Fiction",
    language: "English",
    mood: "Enlightening",
    tags: ["Mythology", "Feminism", "India"],
    excerpt:
      "A captivating retelling of the Mahabharata from the perspective of Draupadi, offering fresh insights into the epic's characters and events. It's a powerful narrative about destiny, choice, and the strength of women.",
    image: "/placeholder.svg?height=300&width=200",
    amazonLink: "#",
    flipkartLink: "#",
    goodreadsLink: "#",
    trending: false,
    readTime: "10 min read",
    publishedDate: "5 days ago",
  },
]

export default function ReviewsPage() {
  const [filteredReviews, setFilteredReviews] = useState(reviews)
  const [searchTerm, setSearchTerm] = useState("")
  const [genreFilter, setGenreFilter] = useState("all")
  const [languageFilter, setLanguageFilter] = useState("all")
  const [moodFilter, setMoodFilter] = useState("all")

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    filterReviews(term, genreFilter, languageFilter, moodFilter)
  }

  const filterReviews = (search: string, genre: string, language: string, mood: string) => {
    let filtered = reviews

    if (search) {
      filtered = filtered.filter(
        (review) =>
          review.title.toLowerCase().includes(search.toLowerCase()) ||
          review.author.toLowerCase().includes(search.toLowerCase()) ||
          review.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase())),
      )
    }

    if (genre !== "all") {
      filtered = filtered.filter((review) => review.genre === genre)
    }

    if (language !== "all") {
      filtered = filtered.filter((review) => review.language === language)
    }

    if (mood !== "all") {
      filtered = filtered.filter((review) => review.mood === mood)
    }

    setFilteredReviews(filtered)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-gold-400 text-gold-400" : "text-midnight-300"}`} />
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dusk-50 via-cream-50 to-coral-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-dusk-100 text-dusk-700 px-4 py-2 rounded-full mb-4">
            <BookOpen className="w-4 h-4 mr-2" />
            Literary Reviews
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-midnight-800 mb-4">Discover Your Next Great Read</h1>
          <p className="text-xl text-midnight-600 max-w-3xl mx-auto leading-relaxed">
            Explore our curated collection of bilingual book reviews. Filter by genre, language, mood, and more to find
            the perfect book that speaks to your soul.
          </p>
        </div>

        {/* Filters */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-3xl p-8 mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-dusk-500 to-coral-500 rounded-xl flex items-center justify-center">
              <Filter className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-midnight-800">Find Your Perfect Book</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="relative">
              <Search className="absolute left-4 top-4 w-5 h-5 text-midnight-400" />
              <Input
                placeholder="Search books, authors, tags..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-12 h-12 border-2 border-dusk-200 focus:border-dusk-400 focus:ring-dusk-400 rounded-xl bg-white/50"
              />
            </div>

            <Select
              value={genreFilter}
              onValueChange={(value) => {
                setGenreFilter(value)
                filterReviews(searchTerm, value, languageFilter, moodFilter)
              }}
            >
              <SelectTrigger className="h-12 border-2 border-dusk-200 focus:border-dusk-400 focus:ring-dusk-400 rounded-xl bg-white/50">
                <SelectValue placeholder="Genre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genres</SelectItem>
                <SelectItem value="Literary Fiction">Literary Fiction</SelectItem>
                <SelectItem value="Classic">Classic</SelectItem>
                <SelectItem value="Magical Realism">Magical Realism</SelectItem>
                <SelectItem value="Mythological Fiction">Mythological Fiction</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={languageFilter}
              onValueChange={(value) => {
                setLanguageFilter(value)
                filterReviews(searchTerm, genreFilter, value, moodFilter)
              }}
            >
              <SelectTrigger className="h-12 border-2 border-dusk-200 focus:border-dusk-400 focus:ring-dusk-400 rounded-xl bg-white/50">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Languages</SelectItem>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Hindi">Hindi</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={moodFilter}
              onValueChange={(value) => {
                setMoodFilter(value)
                filterReviews(searchTerm, genreFilter, languageFilter, value)
              }}
            >
              <SelectTrigger className="h-12 border-2 border-dusk-200 focus:border-dusk-400 focus:ring-dusk-400 rounded-xl bg-white/50">
                <SelectValue placeholder="Mood" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Moods</SelectItem>
                <SelectItem value="Contemplative">Contemplative</SelectItem>
                <SelectItem value="Reflective">Reflective</SelectItem>
                <SelectItem value="Epic">Epic</SelectItem>
                <SelectItem value="Enlightening">Enlightening</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredReviews.map((review) => (
            <Card
              key={review.id}
              className="group bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 rounded-3xl overflow-hidden"
            >
              <div className="relative">
                {review.trending && (
                  <Badge className="absolute top-4 right-4 z-10 bg-gradient-to-r from-coral-400 to-gold-400 text-white px-3 py-1 rounded-full shadow-lg">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Trending
                  </Badge>
                )}
                <div className="relative h-48 bg-gradient-to-br from-dusk-100 to-coral-100 flex items-center justify-center">
                  <Image
                    src={review.image || "/placeholder.svg"}
                    alt={review.title}
                    width={120}
                    height={180}
                    className="rounded-lg shadow-lg transform group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge className="bg-dusk-100 text-dusk-700 px-3 py-1 rounded-full text-xs font-medium">
                    {review.genre}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-coral-300 text-coral-600 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {review.language}
                  </Badge>
                </div>

                <CardTitle className="text-midnight-800 text-xl font-bold mb-2 line-clamp-2 group-hover:text-dusk-600 transition-colors">
                  {review.title}
                </CardTitle>
                <p className="text-midnight-600 text-sm mb-3">by {review.author}</p>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">{renderStars(review.rating)}</div>
                    <span className="text-sm text-midnight-500">({review.rating}/5)</span>
                  </div>
                  <Badge className="bg-gold-100 text-gold-700 px-2 py-1 rounded-full text-xs">{review.mood}</Badge>
                </div>

                <div className="flex items-center gap-4 text-xs text-midnight-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {review.readTime}
                  </div>
                  <span>{review.publishedDate}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <CardDescription className="text-midnight-600 line-clamp-3 leading-relaxed">
                  {review.excerpt}
                </CardDescription>

                <div className="flex flex-wrap gap-2">
                  {review.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-midnight-100 text-midnight-600 text-xs px-2 py-1 rounded-full"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs border-dusk-300 text-dusk-600 hover:bg-dusk-50 rounded-xl flex-1 bg-transparent"
                    asChild
                  >
                    <a href={review.amazonLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Amazon
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs border-coral-300 text-coral-600 hover:bg-coral-50 rounded-xl flex-1 bg-transparent"
                    asChild
                  >
                    <a href={review.flipkartLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Flipkart
                    </a>
                  </Button>
                </div>

                <div className="flex justify-between pt-2 border-t border-midnight-100">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-xs text-midnight-500 hover:text-dusk-600 rounded-xl"
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    Suggest Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-xs text-midnight-500 hover:text-dusk-600 rounded-xl"
                  >
                    <MessageSquare className="w-3 h-3 mr-1" />
                    Comment
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-dusk-100 to-coral-100 rounded-full flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-dusk-400" />
            </div>
            <h3 className="text-2xl font-bold text-midnight-800 mb-2">No reviews found</h3>
            <p className="text-midnight-600 mb-6">Try adjusting your filters or search terms to discover more books.</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setGenreFilter("all")
                setLanguageFilter("all")
                setMoodFilter("all")
                setFilteredReviews(reviews)
              }}
              className="bg-gradient-to-r from-dusk-500 to-coral-500 hover:from-dusk-600 hover:to-coral-600 text-white px-6 py-3 rounded-xl"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
