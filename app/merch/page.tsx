import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, ShoppingCart, Heart, Star } from "lucide-react"

const merchItems = [
  {
    id: 1,
    name: "Vintage Book Lover Bookmark Set",
    description: "Set of 5 elegant bookmarks with literary quotes in Hindi and English",
    price: "₹299",
    image: "/placeholder.svg?height=300&width=300",
    category: "Bookmarks",
    rating: 4.8,
    shopLink: "#",
    featured: true,
  },
  {
    id: 2,
    name: "Kitabi Khargosh Reading Journal",
    description: "Beautiful hardcover journal for tracking your reading journey",
    price: "₹599",
    image: "/placeholder.svg?height=300&width=300",
    category: "Journals",
    rating: 4.9,
    shopLink: "#",
    featured: true,
  },
  {
    id: 3,
    name: "Chai & Books Scented Candle",
    description: "Cozy vanilla and cardamom scented candle for perfect reading ambiance",
    price: "₹449",
    image: "/placeholder.svg?height=300&width=300",
    category: "Candles",
    rating: 4.7,
    shopLink: "#",
    featured: false,
  },
  {
    id: 4,
    name: "Literary Quote Tote Bag",
    description: "Eco-friendly canvas tote with beautiful bilingual literary quotes",
    price: "₹399",
    image: "/placeholder.svg?height=300&width=300",
    category: "Bags",
    rating: 4.6,
    shopLink: "#",
    featured: false,
  },
  {
    id: 5,
    name: "Book Nook Reading Light",
    description: "Adjustable LED reading light perfect for late-night reading sessions",
    price: "₹899",
    image: "/placeholder.svg?height=300&width=300",
    category: "Accessories",
    rating: 4.8,
    shopLink: "#",
    featured: true,
  },
  {
    id: 6,
    name: "Bookworm Enamel Pin Set",
    description: "Cute set of 3 enamel pins for book lovers and literary enthusiasts",
    price: "₹199",
    image: "/placeholder.svg?height=300&width=300",
    category: "Pins",
    rating: 4.5,
    shopLink: "#",
    featured: false,
  },
]

const categories = ["All", "Bookmarks", "Journals", "Candles", "Bags", "Accessories", "Pins"]

export default function MerchPage() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-4">Bookish Merch Collection</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Curated collection of bookmarks, journals, candles, and other bookish treasures to enhance your reading
            experience and celebrate your love for literature.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 bg-white rounded-xl shadow-md p-4 border border-amber-200">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={category === "All" ? "default" : "outline"}
              className={`cursor-pointer px-4 py-2 text-base font-medium transition-all duration-200 ${
                category === "All"
                  ? "bg-amber-600 text-white hover:bg-amber-700 shadow-sm"
                  : "border-amber-600 text-amber-600 hover:bg-amber-50"
              }`}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Featured Items */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-amber-900 mb-6 text-center">Featured Items</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {merchItems
              .filter((item) => item.featured)
              .map((item) => (
                <Card
                  key={item.id}
                  className="bg-white border-amber-200 shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 relative rounded-xl"
                >
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-rose-500 text-white text-sm px-3 py-1 rounded-full shadow-md">Featured</Badge>
                  </div>
                  <CardHeader className="pb-4">
                    <div className="relative">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={300}
                        height={300}
                        className="rounded-lg object-cover w-full h-48 shadow-sm"
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        className="absolute top-2 left-2 bg-white/90 hover:bg-white border-gray-300 text-gray-600 hover:text-rose-500"
                      >
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <Badge variant="outline" className="text-xs mb-2 border-purple-400 text-purple-700 font-medium">
                          {item.category}
                        </Badge>
                        <CardTitle className="text-amber-900 text-lg font-bold">{item.name}</CardTitle>
                        <CardDescription className="text-gray-700 text-sm">{item.description}</CardDescription>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">{renderStars(item.rating)}</div>
                        <span className="text-sm text-gray-500">({item.rating})</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-amber-800">{item.price}</span>
                        <Button
                          size="sm"
                          className="bg-amber-600 hover:bg-amber-700 text-white shadow-md hover:shadow-lg transition-all"
                          asChild
                        >
                          <a href={item.shopLink} target="_blank" rel="noopener noreferrer">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Shop Now
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>

        {/* All Items */}
        <div>
          <h2 className="text-2xl font-bold text-amber-900 mb-6 text-center">All Items</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {merchItems.map((item) => (
              <Card
                key={item.id}
                className="bg-white border-amber-200 shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 rounded-xl"
              >
                <CardHeader className="pb-4">
                  <div className="relative">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={300}
                      height={300}
                      className="rounded-lg object-cover w-full h-48 shadow-sm"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      className="absolute top-2 right-2 bg-white/90 hover:bg-white border-gray-300 text-gray-600 hover:text-rose-500"
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                    {item.featured && (
                      <Badge className="absolute top-2 left-2 bg-rose-500 text-white text-sm px-3 py-1 rounded-full shadow-md">
                        Featured
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <Badge variant="outline" className="text-xs mb-2 border-purple-400 text-purple-700 font-medium">
                        {item.category}
                      </Badge>
                      <CardTitle className="text-amber-900 text-lg font-bold">{item.name}</CardTitle>
                      <CardDescription className="text-gray-700 text-sm">{item.description}</CardDescription>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">{renderStars(item.rating)}</div>
                      <span className="text-sm text-gray-500">({item.rating})</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-amber-800">{item.price}</span>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-xs bg-transparent border-gray-300 text-gray-600 hover:bg-gray-50"
                        >
                          Details
                        </Button>
                        <Button
                          size="sm"
                          className="bg-amber-600 hover:bg-amber-700 text-white text-xs shadow-md hover:shadow-lg transition-all"
                          asChild
                        >
                          <a href={item.shopLink} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-3 h-3 mr-1" />
                            Shop
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl p-8 border border-amber-200 shadow-lg">
          <h3 className="text-2xl font-bold text-amber-900 mb-4">Can't Find What You're Looking For?</h3>
          <p className="text-gray-700 mb-6">
            Have a specific bookish item in mind? Send us your suggestions and we'll try to source it for you!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-3 shadow-md hover:shadow-lg transition-all">
              Request Custom Item
            </Button>
            <Button
              variant="outline"
              className="border-amber-600 text-amber-600 hover:bg-amber-50 bg-transparent text-lg px-8 py-3 shadow-md hover:shadow-lg transition-all"
            >
              Join Our Newsletter
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
