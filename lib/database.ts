export interface NailDesign {
  id: string
  title: string
  description: string
  imageUrl: string
  category: "Bridal" | "Party" | "Everyday"
  price?: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  timeRequired: string
  tags: string[]
  isFeatured: boolean
  createdAt: string
  updatedAt: string
}

export interface AdminUser {
  id: string
  username: string
  password: string
}

export interface SiteSettings {
  siteName: string
  tagline: string
  description: string
  logo: string
  contactEmail: string
  contactPhone: string
  whatsappNumber: string
  address: string
  businessHours: {
    weekdays: string
    saturday: string
    sunday: string
  }
  socialMedia: {
    instagram: string
  }
  footerText: string
}

export interface AboutContent {
  heroTitle: string
  heroSubtitle: string
  founderName: string
  founderImage: string
  founderStory: string
  missionStatement: string
  visionStatement: string
  values: Array<{
    title: string
    description: string
    icon: string
  }>
  stats: {
    customers: string
    designs: string
    cities: string
  }
}

export interface Service {
  id: string
  name: string
  description: string
  duration: string
  price: string
  category: "Basic" | "Premium" | "Luxury"
  features: string[]
  isPopular: boolean
  isActive: boolean
}

class Database {
  private static instance: Database
  private designs: NailDesign[] = [
    {
      id: "1",
      title: "Rose Gold Elegance",
      description:
        "Sophisticated rose gold nail art with delicate floral patterns and crystal accents. Perfect for special occasions and bridal events.",
      imageUrl: "/placeholder.svg?height=400&width=400&text=Rose+Gold+Elegance",
      category: "Bridal",
      price: "₹2,500",
      difficulty: "Advanced",
      timeRequired: "3-4 hours",
      tags: ["rose gold", "floral", "crystals", "bridal", "elegant"],
      isFeatured: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Midnight Sparkle",
      description:
        "Deep navy base with silver glitter and star patterns. A stunning choice for evening parties and celebrations.",
      imageUrl: "/placeholder.svg?height=400&width=400&text=Midnight+Sparkle",
      category: "Party",
      price: "₹1,800",
      difficulty: "Intermediate",
      timeRequired: "2-3 hours",
      tags: ["navy", "glitter", "stars", "party", "evening"],
      isFeatured: true,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      updatedAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "3",
      title: "Pastel Dreams",
      description:
        "Soft pastel gradient with subtle shimmer and minimalist design. Perfect for everyday wear and professional settings.",
      imageUrl: "/placeholder.svg?height=400&width=400&text=Pastel+Dreams",
      category: "Everyday",
      price: "₹1,200",
      difficulty: "Beginner",
      timeRequired: "1-2 hours",
      tags: ["pastel", "gradient", "minimalist", "everyday", "professional"],
      isFeatured: false,
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      updatedAt: new Date(Date.now() - 172800000).toISOString(),
    },
  ]

  private admins: AdminUser[] = [
    {
      id: "1",
      username: "admin",
      password: "thenailshow2024",
    },
  ]

  private siteSettings: SiteSettings = {
    siteName: "The Nail Show",
    tagline: "Premium Nail Art Studio",
    description: "Transform your nails into works of art with our premium nail designs and professional services.",
    logo: "/images/the-nail-show-logo.png",
    contactEmail: "hello@thenailshow.com",
    contactPhone: "+91 98765 43210",
    whatsappNumber: "+91 98765 43210",
    address: "123 Beauty Street, Fashion District, Mumbai 400001",
    businessHours: {
      weekdays: "Monday - Friday: 9:00 AM - 7:00 PM",
      saturday: "Saturday: 10:00 AM - 6:00 PM",
      sunday: "Sunday: 11:00 AM - 5:00 PM",
    },
    socialMedia: {
      instagram: "https://instagram.com/thenailshow",
    },
    footerText: "© 2024 The Nail Show. All rights reserved. Crafted with love for beautiful nails.",
  }

