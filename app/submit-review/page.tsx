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

export default function SubmitReviewPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    rating: "",
    genre: "",
    language: "",
    excerpt: "",
    fullReview: "",
    image: "", // Placeholder for image URL
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would send this data to a backend API
    // and potentially handle image uploads.
    // console.log("Review Data Submitted:", formData)
    setFormSubmitted(true)
  }

  if (formSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-green-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto bg-white border-amber-200 shadow-lg rounded-xl">
          <CardHeader className="text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
            <CardTitle className="text-2xl text-amber-900 font-bold">Review Submitted!</CardTitle>
            <CardDescription className="text-gray-700">
              Thank you for sharing your thoughts. Your review is now awaiting moderation.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-700">We appreciate your contribution to our literary community.</p>
            <Button
              asChild
              className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-3 shadow-md hover:shadow-lg transition-all"
            >
              <Link href="/reviews">View All Reviews</Link>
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
          <h1 className="text-4xl font-bold text-amber-900 mb-4">Submit Your Book Review</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Share your literary insights with our community! Write a review for your favorite book.
          </p>
        </div>

        {/* Review Submission Form */}
        <Card className="bg-white border-amber-200 shadow-lg rounded-xl">
          <CardHeader>
            <CardTitle className="text-2xl text-amber-900 font-bold">New Book Review</CardTitle>
            <CardDescription className="text-gray-700">
              Fill out the details below to publish your review on Kitabi Khargosh.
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
                    placeholder="e.g., The Alchemist"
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
                    placeholder="e.g., Paulo Coelho"
                    required
                    className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rating" className="text-gray-800">
                    Your Rating *
                  </Label>
                  <Select
                    value={formData.rating}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, rating: value }))}
                    required
                  >
                    <SelectTrigger className="border-amber-300 focus:border-amber-500 focus:ring-amber-500">
                      <SelectValue placeholder="Select rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Star</SelectItem>
                      <SelectItem value="2">2 Stars</SelectItem>
                      <SelectItem value="3">3 Stars</SelectItem>
                      <SelectItem value="4">4 Stars</SelectItem>
                      <SelectItem value="5">5 Stars</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="genre" className="text-gray-800">
                    Genre *
                  </Label>
                  <Select
                    value={formData.genre}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, genre: value }))}
                    required
                  >
                    <SelectTrigger className="border-amber-300 focus:border-amber-500 focus:ring-amber-500">
                      <SelectValue placeholder="Select genre" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Literary Fiction">Literary Fiction</SelectItem>
                      <SelectItem value="Classic">Classic</SelectItem>
                      <SelectItem value="Magical Realism">Magical Realism</SelectItem>
                      <SelectItem value="Poetry">Poetry</SelectItem>
                      <SelectItem value="Romance">Romance</SelectItem>
                      <SelectItem value="Thriller">Thriller</SelectItem>
                      <SelectItem value="Fantasy">Fantasy</SelectItem>
                      <SelectItem value="Science Fiction">Science Fiction</SelectItem>
                      <SelectItem value="Biography">Biography</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language" className="text-gray-800">
                    Language *
                  </Label>
                  <Select
                    value={formData.language}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, language: value }))}
                    required
                  >
                    <SelectTrigger className="border-amber-300 focus:border-amber-500 focus:ring-amber-500">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                      <SelectItem value="Urdu">Urdu</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt" className="text-gray-800">
                  Short Excerpt (for preview) *
                </Label>
                <Textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => setFormData((prev) => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="A brief summary or hook for your review (max 150 characters)"
                  maxLength={150}
                  rows={2}
                  required
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullReview" className="text-gray-800">
                  Full Review *
                </Label>
                <Textarea
                  id="fullReview"
                  value={formData.fullReview}
                  onChange={(e) => setFormData((prev) => ({ ...prev, fullReview: e.target.value }))}
                  placeholder="Write your detailed review here..."
                  rows={8}
                  required
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image" className="text-gray-800">
                  Book Cover Image URL (Optional)
                </Label>
                <Input
                  id="image"
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData((prev) => ({ ...prev, image: e.target.value }))}
                  placeholder="https://example.com/book-cover.jpg"
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
                <CardDescription className="text-sm text-gray-600">
                  Provide a direct URL to the book cover image.
                </CardDescription>
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h3 className="font-semibold text-amber-800 mb-2">Important Notes:</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• All reviews are subject to moderation before being published.</li>
                  <li>• Please ensure your review is original and respectful.</li>
                  <li>• By submitting, you agree to our terms and conditions.</li>
                </ul>
              </div>

              <Button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-3 shadow-md hover:shadow-lg transition-all"
              >
                <Send className="w-4 h-4 mr-2" />
                Submit Review
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
