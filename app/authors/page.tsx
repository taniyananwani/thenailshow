"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Quote, Search, Filter, ExternalLink, BookOpen } from "lucide-react"

const authors = [
  {
    id: 1,
    name: "Arundhati Roy",
    bio: "Indian author and activist, winner of the Booker Prize for 'The God of Small Things'. Her work often addresses social justice and environmental issues.",
    region: "India",
    genre: "Literary Fiction",
    language: "English",
    signatureQuote:
      "The only dream worth having is to dream that you will live while you're alive and die only when you're dead.",
    trivia: "She was trained as an architect before becoming a writer and is also a prominent political activist.",
    famousWorks: ["The God of Small Things", "The Ministry of Utmost Happiness", "My Seditious Heart"],
    image: "/placeholder.svg?height=300&width=300",
    goodreadsLink: "#",
  },
  {
    id: 2,
    name: "मुंशी प्रेमचंद",
    bio: "भारतीय साहित्य के महान कथाकार, जिन्होंने हिंदी और उर्दू दोनों भाषाओं में लिखा। उन्हें 'उपन्यास सम्राट' के नाम से जाना जाता है।",
    region: "भारत",
    genre: "Classic",
    language: "Hindi",
    signatureQuote: "साहित्य का उद्देश्य केवल मनोरंजन नहीं, जीवन की आलोचना भी है।",
    trivia: "उन्होंने 300 से अधिक कहानियां और 14 उपन्यास लिखे, जिनमें ग्रामीण जीवन और सामाजिक यथार्थ का चित्रण प्रमुख है।",
    famousWorks: ["गोदान", "गबन", "निर्मला", "सेवासदन", "कफन"],
    image: "/placeholder.svg?height=300&width=300",
    goodreadsLink: "#",
  },
  {
    id: 3,
    name: "Salman Rushdie",
    bio: "British-Indian novelist known for his magical realism and postcolonial themes. His works often blend historical fiction with myth and fantasy.",
    region: "India/UK",
    genre: "Magical Realism",
    language: "English",
    signatureQuote:
      "A book is a version of the world. If you do not like it, ignore it or offer your own version in return.",
    trivia:
      "He spent nearly a decade in hiding due to a fatwa issued against him after the publication of 'The Satanic Verses'.",
    famousWorks: ["Midnight's Children", "The Satanic Verses", "The Moor's Last Sigh", "Quichotte"],
    image: "/placeholder.svg?height=300&width=300",
    goodreadsLink: "#",
  },
  {
    id: 4,
    name: "हरिवंश राय बच्चन",
    bio: "प्रसिद्ध हिंदी कवि, 'मधुशाला' के रचयिता और अमिताभ बच्चन के पिता। वे हिंदी साहित्य के छायावादोत्तर काल के प्रमुख कवियों में से एक हैं।",
    region: "भारत",
    genre: "Poetry",
    language: "Hindi",
    signatureQuote: "जो बीत गई सो बात गई, जीवन में फिर नया सवेरा।",
    trivia: "उन्होंने कैम्ब्रिज विश्वविद्यालय से पीएचडी की थी और अंग्रेजी साहित्य के विद्वान भी थे।",
    famousWorks: ["मधुशाला", "मधुबाला", "मधुकलश", "निशा निमंत्रण", "क्या भूलूं क्या याद करूं"],
    image: "/placeholder.svg?height=300&width=300",
    goodreadsLink: "#",
  },
  {
    id: 5,
    name: "Chitra Banerjee Divakaruni",
    bio: "An Indian-American author, poet, and professor. Her work often explores the experiences of immigrants and women, blending realism with elements of myth.",
    region: "India/USA",
    genre: "Mythological Fiction",
    language: "English",
    signatureQuote: "The past is a palimpsest. A new story is always being written over the old.",
    trivia:
      "She is the author of 'The Palace of Illusions', a retelling of the Mahabharata from Draupadi's perspective.",
    famousWorks: ["The Palace of Illusions", "Mistress of Spices", "Before We Met", "The Last Queen"],
    image: "/placeholder.svg?height=300&width=300",
    goodreadsLink: "#",
  },
]