  private aboutContent: AboutContent = {
    heroTitle: "About The Nail Show",
    heroSubtitle: "Where passion meets artistry, and every nail tells a beautiful story",
    founderName: "Priya Sharma",
    founderImage: "/placeholder.svg?height=500&width=500&text=Founder+Photo",
    founderStory:
      "It all started in my small apartment with a simple dream - to make luxury nail art accessible to everyone. What began as a hobby of creating beautiful press-on nails for friends quickly blossomed into something much bigger. After years of perfecting my craft and understanding what women truly wanted - convenience without compromising on style - The Nail Show was born. Every design is handcrafted with love, attention to detail, and the belief that beautiful nails can transform not just your look, but your confidence.",
    missionStatement:
      "To empower every woman to express her unique style and personality through beautiful, high-quality nail art that fits seamlessly into her lifestyle. We believe that self-expression should be accessible, affordable, and absolutely stunning.",
    visionStatement:
      "To become India's most trusted and loved nail art brand, setting new standards in quality, creativity, and customer satisfaction.",
    values: [
      {
        title: "Quality Craftsmanship",
        description: "Every nail set is handcrafted with premium materials and meticulous attention to detail",
        icon: "Sparkles",
      },
      {
        title: "Customer Love",
        description: "Your satisfaction is our priority. We're here to make you feel beautiful and confident",
        icon: "Heart",
      },
      {
        title: "Luxury Accessible",
        description: "High-end nail art shouldn't break the bank. We make luxury affordable for everyone",
        icon: "Crown",
      },
    ],
    stats: {
      customers: "1000+",
      designs: "200+",
      cities: "30+",
    },
  }

  private services: Service[] = [
    {
      id: "1",
      name: "Custom Nail Art Session",
      description: "Personalized nail art design created just for you",
      duration: "2 hours",
      price: "₹2,999",
      category: "Premium",
      features: ["Custom design consultation", "Hand-painted details", "Premium materials", "Aftercare kit"],
      isPopular: true,
      isActive: true,
    },
    {
      id: "2",
      name: "Bridal Nail Package",
      description: "Complete bridal nail makeover with trial session",
      duration: "3 hours",
      price: "₹4,999",
      category: "Luxury",
      features: [
        "Trial session included",
        "Bridal consultation",
        "Premium crystals",
        "Touch-up service",
        "Bridal gift box",
      ],
      isPopular: false,
      isActive: true,
    },
    {
      id: "3",
      name: "Shellac Nails",
      description: "Long-lasting shellac nail polish application with professional finish",
      duration: "1.5 hours",
      price: "₹1,899",
      category: "Premium",
      features: ["Long-lasting formula", "Chip-resistant", "High-gloss finish", "Quick drying"],
      isPopular: false,
      isActive: true,
    },
    {
      id: "4",
      name: "Gel Extensions",
      description: "Professional gel nail extensions for length and strength",
      duration: "2.5 hours",
      price: "₹3,499",
      category: "Luxury",
      features: ["Natural-looking extensions", "Durable gel formula", "Custom length", "Professional shaping"],
      isPopular: true,
      isActive: true,
    },
    {
      id: "5",
      name: "Press-on Nails",
      description: "High-quality press-on nails with custom designs",
      duration: "1 hour",
      price: "₹1,299",
      category: "Basic",
      features: ["Easy application", "Reusable", "Various designs", "Damage-free removal"],
      isPopular: false,
      isActive: true,
    },
  ]

