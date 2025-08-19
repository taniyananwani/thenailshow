import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Crown, Gift, Zap, Star, Check, Sparkles, Heart, Calendar } from "lucide-react"
import { redirect } from "next/navigation"

const vipBenefits = [
  {
    icon: Gift,
    title: "Monthly Surprise Box",
    description: "Receive a curated box of premium nail accessories, tools, and exclusive designs every month",
    color: "from-pink-400 to-rose-500",
  },
  {
    icon: Zap,
    title: "Early Access",
    description: "Shop new collections 48 hours before they're available to the public",
    color: "from-purple-400 to-pink-500",
  },
  {
    icon: Star,
    title: "Exclusive Discounts",
    description: "Enjoy 25% off all products, plus special member-only pricing on limited editions",
    color: "from-amber-400 to-orange-500",
  },
  {
    icon: Crown,
    title: "Priority Support",
    description: "Get VIP customer service with dedicated support line and faster response times",
    color: "from-emerald-400 to-teal-500",
  },
  {
    icon: Heart,
    title: "Custom Design Priority",
    description: "Jump the queue for custom nail art requests and get priority booking for appointments",
    color: "from-rose-400 to-pink-500",
  },
  {
    icon: Calendar,
    title: "Exclusive Events",
    description: "Invitations to VIP-only events, workshops, and behind-the-scenes studio tours",
    color: "from-indigo-400 to-purple-500",
  },
]

const membershipTiers = [
  {
    name: "VIP Gold",
    price: "₹999",
    period: "per year",
    popular: false,
    features: [
      "Monthly surprise box (₹500 value)",
      "25% off all products",
      "Early access to collections",
      "Priority customer support",
      "Free shipping on all orders",
      "Birthday month special discount",
    ],
    color: "from-amber-400 to-orange-500",
  },
  {
    name: "VIP Platinum",
    price: "₹1,999",
    period: "per year",
    popular: true,
    features: [
      "Everything in VIP Gold",
      "Premium surprise box (₹800 value)",
      "30% off all products",
      "Custom design priority",
      "Exclusive limited edition access",
      "Free quarterly studio session",
      "Personal nail consultant",
    ],
    color: "from-purple-400 to-pink-500",
  },
  {
    name: "VIP Diamond",
    price: "₹3,999",
    period: "per year",
    popular: false,
    features: [
      "Everything in VIP Platinum",
      "Luxury surprise box (₹1200 value)",
      "35% off all products",
      "Monthly free custom design",
      "Exclusive event invitations",
      "Personal shopping sessions",
      "Lifetime design archive",
      "Annual luxury gift",
    ],
    color: "from-rose-400 to-pink-500",
  },
]

export default function VIPPage() {
  redirect("/")

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-cream-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-amber-100 to-rose-100 text-rose-700 px-6 py-3 rounded-full mb-6 border border-rose-200">
            <Crown className="w-5 h-5 mr-2" />
            Exclusive VIP Membership
          </Badge>
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-rose-900 mb-6 leading-tight">
            <span className="bg-gradient-to-r from-amber-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
              Join The VIP Club
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-rose-600 max-w-3xl mx-auto leading-relaxed">
            Unlock exclusive perks, early access, and luxury experiences designed for our most valued customers
          </p>
        </div>

        {/* VIP Benefits */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-rose-900 mb-4">VIP Member Benefits</h2>
            <p className="text-xl text-rose-600 max-w-2xl mx-auto">
              Experience luxury nail art like never before with exclusive member privileges
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vipBenefits.map((benefit, index) => (
              <Card
                key={index}
                className="group bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 rounded-3xl"
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-rose-900 text-xl font-bold mb-2">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-rose-600 text-center leading-relaxed">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Membership Tiers */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-rose-900 mb-4">Choose Your Membership</h2>
            <p className="text-xl text-rose-600 max-w-2xl mx-auto">
              Select the perfect VIP tier that matches your nail art passion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {membershipTiers.map((tier, index) => (
              <Card
                key={index}
                className={`relative bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 rounded-3xl overflow-hidden ${
                  tier.popular ? "ring-2 ring-rose-400" : ""
                }`}
              >
                {tier.popular && (
                  <Badge className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-rose-500 to-pink-600 text-white px-4 py-2 rounded-full">
                    <Sparkles className="w-4 h-4 mr-1" />
                    Most Popular
                  </Badge>
                )}

                <CardHeader className="text-center pb-6 pt-12">
                  <div
                    className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${tier.color} rounded-3xl flex items-center justify-center`}
                  >
                    <Crown className="w-10 h-10 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-playfair font-bold text-rose-900 mb-2">{tier.name}</CardTitle>
                  <div className="text-center">
                    <span className="text-4xl font-bold text-rose-900">{tier.price}</span>
                    <span className="text-rose-600 ml-2">{tier.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-rose-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    className={`w-full mt-6 text-white text-lg px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${
                      tier.popular
                        ? "bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700"
                        : "bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600"
                    }`}
                  >
                    <Link href="/vip/signup">
                      <Crown className="w-4 h-4 mr-2" />
                      Join {tier.name}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-rose-900 mb-4">What VIP Members Say</h2>
            <p className="text-xl text-rose-600 max-w-2xl mx-auto">Hear from our exclusive VIP community</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                tier: "VIP Platinum",
                review:
                  "The monthly surprise boxes are amazing! I've discovered so many beautiful designs I wouldn't have found otherwise.",
                rating: 5,
              },
              {
                name: "Ananya Patel",
                tier: "VIP Diamond",
                review:
                  "Early access to collections is a game-changer. I always get the limited editions before they sell out!",
                rating: 5,
              },
              {
                name: "Kavya Reddy",
                tier: "VIP Gold",
                review: "The discounts alone pay for the membership. Plus, the priority support is incredibly helpful.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-3xl">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <CardTitle className="text-rose-900 text-lg">{testimonial.name}</CardTitle>
                      <Badge variant="outline" className="border-rose-300 text-rose-600 text-xs">
                        {testimonial.tier}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center mb-3">
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-rose-600 italic">"{testimonial.review}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-rose-900 to-pink-900 text-white rounded-3xl p-12 text-center">
          <Crown className="w-20 h-20 mx-auto mb-6 text-amber-300" />
          <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">Ready to Join the VIP Experience?</h2>
          <p className="text-xl text-rose-200 mb-8 max-w-2xl mx-auto">
            Start your exclusive journey today and discover why thousands of nail art lovers choose VIP membership
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/vip/signup">
                <Crown className="mr-2 h-5 w-5" />
                Become a VIP Member
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-rose-900 px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-transparent"
            >
              <Link href="/contact">Learn More</Link>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
