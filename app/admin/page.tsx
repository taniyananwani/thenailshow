"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { db, type NailDesign, type SiteSettings, type AboutContent, type Service } from "@/lib/database"
import { RealtimeTest } from "@/components/realtime-test"
import {
  Plus,
  Edit,
  Trash2,
  Star,
  Crown,
  Search,
  BarChart3,
  TrendingUp,
  Eye,
  EyeOff,
  LogOut,
  Settings,
  Home,
  Info,
  Phone,
  Calendar,
  Sparkles,
  Zap,
} from "lucide-react"
import Link from "next/link"

interface AdminStats {
  total: number
  featured: number
  categories: {
    Bridal: number
    Party: number
    Everyday: number
  }
  recent: number
  services: number
  activeServices: number
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [activeTab, setActiveTab] = useState("designs")

  // Designs state
  const [designs, setDesigns] = useState<NailDesign[]>([])
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingDesign, setEditingDesign] = useState<NailDesign | null>(null)

  // Site Settings state
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null)
  const [aboutContent, setAboutContent] = useState<AboutContent | null>(null)
  const [services, setServices] = useState<Service[]>([])
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [isServiceDialogOpen, setIsServiceDialogOpen] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    category: "Everyday" as "Bridal" | "Party" | "Everyday",
    price: "",
    difficulty: "Beginner" as "Beginner" | "Intermediate" | "Advanced",
    timeRequired: "",
    tags: "",
    isFeatured: false,
  })

  const [serviceFormData, setServiceFormData] = useState({
    name: "",
    description: "",
    duration: "",
    price: "",
    category: "Basic" as "Basic" | "Premium" | "Luxury",
    features: "",
    isPopular: false,
    isActive: true,
  })

  const { toast } = useToast()

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData()
    }
  }, [isAuthenticated])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username === "admin" && password === "thenailshow2024") {
      setIsAuthenticated(true)
      toast({
        title: "Login Successful",
        description: "Welcome to The Nail Show Admin Dashboard",
      })
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid username or password",
        variant: "destructive",
      })
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUsername("")
    setPassword("")
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
    })
  }

  const loadAllData = async () => {
    setLoading(true)
    try {
      const [allDesigns, statsData, settings, about, allServices] = await Promise.all([
        db.getAllDesigns(),
        db.getStats(),
        db.getSiteSettings(),
        db.getAboutContent(),
        db.getAllServices(),
      ])
      setDesigns(allDesigns)
      setStats(statsData)
      setSiteSettings(settings)
      setAboutContent(about)
      setServices(allServices)
    } catch (error) {
      console.error("Error loading data:", error)
      toast({
        title: "Error",
        description: "Failed to load data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  // Design operations
  const handleCreateDesign = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const newDesign = await db.createDesign({
        ...formData,
        tags: formData.tags.split(",").map((tag) => tag.trim()),
      })
      setDesigns([newDesign, ...designs])
      setIsCreateDialogOpen(false)
      resetForm()
      toast({
        title: "Success",
        description: "Design created successfully",
      })
      loadAllData()
    } catch (error) {
      console.error("Error creating design:", error)
      toast({
        title: "Error",
        description: "Failed to create design",
        variant: "destructive",
      })
    }
  }

  const handleUpdateDesign = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingDesign) return

    try {
      const updatedDesign = await db.updateDesign(editingDesign.id, {
        ...formData,
        tags: formData.tags.split(",").map((tag) => tag.trim()),
      })
      if (updatedDesign) {
        setDesigns(designs.map((d) => (d.id === editingDesign.id ? updatedDesign : d)))
        setEditingDesign(null)
        resetForm()
        toast({
          title: "Success",
          description: "Design updated successfully",
        })
        loadAllData()
      }
    } catch (error) {
      console.error("Error updating design:", error)
      toast({
        title: "Error",
        description: "Failed to update design",
        variant: "destructive",
      })
    }
  }

  const handleDeleteDesign = async (id: string) => {
    try {
      const success = await db.deleteDesign(id)
      if (success) {
        setDesigns(designs.filter((d) => d.id !== id))
        toast({
          title: "Success",
          description: "Design deleted successfully",
        })
        loadAllData()
      }
    } catch (error) {
      console.error("Error deleting design:", error)
      toast({
        title: "Error",
        description: "Failed to delete design",
        variant: "destructive",
      })
    }
  }

  const handleToggleFeatured = async (id: string) => {
    try {
      const updatedDesign = await db.toggleFeatured(id)
      if (updatedDesign) {
        setDesigns(designs.map((d) => (d.id === id ? updatedDesign : d)))
        toast({
          title: "Success",
          description: `Design ${updatedDesign.isFeatured ? "featured" : "unfeatured"} successfully`,
        })
        loadAllData()
      }
    } catch (error) {
      console.error("Error toggling featured:", error)
      toast({
        title: "Error",
        description: "Failed to update featured status",
        variant: "destructive",
      })
    }
  }

  // Site Settings operations
  const handleUpdateSiteSettings = async (updates: Partial<SiteSettings>) => {
    try {
      const updatedSettings = await db.updateSiteSettings(updates)
      setSiteSettings(updatedSettings)
      toast({
        title: "Success",
        description: "Site settings updated successfully",
      })
    } catch (error) {
      console.error("Error updating site settings:", error)
      toast({
        title: "Error",
        description: "Failed to update site settings",
        variant: "destructive",
      })
    }
  }

  const handleUpdateAboutContent = async (updates: Partial<AboutContent>) => {
    try {
      const updatedContent = await db.updateAboutContent(updates)
      setAboutContent(updatedContent)
      toast({
        title: "Success",
        description: "About content updated successfully",
      })
    } catch (error) {
      console.error("Error updating about content:", error)
      toast({
        title: "Error",
        description: "Failed to update about content",
        variant: "destructive",
      })
    }
  }

  // Service operations
  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const newService = await db.createService({
        ...serviceFormData,
        features: serviceFormData.features.split(",").map((feature) => feature.trim()),
      })
      setServices([...services, newService])
      setIsServiceDialogOpen(false)
      resetServiceForm()
      toast({
        title: "Success",
        description: "Service created successfully",
      })
      loadAllData()
    } catch (error) {
      console.error("Error creating service:", error)
      toast({
        title: "Error",
        description: "Failed to create service",
        variant: "destructive",
      })
    }
  }

  const handleUpdateService = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingService) return

    try {
      const updatedService = await db.updateService(editingService.id, {
        ...serviceFormData,
        features: serviceFormData.features.split(",").map((feature) => feature.trim()),
      })
      if (updatedService) {
        setServices(services.map((s) => (s.id === editingService.id ? updatedService : s)))
        setEditingService(null)
        resetServiceForm()
        toast({
          title: "Success",
          description: "Service updated successfully",
        })
        loadAllData()
      }
    } catch (error) {
      console.error("Error updating service:", error)
      toast({
        title: "Error",
        description: "Failed to update service",
        variant: "destructive",
      })
    }
  }

  const handleDeleteService = async (id: string) => {
    try {
      const success = await db.deleteService(id)
      if (success) {
        setServices(services.filter((s) => s.id !== id))
        toast({
          title: "Success",
          description: "Service deleted successfully",
        })
        loadAllData()
      }
    } catch (error) {
      console.error("Error deleting service:", error)
      toast({
        title: "Error",
        description: "Failed to delete service",
        variant: "destructive",
      })
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      imageUrl: "",
      category: "Everyday",
      price: "",
      difficulty: "Beginner",
      timeRequired: "",
      tags: "",
      isFeatured: false,
    })
  }

  const resetServiceForm = () => {
    setServiceFormData({
      name: "",
      description: "",
      duration: "",
      price: "",
      category: "Basic",
      features: "",
      isPopular: false,
      isActive: true,
    })
  }

  const openEditDialog = (design: NailDesign) => {
    setEditingDesign(design)
    setFormData({
      title: design.title,
      description: design.description,
      imageUrl: design.imageUrl,
      category: design.category,
      price: design.price || "",
      difficulty: design.difficulty,
      timeRequired: design.timeRequired,
      tags: design.tags.join(", "),
      isFeatured: design.isFeatured,
    })
  }

  const openEditServiceDialog = (service: Service) => {
    setEditingService(service)
    setServiceFormData({
      name: service.name,
      description: service.description,
      duration: service.duration,
      price: service.price,
      category: service.category,
      features: service.features.join(", "),
      isPopular: service.isPopular,
      isActive: service.isActive,
    })
  }

  const filteredDesigns = designs.filter((design) => {
    const matchesSearch =
      design.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      design.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      design.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || design.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-rose-900">Admin Login</CardTitle>
            <p className="text-rose-600">Access The Nail Show Dashboard</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700"
              >
                Login
              </Button>
            </form>
            <div className="mt-4 text-center">
              <Link href="/" className="text-rose-600 hover:text-rose-800 text-sm">
                ← Back to Website
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-rose-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-rose-900">The Nail Show</h1>
                <p className="text-sm text-rose-600">Admin Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-rose-300 text-rose-700 hover:bg-rose-50 bg-transparent"
                >
                  <Home className="w-4 h-4 mr-2" />
                  View Website
                </Button>
              </Link>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="border-rose-300 text-rose-700 hover:bg-rose-50 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-rose-600">Total Designs</p>
                    <p className="text-3xl font-bold text-rose-900">{stats.total}</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-rose-600">Featured</p>
                    <p className="text-3xl font-bold text-rose-900">{stats.featured}</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-rose-600">Services</p>
                    <p className="text-3xl font-bold text-rose-900">{stats.services}</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-rose-600">Recent</p>
                    <p className="text-3xl font-bold text-rose-900">{stats.recent}</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white/90 backdrop-blur-sm">
            <TabsTrigger value="designs" className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>Designs</span>
            </TabsTrigger>
            <TabsTrigger value="services" className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Services</span>
            </TabsTrigger>
            <TabsTrigger value="about" className="flex items-center space-x-2">
              <Info className="w-4 h-4" />
              <span>About</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>Contact</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </TabsTrigger>
            <TabsTrigger value="test" className="flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span>Test</span>
            </TabsTrigger>
          </TabsList>

          {/* Designs Tab */}
          <TabsContent value="designs" className="space-y-6">
            {/* Controls */}
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="flex flex-col md:flex-row gap-4 flex-1">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-rose-400 w-4 h-4" />
                      <Input
                        placeholder="Search designs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 border-rose-200 focus:border-rose-400"
                      />
                    </div>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="px-3 py-2 border border-rose-200 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400"
                    >
                      <option value="all">All Categories</option>
                      <option value="Bridal">Bridal</option>
                      <option value="Party">Party</option>
                      <option value="Everyday">Everyday</option>
                    </select>
                  </div>
                  <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Design
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Create New Design</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleCreateDesign} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="title">Title</Label>
                            <Input
                              id="title"
                              value={formData.title}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="category">Category</Label>
                            <select
                              id="category"
                              value={formData.category}
                              onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-400"
                              required
                            >
                              <option value="Everyday">Everyday</option>
                              <option value="Party">Party</option>
                              <option value="Bridal">Bridal</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="price">Price</Label>
                            <Input
                              id="price"
                              value={formData.price}
                              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                              placeholder="₹1,500"
                            />
                          </div>
                          <div>
                            <Label htmlFor="timeRequired">Time Required</Label>
                            <Input
                              id="timeRequired"
                              value={formData.timeRequired}
                              onChange={(e) => setFormData({ ...formData, timeRequired: e.target.value })}
                              placeholder="2-3 hours"
                              required
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="difficulty">Difficulty</Label>
                            <select
                              id="difficulty"
                              value={formData.difficulty}
                              onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as any })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-400"
                              required
                            >
                              <option value="Beginner">Beginner</option>
                              <option value="Intermediate">Intermediate</option>
                              <option value="Advanced">Advanced</option>
                            </select>
                          </div>
                          <div>
                            <Label htmlFor="imageUrl">Image URL</Label>
                            <Input
                              id="imageUrl"
                              value={formData.imageUrl}
                              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                              placeholder="https://example.com/image.jpg"
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="tags">Tags (comma-separated)</Label>
                          <Input
                            id="tags"
                            value={formData.tags}
                            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                            placeholder="elegant, bridal, rose gold"
                            required
                          />
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch
                            id="featured"
                            checked={formData.isFeatured}
                            onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
                          />
                          <Label htmlFor="featured">Featured Design</Label>
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700"
                          >
                            Create Design
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            {/* Designs Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
                    <div className="h-48 bg-gradient-to-br from-rose-100 to-pink-100 animate-pulse"></div>
                    <CardContent className="p-4">
                      <div className="h-4 bg-rose-100 rounded animate-pulse mb-2"></div>
                      <div className="h-3 bg-rose-200 rounded animate-pulse"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDesigns.map((design) => (
                  <Card
                    key={design.id}
                    className="bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="relative h-48 bg-gradient-to-br from-rose-100 to-pink-100 overflow-hidden">
                      <img
                        src={design.imageUrl || "/placeholder.svg"}
                        alt={design.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <Badge className={`${design.isFeatured ? "bg-amber-500" : "bg-gray-500"} text-white`}>
                          {design.isFeatured ? (
                            <>
                              <Crown className="w-3 h-3 mr-1" />
                              Featured
                            </>
                          ) : (
                            "Regular"
                          )}
                        </Badge>
                      </div>
                      <div className="absolute top-2 right-2">
                        <Badge
                          className={`${
                            design.difficulty === "Beginner"
                              ? "bg-green-100 text-green-700"
                              : design.difficulty === "Intermediate"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {design.difficulty}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="border-rose-300 text-rose-600">
                          {design.category}
                        </Badge>
                        {design.price && <span className="font-bold text-rose-900">{design.price}</span>}
                      </div>
                      <h3 className="font-bold text-rose-900 mb-2 line-clamp-1">{design.title}</h3>
                      <p className="text-rose-600 text-sm mb-3 line-clamp-2">{design.description}</p>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-rose-500">{design.timeRequired}</span>
                        <div className="flex flex-wrap gap-1">
                          {design.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs border-rose-200 text-rose-500">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleToggleFeatured(design.id)}
                          className="border-amber-300 text-amber-600 hover:bg-amber-50"
                        >
                          {design.isFeatured ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline" onClick={() => openEditDialog(design)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Edit Design</DialogTitle>
                              </DialogHeader>
                              <form onSubmit={handleUpdateDesign} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div>
                                    <Label htmlFor="edit-title">Title</Label>
                                    <Input
                                      id="edit-title"
                                      value={formData.title}
                                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                      required
                                    />
                                  </div>
                                  <div>
                                    <Label htmlFor="edit-category">Category</Label>
                                    <select
                                      id="edit-category"
                                      value={formData.category}
                                      onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-400"
                                      required
                                    >
                                      <option value="Everyday">Everyday</option>
                                      <option value="Party">Party</option>
                                      <option value="Bridal">Bridal</option>
                                    </select>
                                  </div>
                                </div>
                                <div>
                                  <Label htmlFor="edit-description">Description</Label>
                                  <Textarea
                                    id="edit-description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                  />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div>
                                    <Label htmlFor="edit-price">Price</Label>
                                    <Input
                                      id="edit-price"
                                      value={formData.price}
                                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                      placeholder="₹1,500"
                                    />
                                  </div>
                                  <div>
                                    <Label htmlFor="edit-timeRequired">Time Required</Label>
                                    <Input
                                      id="edit-timeRequired"
                                      value={formData.timeRequired}
                                      onChange={(e) => setFormData({ ...formData, timeRequired: e.target.value })}
                                      placeholder="2-3 hours"
                                      required
                                    />
                                  </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div>
                                    <Label htmlFor="edit-difficulty">Difficulty</Label>
                                    <select
                                      id="edit-difficulty"
                                      value={formData.difficulty}
                                      onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as any })}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-400"
                                      required
                                    >
                                      <option value="Beginner">Beginner</option>
                                      <option value="Intermediate">Intermediate</option>
                                      <option value="Advanced">Advanced</option>
                                    </select>
                                  </div>
                                  <div>
                                    <Label htmlFor="edit-imageUrl">Image URL</Label>
                                    <Input
                                      id="edit-imageUrl"
                                      value={formData.imageUrl}
                                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                                      placeholder="https://example.com/image.jpg"
                                    />
                                  </div>
                                </div>
                                <div>
                                  <Label htmlFor="edit-tags">Tags (comma-separated)</Label>
                                  <Input
                                    id="edit-tags"
                                    value={formData.tags}
                                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                    placeholder="elegant, bridal, rose gold"
                                    required
                                  />
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Switch
                                    id="edit-featured"
                                    checked={formData.isFeatured}
                                    onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
                                  />
                                  <Label htmlFor="edit-featured">Featured Design</Label>
                                </div>
                                <div className="flex justify-end space-x-2">
                                  <Button type="button" variant="outline" onClick={() => setEditingDesign(null)}>
                                    Cancel
                                  </Button>
                                  <Button
                                    type="submit"
                                    className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700"
                                  >
                                    Update Design
                                  </Button>
                                </div>
                              </form>
                            </DialogContent>
                          </Dialog>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Design</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete "{design.title}"? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteDesign(design.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl font-bold text-rose-900">Manage Services</CardTitle>
                  <Dialog open={isServiceDialogOpen} onOpenChange={setIsServiceDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Service
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>{editingService ? "Edit Service" : "Create New Service"}</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={editingService ? handleUpdateService : handleCreateService} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="service-name">Service Name</Label>
                            <Input
                              id="service-name"
                              value={serviceFormData.name}
                              onChange={(e) => setServiceFormData({ ...serviceFormData, name: e.target.value })}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="service-category">Category</Label>
                            <select
                              id="service-category"
                              value={serviceFormData.category}
                              onChange={(e) =>
                                setServiceFormData({ ...serviceFormData, category: e.target.value as any })
                              }
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-400"
                              required
                            >
                              <option value="Basic">Basic</option>
                              <option value="Premium">Premium</option>
                              <option value="Luxury">Luxury</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="service-description">Description</Label>
                          <Textarea
                            id="service-description"
                            value={serviceFormData.description}
                            onChange={(e) => setServiceFormData({ ...serviceFormData, description: e.target.value })}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="service-duration">Duration</Label>
                            <Input
                              id="service-duration"
                              value={serviceFormData.duration}
                              onChange={(e) => setServiceFormData({ ...serviceFormData, duration: e.target.value })}
                              placeholder="2 hours"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="service-price">Price</Label>
                            <Input
                              id="service-price"
                              value={serviceFormData.price}
                              onChange={(e) => setServiceFormData({ ...serviceFormData, price: e.target.value })}
                              placeholder="₹2,999"
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="service-features">Features (comma-separated)</Label>
                          <Textarea
                            id="service-features"
                            value={serviceFormData.features}
                            onChange={(e) => setServiceFormData({ ...serviceFormData, features: e.target.value })}
                            placeholder="Custom design consultation, Hand-painted details, Premium materials"
                            required
                          />
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="service-popular"
                              checked={serviceFormData.isPopular}
                              onCheckedChange={(checked) =>
                                setServiceFormData({ ...serviceFormData, isPopular: checked })
                              }
                            />
                            <Label htmlFor="service-popular">Popular Service</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="service-active"
                              checked={serviceFormData.isActive}
                              onCheckedChange={(checked) =>
                                setServiceFormData({ ...serviceFormData, isActive: checked })
                              }
                            />
                            <Label htmlFor="service-active">Active</Label>
                          </div>
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                              setIsServiceDialogOpen(false)
                              setEditingService(null)
                              resetServiceForm()
                            }}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700"
                          >
                            {editingService ? "Update Service" : "Create Service"}
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {services.map((service) => (
                    <Card key={service.id} className="border-2 border-rose-100 hover:border-rose-300 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <Badge
                            className={`${
                              service.category === "Basic"
                                ? "bg-blue-100 text-blue-700"
                                : service.category === "Premium"
                                  ? "bg-purple-100 text-purple-700"
                                  : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {service.category}
                          </Badge>
                          <div className="flex items-center space-x-1">
                            {service.isPopular && (
                              <Badge className="bg-orange-100 text-orange-700">
                                <Star className="w-3 h-3 mr-1" />
                                Popular
                              </Badge>
                            )}
                            {!service.isActive && (
                              <Badge variant="outline" className="border-gray-300 text-gray-500">
                                Inactive
                              </Badge>
                            )}
                          </div>
                        </div>
                        <h3 className="font-bold text-rose-900 mb-2">{service.name}</h3>
                        <p className="text-rose-600 text-sm mb-3 line-clamp-2">{service.description}</p>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-lg font-bold text-rose-900">{service.price}</span>
                          <span className="text-sm text-rose-500">{service.duration}</span>
                        </div>
                        <div className="mb-4">
                          <p className="text-xs text-rose-500 mb-1">Features:</p>
                          <div className="flex flex-wrap gap-1">
                            {service.features.slice(0, 2).map((feature, index) => (
                              <Badge key={index} variant="outline" className="text-xs border-rose-200 text-rose-500">
                                {feature}
                              </Badge>
                            ))}
                            {service.features.length > 2 && (
                              <Badge variant="outline" className="text-xs border-rose-200 text-rose-500">
                                +{service.features.length - 2} more
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              openEditServiceDialog(service)
                              setIsServiceDialogOpen(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Service</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete "{service.name}"? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteService(service.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about" className="space-y-6">
            {aboutContent && (
              <div className="space-y-6">
                <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-rose-900">About Page Content</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="hero-title">Hero Title</Label>
                        <Input
                          id="hero-title"
                          value={aboutContent.heroTitle}
                          onChange={(e) => handleUpdateAboutContent({ heroTitle: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="hero-subtitle">Hero Subtitle</Label>
                        <Input
                          id="hero-subtitle"
                          value={aboutContent.heroSubtitle}
                          onChange={(e) => handleUpdateAboutContent({ heroSubtitle: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="founder-name">Founder Name</Label>
                        <Input
                          id="founder-name"
                          value={aboutContent.founderName}
                          onChange={(e) => handleUpdateAboutContent({ founderName: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="founder-image">Founder Image URL</Label>
                        <Input
                          id="founder-image"
                          value={aboutContent.founderImage}
                          onChange={(e) => handleUpdateAboutContent({ founderImage: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="founder-story">Founder Story</Label>
                      <Textarea
                        id="founder-story"
                        value={aboutContent.founderStory}
                        onChange={(e) => handleUpdateAboutContent({ founderStory: e.target.value })}
                        rows={4}
                      />
                    </div>

                    <div>
                      <Label htmlFor="mission-statement">Mission Statement</Label>
                      <Textarea
                        id="mission-statement"
                        value={aboutContent.missionStatement}
                        onChange={(e) => handleUpdateAboutContent({ missionStatement: e.target.value })}
                        rows={3}
                      />
                    </div>

                    <div>
                      <Label htmlFor="vision-statement">Vision Statement</Label>
                      <Textarea
                        id="vision-statement"
                        value={aboutContent.visionStatement}
                        onChange={(e) => handleUpdateAboutContent({ visionStatement: e.target.value })}
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="stat-customers">Customers</Label>
                        <Input
                          id="stat-customers"
                          value={aboutContent.stats.customers}
                          onChange={(e) =>
                            handleUpdateAboutContent({
                              stats: { ...aboutContent.stats, customers: e.target.value },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="stat-designs">Designs</Label>
                        <Input
                          id="stat-designs"
                          value={aboutContent.stats.designs}
                          onChange={(e) =>
                            handleUpdateAboutContent({
                              stats: { ...aboutContent.stats, designs: e.target.value },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="stat-cities">Cities</Label>
                        <Input
                          id="stat-cities"
                          value={aboutContent.stats.cities}
                          onChange={(e) =>
                            handleUpdateAboutContent({
                              stats: { ...aboutContent.stats, cities: e.target.value },
                            })
                          }
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-6">
            {siteSettings && (
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-rose-900">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contact-email">Contact Email</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        value={siteSettings.contactEmail}
                        onChange={(e) => handleUpdateSiteSettings({ contactEmail: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-phone">Contact Phone</Label>
                      <Input
                        id="contact-phone"
                        value={siteSettings.contactPhone}
                        onChange={(e) => handleUpdateSiteSettings({ contactPhone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="whatsapp-number">WhatsApp Number</Label>
                      <Input
                        id="whatsapp-number"
                        value={siteSettings.whatsappNumber}
                        onChange={(e) => handleUpdateSiteSettings({ whatsappNumber: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={siteSettings.address}
                        onChange={(e) => handleUpdateSiteSettings({ address: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-rose-900">Business Hours</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="weekdays">Weekdays</Label>
                        <Input
                          id="weekdays"
                          value={siteSettings.businessHours.weekdays}
                          onChange={(e) =>
                            handleUpdateSiteSettings({
                              businessHours: { ...siteSettings.businessHours, weekdays: e.target.value },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="saturday">Saturday</Label>
                        <Input
                          id="saturday"
                          value={siteSettings.businessHours.saturday}
                          onChange={(e) =>
                            handleUpdateSiteSettings({
                              businessHours: { ...siteSettings.businessHours, saturday: e.target.value },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="sunday">Sunday</Label>
                        <Input
                          id="sunday"
                          value={siteSettings.businessHours.sunday}
                          onChange={(e) =>
                            handleUpdateSiteSettings({
                              businessHours: { ...siteSettings.businessHours, sunday: e.target.value },
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-rose-900">Social Media</h3>
                    <div>
                      <Label htmlFor="instagram">Instagram URL</Label>
                      <Input
                        id="instagram"
                        value={siteSettings.socialMedia.instagram}
                        onChange={(e) =>
                          handleUpdateSiteSettings({
                            socialMedia: { ...siteSettings.socialMedia, instagram: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            {siteSettings && (
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-rose-900">Site Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="site-name">Site Name</Label>
                      <Input
                        id="site-name"
                        value={siteSettings.siteName}
                        onChange={(e) => handleUpdateSiteSettings({ siteName: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="tagline">Tagline</Label>
                      <Input
                        id="tagline"
                        value={siteSettings.tagline}
                        onChange={(e) => handleUpdateSiteSettings({ tagline: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Site Description</Label>
                    <Textarea
                      id="description"
                      value={siteSettings.description}
                      onChange={(e) => handleUpdateSiteSettings({ description: e.target.value })}
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="logo">Logo URL</Label>
                    <Input
                      id="logo"
                      value={siteSettings.logo}
                      onChange={(e) => handleUpdateSiteSettings({ logo: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="footer-text">Footer Text</Label>
                    <Textarea
                      id="footer-text"
                      value={siteSettings.footerText}
                      onChange={(e) => handleUpdateSiteSettings({ footerText: e.target.value })}
                      rows={2}
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Test Tab */}
          <TabsContent value="test" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-rose-900">Real-time Testing</CardTitle>
                <p className="text-rose-600">Test database connectivity and real-time updates functionality</p>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center">
                  <RealtimeTest />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
