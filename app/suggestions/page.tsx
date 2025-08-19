"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail } from "lucide-react"

export default function SuggestionsPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [bookTitle, setBookTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [genre, setGenre] = useState("")
  const [comments, setComments] = useState("")

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    // Handle form submission logic here
    console.log("Form submitted", { name, email, bookTitle, author, genre, comments })
    // Reset form fields
    setName("")
    setEmail("")
    setBookTitle("")
    setAuthor("")
    setGenre("")
    setComments("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-cream-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-3xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-rose-900">Book Recommendation Form</CardTitle>
            <CardDescription className="text-rose-600">
              Suggest a book and help us expand our collection
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-rose-700">
                  Your Name
                </Label>
                <Input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 border-rose-200 focus:border-rose-400"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-rose-700">
                  Your Email
                </Label>
                <Input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 border-rose-200 focus:border-rose-400"
                  required
                />
              </div>
              <div>
                <Label htmlFor="bookTitle" className="text-rose-700">
                  Book Title
                </Label>
                <Input
                  type="text"
                  id="bookTitle"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  className="mt-2 border-rose-200 focus:border-rose-400"
                  required
                />
              </div>
              <div>
                <Label htmlFor="author" className="text-rose-700">
                  Author
                </Label>
                <Input
                  type="text"
                  id="author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="mt-2 border-rose-200 focus:border-rose-400"
                  required
                />
              </div>
              <div>
                <Label htmlFor="genre" className="text-rose-700">
                  Genre
                </Label>
                <Input
                  type="text"
                  id="genre"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="mt-2 border-rose-200 focus:border-rose-400"
                  required
                />
              </div>
              <div>
                <Label htmlFor="comments" className="text-rose-700">
                  Comments
                </Label>
                <Textarea
                  id="comments"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows={4}
                  className="mt-2 border-rose-200 focus:border-rose-400"
                  placeholder="Tell us why you recommend this book"
                />
              </div>
              <Button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-full">
                <Mail className="w-4 h-4 mr-2" />
                Submit Recommendation
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
