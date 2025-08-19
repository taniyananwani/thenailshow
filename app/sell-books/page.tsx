"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send, CheckCircle } from "lucide-react"

export default function SellBooksPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    condition: "",
    price: "",
    description: "",
    image: "", // Placeholder for image URL
    sellerName: "",
    sellerEmail: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, this data would be sent to a backend API
    // for listing the book, and payment processing would be integrated.
    // console.log("Book Listing Data Submitted:", formData)
    setFormSubmitted(true)
  }

  if (formSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-green-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto bg-white border-amber-200 shadow-lg rounded-xl">
          <CardHeader className="text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
            <CardTitle className="text-2xl text-amber-900 font-bold">Book Listed Successfully!</CardTitle>
            <CardDescription className="text-gray-700">
              Your book is now listed for sale on Kitabi Khargosh.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-700">We'll notify you when a buyer is interested.</p>
            <Button
              asChild
              className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-3 shadow-md hover:shadow-lg transition-all"
            >
              <Link href="/">Return to Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-green-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-4">Sell Your Books</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Give your pre-loved books a new home! List your books for sale to our community of readers.
          </p>
        </div>

        {/* Book Selling Form */}
        <Card className="bg-white border-amber-200 shadow-lg rounded-xl">
          <CardHeader>
            <CardTitle className="text-2xl text-amber-900 font-bold">List a Book for Sale</CardTitle>
            <CardDescription className="text-gray-700">
              Provide details about the book you wish to sell.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-gray-800">
                    Book Title *
                  </Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., The Great Gatsby"
                    required
                    className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author" className="text-gray-800">
                    Author Name *
                  </Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData((prev) => ({ ...prev, author: e.target.value }))}
                    placeholder="e.g., F. Scott Fitzgerald"
                    required
                    className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="condition" className="text-gray-800">
                    Condition *
                  </Label>
                  <Select
                    value={formData.condition}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, condition: value }))}
                    required
                  >
                    <SelectTrigger className="border-amber-300 focus:border-amber-500 focus:ring-amber-500">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="like-new">Like New</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="worn">Worn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price" className="text-gray-800">
                    Selling Price (₹) *
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                    placeholder="e.g., 350"
                    required
                    min="0"
                    step="any"
                    className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-gray-800">
                  Description *
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the book, its condition, any highlights or wear..."
                  rows={5}
                  required
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image" className="text-gray-800">
                  Book Image URL (Optional)
                </Label>
                <Input
                  id="image"
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData((prev) => ({ ...prev, image: e.target.value }))}
                  placeholder="https://example.com/book-image.jpg"
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
                <CardDescription className="text-sm text-gray-600">
                  Provide a direct URL to an image of the book you are selling.
                </CardDescription>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sellerName" className="text-gray-800">
                  Your Name *
                </Label>
                <Input
                  id="sellerName"
                  value={formData.sellerName}
                  onChange={(e) => setFormData((prev) => ({ ...prev, sellerName: e.target.value }))}
                  placeholder="Your full name"
                  required
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sellerEmail" className="text-gray-800">
                  Your Email Address *
                </Label>
                <Input
                  id="sellerEmail"
                  type="email"
                  value={formData.sellerEmail}
                  onChange={(e) => setFormData((prev) => ({ ...prev, sellerEmail: e.target.value }))}
                  placeholder="your.email@example.com"
                  required
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h3 className="font-semibold text-amber-800 mb-2">How it Works:</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• List your book with details and an image.</li>
                  <li>• Interested buyers will contact you via the email provided.</li>
                  <li>• Arrange payment and delivery directly with the buyer.</li>
                  <li>• Kitabi Khargosh facilitates the connection, but does not handle transactions.</li>
                </ul>
              </div>

              <Button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-3 shadow-md hover:shadow-lg transition-all"
              >
                <Send className="w-4 h-4 mr-2" />
                List Book for Sale
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
