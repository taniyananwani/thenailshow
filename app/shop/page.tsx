"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Star, Search, Filter, Heart, ShoppingBag, Crown } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Rose Gold Elegance",
    price: "₹1,299",
    originalPrice: "₹1,599",
    image: "/placeholder.svg?height=300&width=300&text=Rose+Gold+Nails",
    category: "Bridal",
    length: "Medium",
    color: "Rose Gold",
    finish: "Glossy",
    rating: 4.9,
    reviews: 127,
    isNew: true,
    isBestseller: false,
  },
  {
    id: 2,
    name: "Midnight Glamour",
    price: "₹999",
    originalPrice: "₹1,299",
    image: "/placeholder.svg?height=300&width=300&text=Black+Gold+Nails",
    category: "Party",
    length: "Long",
    color: "Black",
    finish: "Matte",
    rating: 4.8,
    reviews: 89,
    isNew: false,
    isBestseller: true,
  },
  {
    id: 3,
    name: "Pastel Dreams",
    price: "₹899",
    originalPrice: "₹1,199",
    image: "/placeholder.svg?height=300&width=300&text=Pastel+Nails",
    category: "Everyday",
    length: "Short",
    color: "Pink",
    finish: "Glossy",
    rating: 4.7,
    reviews: 156,
    isNew: false,
    isBestseller: false,
  },
  {
    id: 4,
    name: "Crystal Shine",
    price: "₹1,499",
    originalPrice: "₹1,799",
    image: "/placeholder.svg?height=300&width=300&text=Crystal+Nails",
    category: "Bridal",
    length: "Medium",
    color: "Clear",
    finish: "Glossy",
    rating: 4.9,
    reviews: 203,
    isNew: true,
    isBestseller: true,
  },
  {
    id: 5,
    name: "Sunset Ombre",
    price: "₹1,199",
    originalPrice: "₹1,499",
    image: "/placeholder.svg?height=300&width=300&text=Sunset+Nails",
    category: "Party",
    length: "Long",
    color: "Orange",
    finish: "Glossy",
    rating: 4.6,
    reviews: 98,
    isNew: false,
    isBestseller: false,
  },
  {
    id: 6,
    name: "French Classic",
    price: "₹799",
    originalPrice: "₹999",
    image: "/placeholder.svg?height=300&width=300&text=French+Nails",
    category: "Everyday",
    length: "Medium",
    color: "White",
    finish: "Glossy",
    rating: 4.5,
    reviews: 145,
    isNew: false,
    isBestseller: false,
  },
]

const accessories = [
  {
    id: 7,
    name: "Professional Nail Glue",
    price: "₹199",
    originalPrice: "₹299",
    image: "/placeholder.svg?height=200&width=200&text=Nail+Glue",
    category: "Accessories",
    rating: 4.8,
    reviews: 234,
  },
  {
    id: 8,
    name: "Rhinestone Set",
    price: "₹399",
    originalPrice: "₹599",
    image: "/placeholder.svg?height=200&width=200&text=Rhinestones",
    category: "Accessories",
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 9,
    name: "Nail Art Brushes",
    price: "₹599",
    originalPrice: "₹799",
    image: "/placeholder.svg?height=200&width=200&text=Brushes",
    category: "Accessories",
    rating: 4.9,
    reviews: 89,
  },
]