  private listeners: (() => void)[] = []

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database()
    }
    return Database.instance
  }

  public addListener(callback: () => void) {
    this.listeners.push(callback)
  }

  public removeListener(callback: () => void) {
    this.listeners = this.listeners.filter((listener) => listener !== callback)
  }

  private notifyListeners() {
    this.listeners.forEach((callback) => callback())
  }

  // Design operations
  async getAllDesigns(): Promise<NailDesign[]> {
    return [...this.designs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  async getFeaturedDesigns(): Promise<NailDesign[]> {
    return this.designs.filter((design) => design.isFeatured)
  }

  async getRecentDesigns(limit = 3): Promise<NailDesign[]> {
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    return this.designs
      .filter((design) => new Date(design.createdAt) >= oneWeekAgo)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit)
  }

  async createDesign(designData: Omit<NailDesign, "id" | "createdAt" | "updatedAt">): Promise<NailDesign> {
    const newDesign: NailDesign = {
      ...designData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      imageUrl:
        designData.imageUrl || `/placeholder.svg?height=400&width=400&text=${encodeURIComponent(designData.title)}`,
    }
    this.designs.unshift(newDesign)
    this.notifyListeners()
    return newDesign
  }

  async updateDesign(id: string, updates: Partial<Omit<NailDesign, "id" | "createdAt">>): Promise<NailDesign | null> {
    const index = this.designs.findIndex((design) => design.id === id)
    if (index === -1) return null

    this.designs[index] = {
      ...this.designs[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    this.notifyListeners()
    return this.designs[index]
  }

  async deleteDesign(id: string): Promise<boolean> {
    const index = this.designs.findIndex((design) => design.id === id)
    if (index === -1) return false

    this.designs.splice(index, 1)
    this.notifyListeners()
    return true
  }

  async toggleFeatured(id: string): Promise<NailDesign | null> {
    const design = this.designs.find((d) => d.id === id)
    if (!design) return null

    design.isFeatured = !design.isFeatured
    design.updatedAt = new Date().toISOString()
    this.notifyListeners()
    return design
  }

  // Site Settings operations
  async getSiteSettings(): Promise<SiteSettings> {
    return { ...this.siteSettings }
  }

  async updateSiteSettings(updates: Partial<SiteSettings>): Promise<SiteSettings> {
    this.siteSettings = { ...this.siteSettings, ...updates }
    this.notifyListeners()
    return { ...this.siteSettings }
  }

  // About Content operations
  async getAboutContent(): Promise<AboutContent> {
    return { ...this.aboutContent }
  }

  async updateAboutContent(updates: Partial<AboutContent>): Promise<AboutContent> {
    this.aboutContent = { ...this.aboutContent, ...updates }
    this.notifyListeners()
    return { ...this.aboutContent }
  }

  // Services operations
  async getAllServices(): Promise<Service[]> {
    return [...this.services]
  }

  async getActiveServices(): Promise<Service[]> {
    return this.services.filter((service) => service.isActive)
  }

  async createService(serviceData: Omit<Service, "id">): Promise<Service> {
    const newService: Service = {
      ...serviceData,
      id: Date.now().toString(),
    }
    this.services.push(newService)
    this.notifyListeners()
    return newService
  }

  async updateService(id: string, updates: Partial<Service>): Promise<Service | null> {
    const index = this.services.findIndex((service) => service.id === id)
    if (index === -1) return null

    this.services[index] = { ...this.services[index], ...updates }
    this.notifyListeners()
    return this.services[index]
  }

  async deleteService(id: string): Promise<boolean> {
    const index = this.services.findIndex((service) => service.id === id)
    if (index === -1) return false

    this.services.splice(index, 1)
    this.notifyListeners()
    return true
  }

  // Admin operations
  async authenticateAdmin(username: string, password: string): Promise<AdminUser | null> {
    return this.admins.find((admin) => admin.username === username && admin.password === password) || null
  }

  // Stats
  async getStats() {
    const total = this.designs.length
    const featured = this.designs.filter((d) => d.isFeatured).length
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    const recent = this.designs.filter((d) => new Date(d.createdAt) >= oneWeekAgo).length

    const categories = {
      Bridal: this.designs.filter((d) => d.category === "Bridal").length,
      Party: this.designs.filter((d) => d.category === "Party").length,
      Everyday: this.designs.filter((d) => d.category === "Everyday").length,
    }

    return {
      total,
      featured,
      categories,
      recent,
      services: this.services.length,
      activeServices: this.services.filter((s) => s.isActive).length,
    }
  }
}

export const db = Database.getInstance()
