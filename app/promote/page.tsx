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
import { Checkbox } from "@/components/ui/checkbox"
import { BookOpen, Users, Gift, Send, CheckCircle, Handshake } from "lucide-react"

export default function PromotePage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "",
    title: "",
    description: "",
    website: "",
    socialMedia: "",
    collaborationType: [] as string[],
    additionalInfo: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would send this data to a backend API.
    // console.log("Form Data Submitted:", formData)
    setFormSubmitted(true)
  }

  const handleCollaborationTypeChange = (type: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        collaborationType: [...prev.collaborationType, type],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        collaborationType: prev.collaborationType.filter((t) => t !== type),
      }))
    }
  }

  if (formSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-green-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto bg-white border-amber-200 shadow-lg rounded-xl">
          <CardHeader className="text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
            <CardTitle className="text-2xl text-amber-900 font-bold">Thank You!</CardTitle>
            <CardDescription className="text-gray-700">
              Your collaboration request has been submitted successfully.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-700">
              We'll review your submission and get back to you within 3-5 business days. Keep an eye on your inbox!
            </p>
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
          <h1 className="text-4xl font-bold text-amber-900 mb-4">Promote With Us</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Join our literary community! Whether you're an author, publisher, or bookish creator, let's collaborate to
            bring amazing stories to our readers.
          </p>
        </div>

        {/* Collaboration Types */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-amber-200 text-center shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 rounded-xl">
            <CardHeader>
              <BookOpen className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <CardTitle className="text-lg text-amber-800 font-bold">Book Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm text-gray-700">
                Get your book reviewed by our bilingual literary rabbit with honest, detailed insights.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white border-amber-200 text-center shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 rounded-xl">
            <CardHeader>
              <Users className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <CardTitle className="text-lg text-amber-800 font-bold">Author Features</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm text-gray-700">
                Get featured in our author spotlight section with bio, quotes, and book recommendations.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white border-amber-200 text-center shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 rounded-xl">
            <CardHeader>
              <Handshake className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <CardTitle className="text-lg text-amber-800 font-bold">Social & Barter</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm text-gray-700">
                Explore social media collaborations, cross-promotions, and barter opportunities.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white border-amber-200 text-center shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 rounded-xl">
            <CardHeader>
              <Gift className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <CardTitle className="text-lg text-amber-800 font-bold">Bookish Merch</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm text-gray-700">
                Showcase your bookish products, stationery, and literary merchandise to our community.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Collaboration Form */}
        <Card className="bg-white border-amber-200 shadow-lg rounded-xl">
          <CardHeader>
            <CardTitle className="text-2xl text-amber-900 font-bold">Collaboration Application</CardTitle>
            <CardDescription className="text-gray-700">
              Fill out the form below and we'll get back to you within 3-5 business days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-800">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    required
                    className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-800">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="your.email@example.com"
                    required
                    className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="type" className="text-gray-800">
                  I am a... *
                </Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, type: value }))}
                >
                  <SelectTrigger className="border-amber-300 focus:border-amber-500 focus:ring-amber-500">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="author">Author</SelectItem>
                    <SelectItem value="publisher">Publisher</SelectItem>
                    <SelectItem value="bookstore">Bookstore Owner</SelectItem>
                    <SelectItem value="blogger">Book Blogger</SelectItem>
                    <SelectItem value="creator">Bookish Merch Creator</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title" className="text-gray-800">
                  Book Title / Product Name / Company Name *
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="What would you like to promote?"
                  required
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-gray-800">
                  Description *
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Tell us about your book, product, or collaboration idea..."
                  rows={4}
                  required
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="website" className="text-gray-800">
                    Website / Portfolio
                  </Label>
                  <Input
                    id="website"
                    value={formData.website}
                    onChange={(e) => setFormData((prev) => ({ ...prev, website: e.target.value }))}
                    placeholder="https://yourwebsite.com"
                    className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="social" className="text-gray-800">
                    Social Media Handle
                  </Label>
                  <Input
                    id="social"
                    value={formData.socialMedia}
                    onChange={(e) => setFormData((prev) => ({ ...prev, socialMedia: e.target.value }))}
                    placeholder="@yourusername"
                    className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-gray-800">Type of Collaboration (Select all that apply) *</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    { id: "review", label: "Book Review" },
                    { id: "feature", label: "Author Feature" },
                    { id: "interview", label: "Author Interview" },
                    { id: "giveaway", label: "Book Giveaway" },
                    { id: "affiliate", label: "Affiliate Partnership" },
                    { id: "sponsored", label: "Sponsored Content" },
                    { id: "guest", label: "Guest Post" },
                    { id: "barter", label: "Barter Promotion" },
                    { id: "social", label: "Social Media Collaboration" },
                    { id: "other", label: "Other" },
                  ].map((option) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={option.id}
                        checked={formData.collaborationType.includes(option.id)}
                        onCheckedChange={(checked) => handleCollaborationTypeChange(option.id, checked as boolean)}
                        className="border-amber-400 data-[state=checked]:bg-amber-600 data-[state=checked]:text-white"
                      />
                      <Label htmlFor={option.id} className="text-sm font-normal text-gray-700">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additional" className="text-gray-800">
                  Additional Information
                </Label>
                <Textarea
                  id="additional"
                  value={formData.additionalInfo}
                  onChange={(e) => setFormData((prev) => ({ ...prev, additionalInfo: e.target.value }))}
                  placeholder="Timeline, budget, special requirements, or anything else you'd like us to know..."
                  rows={3}
                  className="border-amber-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h3 className="font-semibold text-amber-800 mb-2">What to Expect:</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• We'll review your application within 3-5 business days</li>
                  <li>• If selected, we'll send you detailed collaboration guidelines</li>
                  <li>• Book reviews typically take 2-3 weeks after receiving the book</li>
                  <li>• All collaborations maintain our authentic, honest approach</li>
                </ul>
              </div>

              <Button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-3 shadow-md hover:shadow-lg transition-all"
              >
                <Send className="w-4 h-4 mr-2" />
                Submit Application
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <Card className="bg-white border-amber-200 mt-8 shadow-lg rounded-xl">
          <CardHeader>
            <CardTitle className="text-xl text-amber-900 font-bold">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-amber-800 mb-2">Do you charge for book reviews?</h4>
              <p className="text-gray-700 text-sm">
                No, we don't charge for honest book reviews. However, we do select books based on our reading
                preferences and community interests.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-amber-800 mb-2">What genres do you review?</h4>
              <p className="text-gray-700 text-sm">
                We review both Hindi and English books across various genres including literary fiction, contemporary
                fiction, poetry, classics, and regional literature.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-amber-800 mb-2">How do affiliate partnerships work?</h4>
              <p className="text-gray-700 text-sm">
                We partner with Amazon, Flipkart, and other platforms to earn small commissions on book sales. This
                helps support our blog while providing easy purchase options for readers.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-amber-800 mb-2">Can international authors apply?</h4>
              <p className="text-gray-700 text-sm">
                We welcome authors and publishers from around the world, especially those with books available in Hindi
                or English.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