export default function ShopPage() {
  const [filteredProducts, setFilteredProducts] = useState([...products, ...accessories])
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [lengthFilter, setLengthFilter] = useState("all")
  const [colorFilter, setColorFilter] = useState("all")
  const [finishFilter, setFinishFilter] = useState("all")
  const [priceRange, setPriceRange] = useState("all")

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    filterProducts(term, categoryFilter, lengthFilter, colorFilter, finishFilter, priceRange)
  }

  const filterProducts = (
    search: string,
    category: string,
    length: string,
    color: string,
    finish: string,
    price: string,
  ) => {
    let filtered = [...products, ...accessories]

    if (search) {
      filtered = filtered.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category !== "all") {
      filtered = filtered.filter((product) => product.category === category)
    }

    if (length !== "all" && length) {
      filtered = filtered.filter((product) => "length" in product && product.length === length)
    }

    if (color !== "all" && color) {
      filtered = filtered.filter((product) => "color" in product && product.color === color)
    }

    if (finish !== "all" && finish) {
      filtered = filtered.filter((product) => "finish" in product && product.finish === finish)
    }

    if (price !== "all") {
      filtered = filtered.filter((product) => {
        const priceNum = Number.parseInt(product.price.slice(1))
        if (price === "under500" && priceNum >= 500) return false
        if (price === "500-1000" && (priceNum < 500 || priceNum > 1000)) return false
        if (price === "1000-1500" && (priceNum < 1000 || priceNum > 1500)) return false
        if (price === "above1500" && priceNum <= 1500) return false
        return true
      })
    }

    setFilteredProducts(filtered)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-cream-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-rose-100 text-rose-700 px-4 py-2 rounded-full mb-4">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Premium Collections
          </Badge>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-rose-900 mb-4">Shop Nail Art Sets</h1>
          <p className="text-xl text-rose-600 max-w-2xl mx-auto">
            Discover our handcrafted press-on nail collections and premium accessories
          </p>
        </div>

        {/* Filters */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-3xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Filter className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-rose-900">Find Your Perfect Set</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-rose-400" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl"
              />
            </div>

            <Select
              value={categoryFilter}
              onValueChange={(value) => {
                setCategoryFilter(value)
                filterProducts(searchTerm, value, lengthFilter, colorFilter, finishFilter, priceRange)
              }}
            >
              <SelectTrigger className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Bridal">Bridal</SelectItem>
                <SelectItem value="Party">Party</SelectItem>
                <SelectItem value="Everyday">Everyday</SelectItem>
                <SelectItem value="Accessories">Accessories</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={lengthFilter}
              onValueChange={(value) => {
                setLengthFilter(value)
                filterProducts(searchTerm, categoryFilter, value, colorFilter, finishFilter, priceRange)
              }}
            >
              <SelectTrigger className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl">
                <SelectValue placeholder="Length" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Lengths</SelectItem>
                <SelectItem value="Short">Short</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Long">Long</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={colorFilter}
              onValueChange={(value) => {
                setColorFilter(value)
                filterProducts(searchTerm, categoryFilter, lengthFilter, value, finishFilter, priceRange)
              }}
            >
              <SelectTrigger className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl">
                <SelectValue placeholder="Color" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Colors</SelectItem>
                <SelectItem value="Pink">Pink</SelectItem>
                <SelectItem value="Rose Gold">Rose Gold</SelectItem>
                <SelectItem value="Black">Black</SelectItem>
                <SelectItem value="White">White</SelectItem>
                <SelectItem value="Clear">Clear</SelectItem>
                <SelectItem value="Orange">Orange</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={finishFilter}
              onValueChange={(value) => {
                setFinishFilter(value)
                filterProducts(searchTerm, categoryFilter, lengthFilter, colorFilter, value, priceRange)
              }}
            >
              <SelectTrigger className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl">
                <SelectValue placeholder="Finish" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Finishes</SelectItem>
                <SelectItem value="Glossy">Glossy</SelectItem>
                <SelectItem value="Matte">Matte</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={priceRange}
              onValueChange={(value) => {
                setPriceRange(value)
                filterProducts(searchTerm, categoryFilter, lengthFilter, colorFilter, finishFilter, value)
              }}
            >
              <SelectTrigger className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="under500">Under ₹500</SelectItem>
                <SelectItem value="500-1000">₹500 - ₹1000</SelectItem>
                <SelectItem value="1000-1500">₹1000 - ₹1500</SelectItem>
                <SelectItem value="above1500">Above ₹1500</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="group bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 rounded-3xl overflow-hidden"
            >
              <div className="relative">
                {"isNew" in product && product.isNew && (
                  <Badge className="absolute top-4 left-4 z-10 bg-gradient-to-r from-emerald-400 to-teal-500 text-white px-3 py-1 rounded-full">
                    New
                  </Badge>
                )}
                {"isBestseller" in product && product.isBestseller && (
                  <Badge className="absolute top-4 left-4 z-10 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1 rounded-full">
                    <Crown className="w-3 h-3 mr-1" />
                    Bestseller
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white text-rose-600 hover:text-rose-700 rounded-full"
                >
                  <Heart className="w-4 h-4" />
                </Button>

                <div className="relative h-64 bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="border-rose-300 text-rose-600 text-xs">
                    {product.category}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <div className="flex items-center gap-1">{renderStars(product.rating)}</div>
                    <span className="text-sm text-rose-600">({product.reviews})</span>
                  </div>
                </div>

                <CardTitle className="text-rose-900 text-lg font-bold mb-2">{product.name}</CardTitle>

                <div className="flex items-center space-x-2">
                  <span className="text-xl font-bold text-rose-900">{product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-sm text-rose-400 line-through">{product.originalPrice}</span>
                      <Badge className="bg-rose-100 text-rose-700 text-xs px-2 py-1">
                        Save{" "}
                        {Math.round(
                          ((Number.parseInt(product.originalPrice.slice(1)) - Number.parseInt(product.price.slice(1))) /
                            Number.parseInt(product.originalPrice.slice(1))) *
                            100,
                        )}
                        %
                      </Badge>
                    </>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <Button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-full">
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-rose-400" />
            </div>
            <h3 className="text-2xl font-bold text-rose-900 mb-2">No products found</h3>
            <p className="text-rose-600 mb-6">Try adjusting your filters to discover more products.</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setCategoryFilter("all")
                setLengthFilter("all")
                setColorFilter("all")
                setFinishFilter("all")
                setPriceRange("all")
                setFilteredProducts([...products, ...accessories])
              }}
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-6 py-3 rounded-full"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
