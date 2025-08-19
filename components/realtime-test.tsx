"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { db } from "@/lib/database"
import { Zap, CheckCircle, XCircle, RefreshCw } from "lucide-react"

export function RealtimeTest() {
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<string | null>(null)
  const [designCount, setDesignCount] = useState(0)
  const [testing, setTesting] = useState(false)

  useEffect(() => {
    // Test database connection
    testConnection()

    // Listen for real-time updates
    const handleUpdate = () => {
      setLastUpdate(new Date().toLocaleTimeString())
      loadDesignCount()
    }

    db.addListener(handleUpdate)

    return () => {
      db.removeListener(handleUpdate)
    }
  }, [])

  const testConnection = async () => {
    try {
      const designs = await db.getAllDesigns()
      setDesignCount(designs.length)
      setIsConnected(true)
    } catch (error) {
      console.error("Connection test failed:", error)
      setIsConnected(false)
    }
  }

  const loadDesignCount = async () => {
    try {
      const designs = await db.getAllDesigns()
      setDesignCount(designs.length)
    } catch (error) {
      console.error("Failed to load design count:", error)
    }
  }

  const testRealtimeUpdate = async () => {
    setTesting(true)
    try {
      // Create a test design
      await db.createDesign({
        title: `Test Design ${Date.now()}`,
        description: "This is a test design to verify real-time updates are working.",
        imageUrl: "/placeholder.svg?height=400&width=400&text=Test+Design",
        category: "Everyday",
        difficulty: "Beginner",
        timeRequired: "1 hour",
        tags: ["test", "realtime"],
        isFeatured: false,
      })
    } catch (error) {
      console.error("Failed to create test design:", error)
    } finally {
      setTesting(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Zap className="w-5 h-5" />
          <span>Real-time Test</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span>Database Connection:</span>
          <Badge className={isConnected ? "bg-green-500" : "bg-red-500"}>
            {isConnected ? (
              <>
                <CheckCircle className="w-3 h-3 mr-1" />
                Connected
              </>
            ) : (
              <>
                <XCircle className="w-3 h-3 mr-1" />
                Disconnected
              </>
            )}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span>Design Count:</span>
          <Badge variant="outline">{designCount}</Badge>
        </div>

        {lastUpdate && (
          <div className="flex items-center justify-between">
            <span>Last Update:</span>
            <Badge variant="outline" className="text-green-600">
              {lastUpdate}
            </Badge>
          </div>
        )}

        <div className="space-y-2">
          <Button onClick={testConnection} variant="outline" className="w-full bg-transparent" disabled={testing}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Test Connection
          </Button>

          <Button onClick={testRealtimeUpdate} className="w-full" disabled={testing || !isConnected}>
            {testing ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Testing...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Test Real-time Update
              </>
            )}
          </Button>
        </div>

        <div className="text-xs text-gray-500 mt-4">
          <p>
            This component tests the database connection and real-time updates. Click "Test Real-time Update" to create
            a test design and verify that the design count updates automatically.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
