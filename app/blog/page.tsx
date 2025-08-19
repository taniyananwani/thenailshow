"use client"
import { redirect } from "next/navigation"

const blogPosts = [
  {
    id: 1,
    title: "10 Essential Nail Care Tips for Healthy, Beautiful Nails",
    excerpt:
      "Discover the secrets to maintaining strong, healthy nails that serve as the perfect canvas for your nail art.",
    image: "/placeholder.svg?height=300&width=400&text=Nail+Care+Tips",
    category: "Care Tips",
    author: "The Nail Show Team",
    date: "2024-01-15",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: 2,
    title: "How to Apply Press-On Nails Like a Pro",
    excerpt: "Step-by-step guide to achieving salon-quality results with your press-on nail sets at home.",
    image: "/placeholder.svg?height=300&width=400&text=Application+Guide",
    category: "Tutorials",
    author: "The Nail Show Team",
    date: "2024-01-12",
    readTime: "8 min read",
    featured: false,
  },
  {
    id: 3,
    title: "Spring 2024 Nail Trends: What's Hot This Season",
    excerpt: "From pastel gradients to bold geometric patterns, explore the nail trends that are defining spring 2024.",
    image: "/placeholder.svg?height=300&width=400&text=Spring+Trends",
    category: "Trends",
    author: "The Nail Show Team",
    date: "2024-01-10",
    readTime: "6 min read",
    featured: true,
  },
  {
    id: 4,
    title: "The Complete Guide to Nail Shapes: Find Your Perfect Match",
    excerpt: "Understanding different nail shapes and how to choose the one that complements your hands and lifestyle.",
    image: "/placeholder.svg?height=300&width=400&text=Nail+Shapes",
    category: "Guides",
    author: "The Nail Show Team",
    date: "2024-01-08",
    readTime: "7 min read",
    featured: false,
  },
  {
    id: 5,
    title: "DIY Nail Art: 5 Easy Designs for Beginners",
    excerpt: "Simple yet stunning nail art designs you can create at home with basic tools and techniques.",
    image: "/placeholder.svg?height=300&width=400&text=DIY+Nail+Art",
    category: "DIY",
    author: "The Nail Show Team",
    date: "2024-01-05",
    readTime: "10 min read",
    featured: false,
  },
  {
    id: 6,
    title: "Bridal Nail Ideas: Perfect Designs for Your Special Day",
    excerpt:
      "Elegant and timeless nail designs that will complement your bridal look and make your day even more special.",
    image: "/placeholder.svg?height=300&width=400&text=Bridal+Nails",
    category: "Bridal",
    author: "The Nail Show Team",
    date: "2024-01-03",
    readTime: "9 min read",
    featured: true,
  },
]

export default function BlogPage() {
  redirect("/")
}
