"use client"

import { useState, useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { SearchResult, SearchSuggestion } from "@/types"

export function useGlobalSearch(query: string, type: string = "all") {
  return useQuery({
    queryKey: ["search", query, type],
    queryFn: async () => {
      if (!query) return { results: [], total: 0 }
      
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&type=${type}`)
      if (!res.ok) throw new Error("Failed to fetch search results")
      return res.json() as Promise<{ results: SearchResult[], total: number }>
    },
    enabled: query.length > 0,
    staleTime: 60000, // 1 minute
  })
}

export function useSearchSuggestions(query: string) {
  // Simple debounce implementation inside the hook
  const [debouncedQuery, setDebouncedQuery] = useState(query)
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query)
    }, 300)
    
    return () => clearTimeout(timer)
  }, [query])

  return useQuery({
    queryKey: ["searchSuggestions", debouncedQuery],
    queryFn: async () => {
      const res = await fetch(`/api/search/suggestions?q=${encodeURIComponent(debouncedQuery)}`)
      if (!res.ok) throw new Error("Failed to fetch suggestions")
      const data = await res.json()
      return data.suggestions as SearchSuggestion[]
    },
    staleTime: 300000, // 5 minutes
  })
}

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches")
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved))
      } catch (e) {
        console.error("Failed to parse recent searches", e)
      }
    }
  }, [])

  const addSearch = (query: string) => {
    if (!query.trim()) return
    
    setRecentSearches(prev => {
      const filtered = prev.filter(q => q !== query)
      const updated = [query, ...filtered].slice(0, 5)
      localStorage.setItem("recentSearches", JSON.stringify(updated))
      return updated
    })
  }

  const removeSearch = (query: string) => {
    setRecentSearches(prev => {
      const updated = prev.filter(q => q !== query)
      localStorage.setItem("recentSearches", JSON.stringify(updated))
      return updated
    })
  }

  const clearSearches = () => {
    setRecentSearches([])
    localStorage.removeItem("recentSearches")
  }

  return { recentSearches, addSearch, removeSearch, clearSearches }
}
