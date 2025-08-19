"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Coffee, Moon, Sun, BookOpen, ExternalLink, Filter, Sparkles } from "lucide-react"

const moodSuggestions = {
  heartbreak: [
    {
      title: "The Kite Runner",
      author: "Khaled Hosseini",
      reason: "A powerful story of redemption and healing that speaks to wounded hearts",
      similarTo: "If you found solace in 'A Thousand Splendid Suns', this will embrace your soul",
      image: "/placeholder.svg?height=200&width=150",
      amazonLink: "#",
      flipkartLink: "#",
      genre: "Literary Fiction",
    },
    {
      title: "दुःख का अधिकार",
      author: "यशपाल",
      reason: "गहरे दुःख और मानवीय संवेदनाओं की कहानी जो दिल को छूती है",
      similarTo: "अगर आपको 'गोदान' में सुकून मिला, तो यह भी आपके दर्द को समझेगी",
      image: "/placeholder.svg?height=200&width=150",
      amazonLink: "#",
      flipkartLink: "#",
      genre: "Short Story",
    },
  ],
  nostalgia: [
    {
      title: "The God of Small Things",
      author: "Arundhati Roy",
      reason: "Childhood memories and family bonds painted with exquisite emotional detail",
      similarTo: "If 'Shantaram' touched your wandering heart, this will anchor your memories",
      image: "/placeholder.svg?height=200&width=150",
      amazonLink: "#",
      flipkartLink: "#",
      genre: "Literary Fiction",
    },
    {
      title: "बचपन",
      author: "कृष्णा सोबती",
      reason: "बचपन की यादों का मार्मिक चित्रण जो आपको अपने अतीत में ले जाएगा",
      similarTo: "यदि 'तमस' ने आपको भावुक किया, तो यह आपकी आत्मा को छुएगा",
      image: "/placeholder.svg?height=200&width=150",
      amazonLink: "#",
      flipkartLink: "#",
      genre: "Memoir",
    },
  ],
  "chai-break": [
    {
      title: "The Rozabal Line",
      author: "Ashwin Sanghi",
      reason: "Perfect thriller companion for your cozy reading moments",
      similarTo: "Dan Brown enthusiasts will devour this with their evening tea",
      image: "/placeholder.svg?height=200&width=150",
      amazonLink: "#",
      flipkartLink: "#",
      genre: "Thriller",
    },
    {
      title: "हास्य कविताएं",
      author: "हरिवंश राय बच्चन",
      reason: "चाय के साथ हल्की-फुल्की कविताएं जो मन को प्रसन्न करती हैं",
      similarTo: "सुमित्रानंदन पंत के प्रेमियों के लिए एक मधुर अनुभव",
      image: "/placeholder.svg?height=200&width=150",
      amazonLink: "#",
      flipkartLink: "#",
      genre: "Poetry",
    },
  ],
  "late-night": [
    {
      title: "The Mahabharata: A Modern Rendering",
      author: "Ramesh Menon",
      reason: "Epic tales that will keep you mesmerized through the night",
      similarTo: "If 'Sita' captivated your imagination, this will consume your dreams",
      image: "/placeholder.svg?height=200&width=150",
      amazonLink: "#",
      flipkartLink: "#",
      genre: "Mythology",
    },
    {
      title: "रात के राही",
      author: "गुलशन नंदा",
      reason: "रात की तन्हाई में पढ़ने वाली रहस्यमय कहानियां",
      similarTo: "धर्मवीर भारती के पाठकों के लिए एक रोमांचक यात्रा",
      image: "/placeholder.svg?height=200&width=150",
      amazonLink: "#",
      flipkartLink: "#",
      genre: "Mystery",
    },
  ],
}

const moodIcons = {
  heartbreak: Heart,
  nostalgia: Sun,
  "chai-break": Coffee,
  "late-night": Moon,
}

const moodThemes = {
  heartbreak: {
    gradient: "from-rose-500 to-pink-600",
    bg: "bg-rose-50",
    text: "text-rose-700",
    accent: "border-rose-300",
  },
  nostalgia: {
    gradient: "from-amber-500 to-yellow-600",
    bg: "bg-amber-50",
    text: "text-amber-700",
    accent: "border-amber-300",
  },
  "chai-break": {
    gradient: "from-orange-500 to-amber-600",
    bg: "bg-orange-50",
    text: "text-orange-700",
    accent: "border-orange-300",
  },
  "late-night": {
    gradient: "from-indigo-500 to-purple-600",
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    accent: "border-indigo-300",
  },
}

