"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Quote, Share2, Heart, Download, Calendar } from "lucide-react"

const dailyQuote = {
  text: "किताबें हमारे सबसे अच्छे दोस्त हैं, जो कभी हमारा साथ नहीं छोड़ते।",
  translation: "Books are our best friends who never leave our side.",
  author: "स्वर्णा तिवारी",
  book: "Kitabi Khargosh Reflections",
  date: "December 15, 2024",
  image: "/placeholder.svg?height=400&width=600",
}

const quoteArchive = [
  {
    id: 1,
    text: "The very best thing about books is that they never run out of stories to tell.",
    author: "Neil Gaiman",
    book: "The Ocean at the End of the Lane",
    category: "Inspiration",
    language: "English",
    image: "/placeholder.svg?height=300&width=500",
    likes: 245,
  },
  {
    id: 2,
    text: "पुस्तकें वे खिड़कियां हैं जो हमें दुनिया दिखाती हैं।",
    translation: "Books are windows that show us the world.",
    author: "मुंशी प्रेमचंद",
    book: "गोदान",
    category: "Wisdom",
    language: "Hindi",
    image: "/placeholder.svg?height=300&width=500",
    likes: 189,
  },
  {
    id: 3,
    text: "A reader lives a thousand lives before he dies. The man who never reads lives only one.",
    author: "George R.R. Martin",
    book: "A Dance with Dragons",
    category: "Life",
    language: "English",
    image: "/placeholder.svg?height=300&width=500",
    likes: 312,
  },
  {
    id: 4,
    text: "जब तक आप किताबें पढ़ते रहेंगे, तब तक आप जीवित रहेंगे।",
    translation: "As long as you keep reading books, you will remain alive.",
    author: "हरिवंश राय बच्चन",
    book: "मधुशाला",
    category: "Philosophy",
    language: "Hindi",
    image: "/placeholder.svg?height=300&width=500",
    likes: 156,
  },
  {
    id: 5,
    text: "There is no friend as loyal as a book.",
    author: "Ernest Hemingway",
    book: "A Farewell to Arms",
    category: "Friendship",
    language: "English",
    image: "/placeholder.svg?height=300&width=500",
    likes: 280,
  },
  {
    id: 6,
    text: "ज्ञान से बढ़कर कोई मित्र नहीं।",
    translation: "There is no friend greater than knowledge.",
    author: "चाणक्य",
    book: "अर्थशास्त्र",
    category: "Wisdom",
    language: "Hindi",
    image: "/placeholder.svg?height=300&width=500",
    likes: 195,
  },
]

