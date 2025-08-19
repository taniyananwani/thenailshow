"use client"

import { useState, useEffect } from "react"
import { db } from "@/lib/database"

export function useRealtimeData<T>(fetchFunction: () => Promise<T>, initialData: T) {
  const [data, setData] = useState<T>(initialData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await fetchFunction()
      setData(result)
    } catch (err) {
      console.error("Error loading data:", err)
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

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

  return { data, loading, error, refetch: loadData }
}