export default function SuggestionsPage() {
  const [selectedMood, setSelectedMood] = useState("heartbreak")
  const [genreFilter, setGenreFilter] = useState("all")

  const allGenres = Array.from(
    new Set(Object.values(moodSuggestions).flatMap((books) => books.map((book) => book.genre))),
  )

  const filteredBooksByGenre = (books: (typeof moodSuggestions)[keyof typeof moodSuggestions]) => {
    if (genreFilter === "all") {
      return books
    }
    return books.filter((book) => book.genre === genreFilter)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dusk-50 via-cream-50 to-coral-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-dusk-100 text-dusk-700 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Mood-Based Recommendations
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-midnight-800 mb-4">Books That Match Your Soul</h1>
          <p className="text-xl text-midnight-600 max-w-3xl mx-auto leading-relaxed">
            Let your emotions guide your reading journey. Our curated suggestions understand your mood and connect you
            with stories that resonate with your heart.
          </p>
        </div>

        {/* Mood Selector */}
        <Tabs value={selectedMood} onValueChange={setSelectedMood} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border-0 p-2">
            <TabsTrigger
              value="heartbreak"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-rose-500 data-[state=active]:to-pink-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-xl"
            >
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Heartbreak</span>
              <span className="sm:hidden">💔</span>
            </TabsTrigger>
            <TabsTrigger
              value="nostalgia"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-yellow-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-xl"
            >
              <Sun className="w-4 h-4" />
              <span className="hidden sm:inline">Nostalgia</span>
              <span className="sm:hidden">☀️</span>
            </TabsTrigger>
            <TabsTrigger
              value="chai-break"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-amber-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-xl"
            >
              <Coffee className="w-4 h-4" />
              <span className="hidden sm:inline">Chai Break</span>
              <span className="sm:hidden">☕</span>
            </TabsTrigger>
            <TabsTrigger
              value="late-night"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 rounded-xl"
            >
              <Moon className="w-4 h-4" />
              <span className="hidden sm:inline">Late Night</span>
              <span className="sm:hidden">🌙</span>
            </TabsTrigger>
          </TabsList>

          {/* Genre Filter */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-dusk-500 to-coral-500 rounded-xl flex items-center justify-center">
                <Filter className="w-5 h-5 text-white" />
              </div>
              <Select value={genreFilter} onValueChange={setGenreFilter}>
                <SelectTrigger className="w-[200px] h-12 border-2 border-dusk-200 focus:border-dusk-400 focus:ring-dusk-400 rounded-xl bg-white/50">
                  <SelectValue placeholder="Filter by Genre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genres</SelectItem>
                  {allGenres.map((genre) => (
                    <SelectItem key={genre} value={genre}>
                      {genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Card>

          {Object.entries(moodSuggestions).map(([mood, books]) => {
            const IconComponent = moodIcons[mood as keyof typeof moodIcons]
            const theme = moodThemes[mood as keyof typeof moodThemes]
            const currentMoodBooks = filteredBooksByGenre(books)

            return (
              <TabsContent key={mood} value={mood}>
                <div className={`mb-8 p-8 rounded-3xl ${theme.bg} border-2 ${theme.accent}`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${theme.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                    >
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h2 className={`text-3xl font-bold ${theme.text} capitalize`}>{mood.replace("-", " ")} Reads</h2>
                  </div>
                  <p className="text-midnight-700 text-lg leading-relaxed">
                    {mood === "heartbreak" &&
                      "Books that understand your pain and offer healing through beautiful storytelling. Let these stories be your companions in difficult times."}
                    {mood === "nostalgia" &&
                      "Stories that transport you to cherished memories and simpler times. Rediscover the magic of moments that shaped who you are."}
                    {mood === "chai-break" &&
                      "Perfect companions for your tea time - light, engaging, and delightful. These books pair beautifully with your favorite brew."}
                    {mood === "late-night" &&
                      "Page-turners that will keep you awake, lost in their captivating narratives. Perfect for those midnight reading sessions."}
                  </p>
                </div>

                {currentMoodBooks.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-8">
                    {currentMoodBooks.map((book, index) => (
                      <Card
                        key={index}
                        className="group bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 rounded-3xl overflow-hidden"
                      >
                        <CardHeader>
                          <div className="flex gap-6">
                            <div className="relative">
                              <Image
                                src={book.image || "/placeholder.svg"}
                                alt={book.title}
                                width={120}
                                height={180}
                                className="rounded-xl shadow-lg transform group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-gold-400 to-gold-500 rounded-full flex items-center justify-center">
                                <Sparkles className="w-3 h-3 text-white" />
                              </div>
                            </div>
                            <div className="flex-1">
                              <CardTitle className="text-midnight-800 text-xl font-bold mb-3 group-hover:text-dusk-600 transition-colors">
                                {book.title}
                              </CardTitle>
                              <p className="text-midnight-600 text-sm mb-4">by {book.author}</p>
                              <div className="flex gap-2 mb-4">
                                <Badge
                                  className={`bg-gradient-to-r ${theme.gradient} text-white px-3 py-1 rounded-full text-xs font-medium shadow-sm`}
                                >
                                  Rabbit Recommended
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className="border-dusk-300 text-dusk-600 px-3 py-1 rounded-full text-xs font-medium"
                                >
                                  {book.genre}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-6">
                          <div className="space-y-4">
                            <div className="bg-gradient-to-r from-dusk-50 to-coral-50 p-4 rounded-2xl border border-dusk-200">
                              <h4 className="font-bold text-dusk-700 text-sm mb-2 flex items-center gap-2">
                                <Heart className="w-4 h-4" />
                                Why this book speaks to you
                              </h4>
                              <p className="text-midnight-700 text-sm leading-relaxed">{book.reason}</p>
                            </div>

                            <div className="bg-gradient-to-r from-gold-50 to-amber-50 p-4 rounded-2xl border border-gold-200">
                              <h4 className="font-bold text-gold-700 text-sm mb-2 flex items-center gap-2">
                                <BookOpen className="w-4 h-4" />
                                If you loved...
                              </h4>
                              <p className="text-midnight-700 text-sm italic leading-relaxed">{book.similarTo}</p>
                            </div>
                          </div>

                          <div className="flex gap-3 pt-4">
                            <Button
                              size="sm"
                              variant="outline"
                              className="flex-1 border-2 border-dusk-300 text-dusk-600 hover:bg-dusk-50 rounded-xl transition-all duration-300 bg-transparent"
                              asChild
                            >
                              <a href={book.amazonLink} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-3 h-3 mr-2" />
                                Amazon
                              </a>
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="flex-1 border-2 border-coral-300 text-coral-600 hover:bg-coral-50 rounded-xl transition-all duration-300 bg-transparent"
                              asChild
                            >
                              <a href={book.flipkartLink} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-3 h-3 mr-2" />
                                Flipkart
                              </a>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-dusk-100 to-coral-100 rounded-full flex items-center justify-center">
                      <BookOpen className="w-12 h-12 text-dusk-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-midnight-800 mb-2">No recommendations found</h3>
                    <p className="text-midnight-600 mb-6">
                      Try adjusting your genre filter to discover more mood-matching books.
                    </p>
                    <Button
                      onClick={() => setGenreFilter("all")}
                      className="bg-gradient-to-r from-dusk-500 to-coral-500 hover:from-dusk-600 hover:to-coral-600 text-white px-6 py-3 rounded-xl"
                    >
                      Show All Books
                    </Button>
                  </div>
                )}
              </TabsContent>
            )
          })}
        </Tabs>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-dusk-100 to-coral-100 border-0 shadow-xl rounded-3xl p-12">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-dusk-500 to-coral-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-midnight-800 mb-4">Can't find your perfect mood?</h3>
            <p className="text-xl text-midnight-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Tell us what you're feeling, and our literary rabbit will personally curate recommendations just for you.
              We've explored over 150 books and counting!
            </p>
            <Button className="bg-gradient-to-r from-dusk-500 to-dusk-600 hover:from-dusk-600 hover:to-dusk-700 text-white text-lg px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              Request Personal Recommendations
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