export default function QuotesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [likedQuotes, setLikedQuotes] = useState<number[]>([])

  const categories = ["all", "inspiration", "wisdom", "life", "philosophy", "friendship"]

  const filteredQuotes =
    selectedCategory === "all"
      ? quoteArchive
      : quoteArchive.filter((quote) => quote.category.toLowerCase() === selectedCategory)

  const handleLike = (quoteId: number) => {
    setLikedQuotes((prev) => (prev.includes(quoteId) ? prev.filter((id) => id !== quoteId) : [...prev, quoteId]))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-4">Daily Inspiration & Quotes</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Start your day with beautiful words from beloved books. Share-ready visuals and an archive of literary
            wisdom in both Hindi and English.
          </p>
        </div>

        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-white rounded-xl shadow-lg border border-amber-200 p-2">
            <TabsTrigger
              value="daily"
              className="flex items-center gap-2 data-[state=active]:bg-amber-100 data-[state=active]:text-amber-700 data-[state=active]:shadow-sm transition-all"
            >
              <Calendar className="w-4 h-4" />
              Today's Quote
            </TabsTrigger>
            <TabsTrigger
              value="archive"
              className="flex items-center gap-2 data-[state=active]:bg-amber-100 data-[state=active]:text-amber-700 data-[state=active]:shadow-sm transition-all"
            >
              <Quote className="w-4 h-4" />
              Quote Archive
            </TabsTrigger>
          </TabsList>

          {/* Daily Quote */}
          <TabsContent value="daily">
            <Card className="bg-white border-amber-200 overflow-hidden shadow-xl rounded-xl">
              <div className="relative">
                <Image
                  src={dailyQuote.image || "/placeholder.svg"}
                  alt="Daily Quote Background"
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent flex items-center justify-center p-8">
                  <div className="text-center text-white max-w-2xl">
                    <Quote className="w-12 h-12 mx-auto mb-4 text-amber-300 drop-shadow-lg" />
                    <blockquote className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight text-shadow-lg">
                      "{dailyQuote.text}"
                    </blockquote>
                    {dailyQuote.translation && (
                      <p className="text-lg md:text-xl italic mb-4 text-amber-100 text-shadow-md">
                        "{dailyQuote.translation}"
                      </p>
                    )}
                    <div className="text-amber-200 font-semibold text-lg">
                      <p className="font-bold">— {dailyQuote.author}</p>
                      <p className="text-sm">{dailyQuote.book}</p>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-amber-100 text-amber-800 text-sm font-medium px-3 py-1">
                      {dailyQuote.date}
                    </Badge>
                    <Badge variant="outline" className="border-gray-300 text-gray-600 text-sm font-medium px-3 py-1">
                      Daily Inspiration
                    </Badge>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-amber-600 border-amber-600 hover:bg-amber-50 bg-transparent"
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-amber-600 border-amber-600 hover:bg-amber-50 bg-transparent"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-amber-600 border-amber-600 hover:bg-amber-50 bg-transparent"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quote Archive */}
          <TabsContent value="archive">
            <div className="space-y-6">
              {/* Category Filter */}
              <div className="flex flex-wrap justify-center gap-2 bg-white rounded-xl shadow-md p-4 border border-amber-200">
                {categories.map((category) => (
                  <Badge
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    className={`cursor-pointer px-4 py-2 capitalize text-base font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? "bg-amber-600 text-white hover:bg-amber-700 shadow-sm"
                        : "border-amber-600 text-amber-600 hover:bg-amber-50"
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category === "all" ? "All Quotes" : category}
                  </Badge>
                ))}
              </div>

              {/* Quotes Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {filteredQuotes.map((quote) => (
                  <Card
                    key={quote.id}
                    className="bg-white border-amber-200 shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 rounded-xl"
                  >
                    <div className="relative">
                      <Image
                        src={quote.image || "/placeholder.svg"}
                        alt="Quote Background"
                        width={500}
                        height={300}
                        className="w-full h-48 object-cover rounded-t-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent rounded-t-xl flex items-center justify-center p-6">
                        <div className="text-center text-white">
                          <Quote className="w-8 h-8 mx-auto mb-3 text-amber-300 text-shadow-sm" />
                          <blockquote className="text-lg font-semibold mb-2 leading-relaxed text-shadow-sm">
                            "{quote.text}"
                          </blockquote>
                          {quote.translation && (
                            <p className="text-sm italic text-amber-100 text-shadow-sm">"{quote.translation}"</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <p className="font-semibold text-amber-800">— {quote.author}</p>
                          <p className="text-sm text-gray-700">{quote.book}</p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            <Badge variant="outline" className="text-xs border-purple-400 text-purple-700 font-medium">
                              {quote.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs border-green-400 text-green-700 font-medium">
                              {quote.language}
                            </Badge>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              className={`text-xs ${
                                likedQuotes.includes(quote.id)
                                  ? "text-rose-500 hover:text-rose-600"
                                  : "text-gray-500 hover:text-rose-500"
                              }`}
                              onClick={() => handleLike(quote.id)}
                            >
                              <Heart
                                className={`w-4 h-4 mr-1 ${likedQuotes.includes(quote.id) ? "fill-current" : ""}`}
                              />
                              {quote.likes + (likedQuotes.includes(quote.id) ? 1 : 0)}
                            </Button>

                            <Button size="sm" variant="ghost" className="text-xs text-gray-500 hover:text-amber-600">
                              <Share2 className="w-4 h-4 mr-1" />
                              Share
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Newsletter Signup */}
        <div className="mt-12 text-center bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl p-8 border border-amber-200 shadow-lg">
          <h3 className="text-2xl font-bold text-amber-900 mb-4">Never Miss Daily Inspiration</h3>
          <p className="text-gray-700 mb-6">
            Subscribe to receive beautiful daily quotes directly in your inbox, along with exclusive literary content
            and book recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <Button className="bg-amber-600 hover:bg-amber-700 text-white px-6 text-lg shadow-md hover:shadow-lg transition-all">
              Subscribe
            </Button>
          </div>
        </div>

        {/* Inspirational Quotes Section */}
        <div className="container mx-auto p-4 mt-8">
          <h1 className="text-2xl font-bold mb-4">Inspirational Quotes</h1>
          <p>Find inspiration from famous authors and literary figures.</p>
          {/* Add inspirational quotes here */}
        </div>
      </div>
    </div>
  )
}
