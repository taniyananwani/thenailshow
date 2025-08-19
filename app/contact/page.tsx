"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageCircle, Mail, Phone, Clock, Send, CheckCircle } from "lucide-react"
import { db, type SiteSettings } from "@/lib/database"

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  useEffect(() => {
    loadData()

    // Listen for database changes
    const handleDataChange = () => {
      loadData()
    }

    db.addListener(handleDataChange)

    return () => {
      db.removeListener(handleDataChange)
    }
  }, [])

  const loadData = async () => {
    try {
      const settings = await db.getSiteSettings()
      setSiteSettings(settings)
    } catch (error) {
      console.error("Error loading site settings:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would send this data to a backend API
    setFormSubmitted(true)
  }

  if (formSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-cream-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto bg-white/90 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
          <CardHeader className="text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
            <CardTitle className="text-2xl font-playfair font-bold text-rose-900">Message Sent!</CardTitle>
            <CardDescription className="text-rose-600">
              Thank you for reaching out. We'll get back to you within 24 hours.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-rose-700">We appreciate your interest in The Nail Show!</p>
            <Button
              onClick={() => setFormSubmitted(false)}
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Send Another Message
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-cream-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-rose-100 text-rose-700 px-4 py-2 rounded-full mb-4">
            <MessageCircle className="w-4 h-4 mr-2" />
            Get in Touch
          </Badge>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-rose-900 mb-4">Contact Us</h1>
          <p className="text-xl text-rose-600 max-w-2xl mx-auto">
            Have questions about our products or services? We'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
            <CardHeader>
              <CardTitle className="text-2xl font-playfair font-bold text-rose-900">Send us a Message</CardTitle>
              <CardDescription className="text-rose-600">
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-rose-800">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Your full name"
                      required
                      className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-rose-800">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="your.email@example.com"
                      required
                      className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-rose-800">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-rose-800">
                    Subject *
                  </Label>
                  <Select
                    value={formData.subject}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, subject: value }))}
                  >
                    <SelectTrigger className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="order">Order Support</SelectItem>
                      <SelectItem value="custom">Custom Design Request</SelectItem>
                      <SelectItem value="wholesale">Wholesale Inquiry</SelectItem>
                      <SelectItem value="collaboration">Collaboration</SelectItem>
                      <SelectItem value="feedback">Feedback</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-rose-800">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell us how we can help you..."
                    rows={5}
                    required
                    className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
              <CardHeader>
                <CardTitle className="text-2xl font-playfair font-bold text-rose-900">Get in Touch</CardTitle>
                <CardDescription className="text-rose-600">
                  Multiple ways to reach us for your convenience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-rose-900 mb-1">Email Us</h3>
                    <p className="text-rose-600">{siteSettings?.contactEmail || "hello@thenailshow.com"}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-rose-900 mb-1">Call Us</h3>
                    <p className="text-rose-600">{siteSettings?.contactPhone || "+91 98765 43210"}</p>
                    <p className="text-rose-600">{siteSettings?.whatsappNumber || "+91 98765 43210"}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-rose-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-rose-900 mb-1">Business Hours</h3>
                    <p className="text-rose-600">
                      {siteSettings?.businessHours.weekdays || "Monday - Friday: 9:00 AM - 7:00 PM"}
                    </p>
                    <p className="text-rose-600">
                      {siteSettings?.businessHours.saturday || "Saturday: 10:00 AM - 6:00 PM"}
                    </p>
                    <p className="text-rose-600">
                      {siteSettings?.businessHours.sunday || "Sunday: 11:00 AM - 5:00 PM"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <Card className="bg-gradient-to-r from-rose-100 to-pink-100 border-0 shadow-xl rounded-3xl">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-rose-900">Quick Answers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-rose-800 mb-2">How long do press-on nails last?</h4>
                  <p className="text-rose-700 text-sm">
                    With proper application and care, our press-on nails can last 1-2 weeks.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-rose-800 mb-2">Do you offer custom designs?</h4>
                  <p className="text-rose-700 text-sm">
                    Yes! We create custom designs for special occasions. Contact us for details.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-rose-800 mb-2">What's your return policy?</h4>
                  <p className="text-rose-700 text-sm">
                    We offer 30-day returns on unused products in original packaging.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-rose-800 mb-2">Do you ship internationally?</h4>
                  <p className="text-rose-700 text-sm">
                    Currently, we ship within India. International shipping coming soon!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
