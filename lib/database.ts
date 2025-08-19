import { supabase } from "./supabase"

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
  private listeners: (() => void)[] = []
  private realtimeChannels: any[] = []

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
    this.listeners.forEach((callback) => {
      try {
        callback()
      } catch (error) {
        console.error("Error in listener callback:", error)
      }
    })
  }

  // Helper function to convert database row to NailDesign
  private convertToNailDesign(row: any): NailDesign {
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      imageUrl: row.image_url || `/placeholder.svg?height=400&width=400&text=${encodeURIComponent(row.title)}`,
      category: row.category,
      price: row.price,
      difficulty: row.difficulty,
      timeRequired: row.time_required,
      tags: row.tags || [],
      isFeatured: row.is_featured,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }
  }

  // Helper function to convert NailDesign to database row
  private convertFromNailDesign(design: Partial<NailDesign>): any {
    return {
      title: design.title,
      description: design.description,
      image_url: design.imageUrl,
      category: design.category,
      price: design.price,
      difficulty: design.difficulty,
      time_required: design.timeRequired,
      tags: design.tags,
      is_featured: design.isFeatured,
    }
  }

  // Design operations
  async getAllDesigns(): Promise<NailDesign[]> {
    try {
      const { data, error } = await supabase.from("nail_designs").select("*").order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching designs:", error)
        return []
      }

      return data?.map(this.convertToNailDesign) || []
    } catch (error) {
      console.error("Error fetching designs:", error)
      return []
    }
  }

  async getFeaturedDesigns(): Promise<NailDesign[]> {
    try {
      const { data, error } = await supabase
        .from("nail_designs")
        .select("*")
        .eq("is_featured", true)
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching featured designs:", error)
        return []
      }

      return data?.map(this.convertToNailDesign) || []
    } catch (error) {
      console.error("Error fetching featured designs:", error)
      return []
    }
  }

  async getRecentDesigns(limit = 3): Promise<NailDesign[]> {
    try {
      const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()

      const { data, error } = await supabase
        .from("nail_designs")
        .select("*")
        .gte("created_at", oneWeekAgo)
        .order("created_at", { ascending: false })
        .limit(limit)

      if (error) {
        console.error("Error fetching recent designs:", error)
        return []
      }

      return data?.map(this.convertToNailDesign) || []
    } catch (error) {
      console.error("Error fetching recent designs:", error)
      return []
    }
  }

  async createDesign(designData: Omit<NailDesign, "id" | "createdAt" | "updatedAt">): Promise<NailDesign> {
    try {
      const dbData = this.convertFromNailDesign(designData)

      const { data, error } = await supabase.from("nail_designs").insert([dbData]).select().single()

      if (error) throw error

      const newDesign = this.convertToNailDesign(data)
      this.notifyListeners()
      return newDesign
    } catch (error) {
      console.error("Error creating design:", error)
      throw error
    }
  }

  async updateDesign(id: string, updates: Partial<Omit<NailDesign, "id" | "createdAt">>): Promise<NailDesign | null> {
    try {
      const dbUpdates = this.convertFromNailDesign(updates)

      const { data, error } = await supabase.from("nail_designs").update(dbUpdates).eq("id", id).select().single()

      if (error) throw error

      const updatedDesign = this.convertToNailDesign(data)
      this.notifyListeners()
      return updatedDesign
    } catch (error) {
      console.error("Error updating design:", error)
      return null
    }
  }

  async deleteDesign(id: string): Promise<boolean> {
    try {
      const { error } = await supabase.from("nail_designs").delete().eq("id", id)

      if (error) throw error

      this.notifyListeners()
      return true
    } catch (error) {
      console.error("Error deleting design:", error)
      return false
    }
  }

  async toggleFeatured(id: string): Promise<NailDesign | null> {
    try {
      // First get the current design
      const { data: currentData, error: fetchError } = await supabase
        .from("nail_designs")
        .select("is_featured")
        .eq("id", id)
        .single()

      if (fetchError) throw fetchError

      // Toggle the featured status
      const { data, error } = await supabase
        .from("nail_designs")
        .update({ is_featured: !currentData.is_featured })
        .eq("id", id)
        .select()
        .single()

      if (error) throw error

      const updatedDesign = this.convertToNailDesign(data)
      this.notifyListeners()
      return updatedDesign
    } catch (error) {
      console.error("Error toggling featured:", error)
      return null
    }
  }

  // Site Settings operations
  async getSiteSettings(): Promise<SiteSettings> {
    try {
      const { data, error } = await supabase.from("site_settings").select("*").limit(1).single()

      if (error) {
        console.error("Error fetching site settings:", error)
        // Return default settings
        return {
          siteName: "The Nail Show",
          tagline: "Premium Nail Art Studio",
          description:
            "Transform your nails into works of art with our premium nail designs and professional services.",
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
      }

      return {
        siteName: data.site_name,
        tagline: data.tagline,
        description: data.description,
        logo: data.logo,
        contactEmail: data.contact_email,
        contactPhone: data.contact_phone,
        whatsappNumber: data.whatsapp_number,
        address: data.address,
        businessHours: {
          weekdays: data.business_hours_weekdays,
          saturday: data.business_hours_saturday,
          sunday: data.business_hours_sunday,
        },
        socialMedia: {
          instagram: data.social_media_instagram,
        },
        footerText: data.footer_text,
      }
    } catch (error) {
      console.error("Error fetching site settings:", error)
      // Return default settings
      return {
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
    }
  }

  async updateSiteSettings(updates: Partial<SiteSettings>): Promise<SiteSettings> {
    try {
      const dbUpdates: any = {}

      if (updates.siteName) dbUpdates.site_name = updates.siteName
      if (updates.tagline) dbUpdates.tagline = updates.tagline
      if (updates.description) dbUpdates.description = updates.description
      if (updates.logo) dbUpdates.logo = updates.logo
      if (updates.contactEmail) dbUpdates.contact_email = updates.contactEmail
      if (updates.contactPhone) dbUpdates.contact_phone = updates.contactPhone
      if (updates.whatsappNumber) dbUpdates.whatsapp_number = updates.whatsappNumber
      if (updates.address) dbUpdates.address = updates.address
      if (updates.businessHours?.weekdays) dbUpdates.business_hours_weekdays = updates.businessHours.weekdays
      if (updates.businessHours?.saturday) dbUpdates.business_hours_saturday = updates.businessHours.saturday
      if (updates.businessHours?.sunday) dbUpdates.business_hours_sunday = updates.businessHours.sunday
      if (updates.socialMedia?.instagram) dbUpdates.social_media_instagram = updates.socialMedia.instagram
      if (updates.footerText) dbUpdates.footer_text = updates.footerText

      // Get the first settings record ID
      const { data: settingsData } = await supabase.from("site_settings").select("id").limit(1).single()

      if (!settingsData) {
        throw new Error("No site settings found")
      }

      const { data, error } = await supabase
        .from("site_settings")
        .update(dbUpdates)
        .eq("id", settingsData.id)
        .select()
        .single()

      if (error) throw error

      const updatedSettings = {
        siteName: data.site_name,
        tagline: data.tagline,
        description: data.description,
        logo: data.logo,
        contactEmail: data.contact_email,
        contactPhone: data.contact_phone,
        whatsappNumber: data.whatsapp_number,
        address: data.address,
        businessHours: {
          weekdays: data.business_hours_weekdays,
          saturday: data.business_hours_saturday,
          sunday: data.business_hours_sunday,
        },
        socialMedia: {
          instagram: data.social_media_instagram,
        },
        footerText: data.footer_text,
      }

      this.notifyListeners()
      return updatedSettings
    } catch (error) {
      console.error("Error updating site settings:", error)
      throw error
    }
  }

  // About Content operations
  async getAboutContent(): Promise<AboutContent> {
    try {
      const { data, error } = await supabase.from("about_content").select("*").limit(1).single()

      if (error) {
        console.error("Error fetching about content:", error)
        return {
          heroTitle: "About The Nail Show",
          heroSubtitle: "Where passion meets artistry, and every nail tells a beautiful story",
          founderName: "Priya Sharma",
          founderImage: "/placeholder.svg?height=500&width=500&text=Founder+Photo",
          founderStory:
            "It all started in my small apartment with a simple dream - to make luxury nail art accessible to everyone.",
          missionStatement:
            "To empower every woman to express her unique style and personality through beautiful, high-quality nail art.",
          visionStatement: "To become India's most trusted and loved nail art brand.",
          values: [],
          stats: {
            customers: "1000+",
            designs: "200+",
            cities: "30+",
          },
        }
      }

      return {
        heroTitle: data.hero_title,
        heroSubtitle: data.hero_subtitle,
        founderName: data.founder_name,
        founderImage: data.founder_image,
        founderStory: data.founder_story,
        missionStatement: data.mission_statement,
        visionStatement: data.vision_statement,
        values: data.values || [],
        stats: {
          customers: data.stats_customers,
          designs: data.stats_designs,
          cities: data.stats_cities,
        },
      }
    } catch (error) {
      console.error("Error fetching about content:", error)
      return {
        heroTitle: "About The Nail Show",
        heroSubtitle: "Where passion meets artistry, and every nail tells a beautiful story",
        founderName: "Priya Sharma",
        founderImage: "/placeholder.svg?height=500&width=500&text=Founder+Photo",
        founderStory:
          "It all started in my small apartment with a simple dream - to make luxury nail art accessible to everyone.",
        missionStatement:
          "To empower every woman to express her unique style and personality through beautiful, high-quality nail art.",
        visionStatement: "To become India's most trusted and loved nail art brand.",
        values: [],
        stats: {
          customers: "1000+",
          designs: "200+",
          cities: "30+",
        },
      }
    }
  }

  async updateAboutContent(updates: Partial<AboutContent>): Promise<AboutContent> {
    try {
      const dbUpdates: any = {}

      if (updates.heroTitle) dbUpdates.hero_title = updates.heroTitle
      if (updates.heroSubtitle) dbUpdates.hero_subtitle = updates.heroSubtitle
      if (updates.founderName) dbUpdates.founder_name = updates.founderName
      if (updates.founderImage) dbUpdates.founder_image = updates.founderImage
      if (updates.founderStory) dbUpdates.founder_story = updates.founderStory
      if (updates.missionStatement) dbUpdates.mission_statement = updates.missionStatement
      if (updates.visionStatement) dbUpdates.vision_statement = updates.visionStatement
      if (updates.values) dbUpdates.values = updates.values
      if (updates.stats?.customers) dbUpdates.stats_customers = updates.stats.customers
      if (updates.stats?.designs) dbUpdates.stats_designs = updates.stats.designs
      if (updates.stats?.cities) dbUpdates.stats_cities = updates.stats.cities

      // Get the first about content record ID
      const { data: aboutData } = await supabase.from("about_content").select("id").limit(1).single()

      if (!aboutData) {
        throw new Error("No about content found")
      }

      const { data, error } = await supabase
        .from("about_content")
        .update(dbUpdates)
        .eq("id", aboutData.id)
        .select()
        .single()

      if (error) throw error

      const updatedContent = {
        heroTitle: data.hero_title,
        heroSubtitle: data.hero_subtitle,
        founderName: data.founder_name,
        founderImage: data.founder_image,
        founderStory: data.founder_story,
        missionStatement: data.mission_statement,
        visionStatement: data.vision_statement,
        values: data.values || [],
        stats: {
          customers: data.stats_customers,
          designs: data.stats_designs,
          cities: data.stats_cities,
        },
      }

      this.notifyListeners()
      return updatedContent
    } catch (error) {
      console.error("Error updating about content:", error)
      throw error
    }
  }

  // Services operations
  async getAllServices(): Promise<Service[]> {
    try {
      const { data, error } = await supabase.from("services").select("*").order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching services:", error)
        return []
      }

      return (
        data?.map((row: any) => ({
          id: row.id,
          name: row.name,
          description: row.description,
          duration: row.duration,
          price: row.price,
          category: row.category,
          features: row.features || [],
          isPopular: row.is_popular,
          isActive: row.is_active,
        })) || []
      )
    } catch (error) {
      console.error("Error fetching services:", error)
      return []
    }
  }

  async getActiveServices(): Promise<Service[]> {
    try {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching active services:", error)
        return []
      }

      return (
        data?.map((row: any) => ({
          id: row.id,
          name: row.name,
          description: row.description,
          duration: row.duration,
          price: row.price,
          category: row.category,
          features: row.features || [],
          isPopular: row.is_popular,
          isActive: row.is_active,
        })) || []
      )
    } catch (error) {
      console.error("Error fetching active services:", error)
      return []
    }
  }

  async createService(serviceData: Omit<Service, "id">): Promise<Service> {
    try {
      const dbData = {
        name: serviceData.name,
        description: serviceData.description,
        duration: serviceData.duration,
        price: serviceData.price,
        category: serviceData.category,
        features: serviceData.features,
        is_popular: serviceData.isPopular,
        is_active: serviceData.isActive,
      }

      const { data, error } = await supabase.from("services").insert([dbData]).select().single()

      if (error) throw error

      const newService = {
        id: data.id,
        name: data.name,
        description: data.description,
        duration: data.duration,
        price: data.price,
        category: data.category,
        features: data.features || [],
        isPopular: data.is_popular,
        isActive: data.is_active,
      }

      this.notifyListeners()
      return newService
    } catch (error) {
      console.error("Error creating service:", error)
      throw error
    }
  }

  async updateService(id: string, updates: Partial<Service>): Promise<Service | null> {
    try {
      const dbUpdates: any = {}

      if (updates.name) dbUpdates.name = updates.name
      if (updates.description) dbUpdates.description = updates.description
      if (updates.duration) dbUpdates.duration = updates.duration
      if (updates.price) dbUpdates.price = updates.price
      if (updates.category) dbUpdates.category = updates.category
      if (updates.features) dbUpdates.features = updates.features
      if (updates.isPopular !== undefined) dbUpdates.is_popular = updates.isPopular
      if (updates.isActive !== undefined) dbUpdates.is_active = updates.isActive

      const { data, error } = await supabase.from("services").update(dbUpdates).eq("id", id).select().single()

      if (error) throw error

      const updatedService = {
        id: data.id,
        name: data.name,
        description: data.description,
        duration: data.duration,
        price: data.price,
        category: data.category,
        features: data.features || [],
        isPopular: data.is_popular,
        isActive: data.is_active,
      }

      this.notifyListeners()
      return updatedService
    } catch (error) {
      console.error("Error updating service:", error)
      return null
    }
  }

  async deleteService(id: string): Promise<boolean> {
    try {
      const { error } = await supabase.from("services").delete().eq("id", id)

      if (error) throw error

      this.notifyListeners()
      return true
    } catch (error) {
      console.error("Error deleting service:", error)
      return false
    }
  }

  // Admin operations
  async authenticateAdmin(username: string, password: string): Promise<AdminUser | null> {
    try {
      const { data, error } = await supabase
        .from("admin_users")
        .select("*")
        .eq("username", username)
        .eq("password", password)
        .single()

      if (error) {
        console.error("Error authenticating admin:", error)
        return null
      }

      return {
        id: data.id,
        username: data.username,
        password: data.password,
      }
    } catch (error) {
      console.error("Error authenticating admin:", error)
      return null
    }
  }

  // Stats
  async getStats() {
    try {
      const [designsResult, servicesResult] = await Promise.all([
        supabase.from("nail_designs").select("*"),
        supabase.from("services").select("*"),
      ])

      const designs = designsResult.data || []
      const services = servicesResult.data || []

      const total = designs.length
      const featured = designs.filter((d: any) => d.is_featured).length
      const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
      const recent = designs.filter((d: any) => d.created_at >= oneWeekAgo).length

      const categories = {
        Bridal: designs.filter((d: any) => d.category === "Bridal").length,
        Party: designs.filter((d: any) => d.category === "Party").length,
        Everyday: designs.filter((d: any) => d.category === "Everyday").length,
      }

      return {
        total,
        featured,
        categories,
        recent,
        services: services.length,
        activeServices: services.filter((s: any) => s.is_active).length,
      }
    } catch (error) {
      console.error("Error fetching stats:", error)
      return {
        total: 0,
        featured: 0,
        categories: { Bridal: 0, Party: 0, Everyday: 0 },
        recent: 0,
        services: 0,
        activeServices: 0,
      }
    }
  }

  // Set up real-time subscriptions
  setupRealtimeSubscriptions() {
    if (typeof window === "undefined") return

    // Clean up existing channels
    this.realtimeChannels.forEach((channel) => {
      supabase.removeChannel(channel)
    })
    this.realtimeChannels = []

    // Subscribe to nail_designs changes
    const designsChannel = supabase
      .channel("nail_designs_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "nail_designs",
        },
        (payload) => {
          console.log("Nail designs changed:", payload)
          this.notifyListeners()
        },
      )
      .subscribe()

    // Subscribe to site_settings changes
    const settingsChannel = supabase
      .channel("site_settings_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "site_settings",
        },
        (payload) => {
          console.log("Site settings changed:", payload)
          this.notifyListeners()
        },
      )
      .subscribe()

    // Subscribe to about_content changes
    const aboutChannel = supabase
      .channel("about_content_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "about_content",
        },
        (payload) => {
          console.log("About content changed:", payload)
          this.notifyListeners()
        },
      )
      .subscribe()

    // Subscribe to services changes
    const servicesChannel = supabase
      .channel("services_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "services",
        },
        (payload) => {
          console.log("Services changed:", payload)
          this.notifyListeners()
        },
      )
      .subscribe()

    this.realtimeChannels = [designsChannel, settingsChannel, aboutChannel, servicesChannel]
  }

  // Clean up subscriptions
  cleanup() {
    this.realtimeChannels.forEach((channel) => {
      supabase.removeChannel(channel)
    })
    this.realtimeChannels = []
    this.listeners = []
  }
}

export const db = Database.getInstance()

// Set up real-time subscriptions when the module loads
if (typeof window !== "undefined") {
  db.setupRealtimeSubscriptions()
}
