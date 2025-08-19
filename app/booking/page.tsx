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
import { Calendar, Clock, CheckCircle, Sparkles, Crown, Star } from "lucide-react"
import { db, type Service } from "@/lib/database"

export default function BookingPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [selectedService, setSelectedService] = useState("")
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  })

  useEffect(() => {
    loadServices()

    // Listen for database changes
    const handleDataChange = () => {
      loadServices()
    }

    db.addListener(handleDataChange)

    return () => {
      db.removeListener(handleDataChange)
    }
  }, [])

  const loadServices = async () => {
    try {
      const activeServices = await db.getActiveServices()
      setServices(activeServices)
    } catch (error) {
      console.error("Error loading services:", error)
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
            <CardTitle className="text-2xl font-playfair font-bold text-rose-900">Booking Confirmed!</CardTitle>
            <CardDescription className="text-rose-600">
              Your appointment has been successfully scheduled.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-rose-700">We'll send you a confirmation email with all the details shortly.</p>
            <Button
              onClick={() => setFormSubmitted(false)}
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Book Another Appointment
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
            <Calendar className="w-4 h-4 mr-2" />
            Professional Services
          </Badge>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-rose-900 mb-4">Book Your Appointment</h1>
          <p className="text-xl text-rose-600 max-w-2xl mx-auto">
            Experience professional nail art services in our luxury studio
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Services */}
          <div className="space-y-8">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
              <CardHeader>
                <CardTitle className="text-2xl font-playfair font-bold text-rose-900">Our Services</CardTitle>
                <CardDescription className="text-rose-600">
                  Choose from our range of professional nail art services
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {loading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-24 bg-rose-100 rounded-lg animate-pulse"></div>
                    ))}
                  </div>
                ) : (
                  services.map((service) => (
                    <Card
                      key={service.id}
                      className={`cursor-pointer transition-all duration-300 ${
                        selectedService === service.name
                          ? "ring-2 ring-rose-400 bg-rose-50"
                          : "hover:shadow-lg hover:bg-rose-50/50"
                      }`}
                      onClick={() => {
                        setSelectedService(service.name)
                        setFormData((prev) => ({ ...prev, service: service.name }))
                      }}
                    >
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-rose-900">{service.name}</h3>
                            {service.isPopular && (
                              <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs px-2 py-1">
                                <Star className="w-3 h-3 mr-1" />
                                Popular
                              </Badge>
                            )}
                            {service.category === "Luxury" && (
                              <Badge className="bg-gradient-to-r from-purple-400 to-pink-500 text-white text-xs px-2 py-1">
                                <Crown className="w-3 h-3 mr-1" />
                                Premium
                              </Badge>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-rose-900">{service.price}</div>
                            <div className="text-sm text-rose-600 flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {service.duration}
                            </div>
                          </div>
                        </div>
                        <p className="text-rose-600 text-sm mb-3">{service.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {service.features.slice(0, 3).map((feature, index) => (
                            <Badge key={index} variant="outline" className="text-xs border-rose-200 text-rose-500">
                              {feature}
                            </Badge>
                          ))}
                          {service.features.length > 3 && (
                            <Badge variant="outline" className="text-xs border-rose-200 text-rose-500">
                              +{service.features.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Studio Info */}
            <Card className="bg-gradient-to-r from-rose-100 to-pink-100 border-0 shadow-xl rounded-3xl">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-rose-900">Studio Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-rose-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-rose-800">Operating Hours</h4>
                    <p className="text-rose-700 text-sm">Monday - Saturday: 10:00 AM - 8:00 PM</p>
                    <p className="text-rose-700 text-sm">Sunday: 11:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Sparkles className="w-5 h-5 text-rose-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-rose-800">What to Expect</h4>
                    <p className="text-rose-700 text-sm">
                      Luxury studio environment with professional-grade equipment and premium products
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
            <CardHeader>
              <CardTitle className="text-2xl font-playfair font-bold text-rose-900">Book Your Appointment</CardTitle>
              <CardDescription className="text-rose-600">
                Fill out the form below to schedule your visit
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
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    required
                    className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service" className="text-rose-800">
                    Service *
                  </Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, service: value }))}
                  >
                    <SelectTrigger className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service.id} value={service.name}>
                          {service.name} - {service.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-rose-800">
                      Preferred Date *
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                      required
                      className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-rose-800">
                      Preferred Time *
                    </Label>
                    <Select
                      value={formData.time}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, time: value }))}
                    >
                      <SelectTrigger className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10:00">10:00 AM</SelectItem>
                        <SelectItem value="11:00">11:00 AM</SelectItem>
                        <SelectItem value="12:00">12:00 PM</SelectItem>
                        <SelectItem value="13:00">1:00 PM</SelectItem>
                        <SelectItem value="14:00">2:00 PM</SelectItem>
                        <SelectItem value="15:00">3:00 PM</SelectItem>
                        <SelectItem value="16:00">4:00 PM</SelectItem>
                        <SelectItem value="17:00">5:00 PM</SelectItem>
                        <SelectItem value="18:00">6:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-rose-800">
                    Special Requests or Notes
                  </Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Any specific requirements or design preferences..."
                    rows={3}
                    className="border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl"
                  />
                </div>

                <div className="bg-rose-50 p-4 rounded-xl border border-rose-200">
                  <h4 className="font-semibold text-rose-800 mb-2">Booking Policy</h4>
                  <ul className="text-sm text-rose-700 space-y-1">
                    <li>• 24-hour advance booking required</li>
                    <li>• Cancellations must be made 4 hours in advance</li>
                    <li>• 50% deposit required for premium services</li>
                    <li>• Please arrive 10 minutes early for your appointment</li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Appointment
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
