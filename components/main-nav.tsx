"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Crown, Sparkles } from "lucide-react"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Booking", href: "/booking" },
  { name: "Admin", href: "/admin" },
]

export function MainNav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="flex items-center justify-between">
      {/* Logo */}
      <Link href="/" className="flex items-center space-x-3">
        <div className="relative">
          <img src="/images/the-nail-show-logo.png" alt="The Nail Show" className="h-10 w-auto" />
        </div>
        <div className="hidden sm:block">
          <span className="text-2xl font-playfair font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            The Nail Show
          </span>
          <div className="flex items-center space-x-1 mt-1">
            <Crown className="w-3 h-3 text-amber-500" />
            <span className="text-xs text-rose-500 font-medium">Premium Nail Art</span>
          </div>
        </div>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-8">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="text-rose-700 hover:text-rose-900 font-medium transition-colors duration-200 relative group"
          >
            {item.name}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-500 to-pink-600 transition-all duration-200 group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      {/* Mobile Navigation */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="sm" className="text-rose-700">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-80 bg-white/95 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-8">
            <img src="/images/the-nail-show-logo.png" alt="The Nail Show" className="h-8 w-auto" />
            <div>
              <span className="text-xl font-playfair font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                The Nail Show
              </span>
              <div className="flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-rose-400" />
                <span className="text-xs text-rose-500">Premium Nail Art</span>
              </div>
            </div>
          </div>
          <nav className="flex flex-col space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-rose-700 hover:text-rose-900 font-medium py-2 px-4 rounded-lg hover:bg-rose-50 transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </nav>
  )
}