export default function AuthorsPage() {
  const [filteredAuthors, setFilteredAuthors] = useState(authors)
  const [searchTerm, setSearchTerm] = useState("")
  const [regionFilter, setRegionFilter] = useState("all")
  const [genreFilter, setGenreFilter] = useState("all")
  const [languageFilter, setLanguageFilter] = useState("all")

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    filterAuthors(term, regionFilter, genreFilter, languageFilter)
  }

  const filterAuthors = (search: string, region: string, genre: string, language: string) => {
    let filtered = authors

    if (search) {
      filtered = filtered.filter(
        (author) =>
          author.name.toLowerCase().includes(search.toLowerCase()) ||
          author.bio.toLowerCase().includes(search.toLowerCase()) ||
          author.famousWorks.some((work) => work.toLowerCase().includes(search.toLowerCase())),
      )
    }

    if (region !== "all") {
      filtered = filtered.filter((author) => author.region.includes(region))
    }

    if (genre !== "all") {
      filtered = filtered.filter((author) => author.genre === genre)
    }

    if (language !== "all") {
      filtered = filtered.filter((author) => author.language === language)
    }

    setFilteredAuthors(filtered)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-4">Author Spotlights</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Meet the brilliant minds behind your favorite books. Discover bios, signature quotes, and fascinating trivia
            about classic and contemporary writers from around the world.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg border border-amber-200 p-6 mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-semibold text-amber-800">Discover Authors</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search authors, works..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 border-amber-300 focus:border-amber-500 focus:ring-amber-500"
              />
            </div>

            <Select
              value={regionFilter}
              onValueChange={(value) => {
                setRegionFilter(value)
                filterAuthors(searchTerm, value, genreFilter, languageFilter)
              }}
            >
              <SelectTrigger className="border-amber-300 focus:border-amber-500 focus:ring-amber-500">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="India">India</SelectItem>
                <SelectItem value="UK">UK</SelectItem>
                <SelectItem value="USA">USA</SelectItem>
                <SelectItem value="भारत">भारत</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={genreFilter}
              onValueChange={(value) => {
                setGenreFilter(value)
                filterAuthors(searchTerm, regionFilter, value, languageFilter)
              }}
            >
              <SelectTrigger className="border-amber-300 focus:border-amber-500 focus:ring-amber-500">
                <SelectValue placeholder="Genre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genres</SelectItem>
                <SelectItem value="Literary Fiction">Literary Fiction</SelectItem>
                <SelectItem value="Classic">Classic</SelectItem>
                <SelectItem value="Magical Realism">Magical Realism</SelectItem>
                <SelectItem value="Poetry">Poetry</SelectItem>
                <SelectItem value="Mythological Fiction">Mythological Fiction</SelectItem>
                <SelectItem value="Satire">Satire</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={languageFilter}
              onValueChange={(value) => {
                setLanguageFilter(value)
                filterAuthors(searchTerm, regionFilter, genreFilter, value)
              }}
            >
              <SelectTrigger className="border-amber-300 focus:border-amber-500 focus:ring-amber-500">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Languages</SelectItem>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Hindi">Hindi</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Authors Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredAuthors.map((author) => (
            <Card
              key={author.id}
              className="bg-white border-amber-200 shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 rounded-xl"
            >
              <CardHeader>
                <div className="flex gap-6">
                  <Image
                    src={author.image || "/placeholder.svg"}
                    alt={author.name}
                    width={120}
                    height={120}
                    className="rounded-lg object-cover shadow-sm border-2 border-amber-100"
                  />
                  <div className="flex-1">
                    <CardTitle className="text-amber-900 text-xl font-bold mb-2">{author.name}</CardTitle>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge className="bg-purple-100 text-purple-800 text-xs font-medium">{author.genre}</Badge>
                      <Badge variant="outline" className="border-green-400 text-green-700 text-xs font-medium">
                        {author.language}
                      </Badge>
                      <Badge variant="outline" className="border-blue-400 text-blue-700 text-xs font-medium">
                        {author.region}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-700 text-sm line-clamp-3 leading-relaxed">
                      {author.bio}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Signature Quote */}
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                  <div className="flex items-start gap-3">
                    <Quote className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-amber-800 text-sm mb-1">Signature Quote</h4>
                      <blockquote className="text-gray-700 text-sm italic">"{author.signatureQuote}"</blockquote>
                    </div>
                  </div>
                </div>

                {/* Famous Works */}
                <div>
                  <h4 className="font-semibold text-amber-800 text-sm mb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-600" />
                    Famous Works
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {author.famousWorks.map((work, index) => (
                      <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-600 text-xs">
                        {work}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Trivia */}
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <h4 className="font-semibold text-amber-800 text-sm mb-1">💡 Did you know?</h4>
                  <p className="text-gray-700 text-sm">{author.trivia}</p>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full border-amber-600 text-amber-600 hover:bg-amber-50 bg-transparent text-base"
                    asChild
                  >
                    <a href={author.goodreadsLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View on Goodreads
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAuthors.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md border border-amber-200">
            <p className="text-gray-500 text-lg">No authors found matching your criteria.</p>
            <p className="text-gray-400">Try adjusting your filters or search terms.</p>
          </div>
        )}

        {/* Suggest Author */}
        <div className="mt-12 text-center bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl p-8 border border-amber-200 shadow-lg">
          <h3 className="text-2xl font-bold text-amber-900 mb-4">Missing Your Favorite Author?</h3>
          <p className="text-gray-700 mb-6">
            Help us expand our author database! Suggest authors you'd like to see featured in our spotlight section.
          </p>
          <Button className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-3 shadow-md hover:shadow-lg transition-all">
            Suggest an Author
          </Button>
        </div>
      </div>
    </div>
  )
}
