"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Search, Loader2, Clock, X } from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useSearchSuggestions, useRecentSearches } from "@/hooks/use-search"
import { SearchSuggestion } from "@/types"

export function GlobalSearchBar() {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  
  const { data: suggestions, isLoading } = useSearchSuggestions(query)
  const { recentSearches, addSearch, removeSearch } = useRecentSearches()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false)
    command()
  }, [])

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return
    addSearch(searchQuery)
    runCommand(() => router.push(`/search?q=${encodeURIComponent(searchQuery)}`))
  }

  // Group suggestions by type
  const skills = suggestions?.filter((s: SearchSuggestion) => s.type === "skill") || []
  const jobs = suggestions?.filter((s: SearchSuggestion) => s.type === "job") || []
  const companies = suggestions?.filter((s: SearchSuggestion) => s.type === "company") || []

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-full justify-start rounded-[0.5rem] bg-background text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64"
        onClick={() => setOpen(true)}
      >
        <span className="hidden lg:inline-flex">ค้นหา ทักษะ, งาน, บริษัท...</span>
        <span className="inline-flex lg:hidden">ค้นหา...</span>
        <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.3rem] hidden h-6 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput 
          placeholder="ค้นหา ทักษะ, ตำแหน่งงาน, หรือบริษัท..." 
          value={query}
          onValueChange={setQuery}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter' && query) {
              handleSearch(query)
            }
          }}
        />
        <CommandList>
          {isLoading ? (
            <div className="flex items-center justify-center p-6">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <CommandEmpty>ไม่พบผลลัพธ์ที่ค้นหา</CommandEmpty>
          )}

          {!query && recentSearches.length > 0 && (
            <CommandGroup heading="ค้นหาล่าสุด">
              {recentSearches.map((search: string) => (
                <CommandItem
                  key={search}
                  value={search}
                  onSelect={() => handleSearch(search)}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                    <span>{search}</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6 rounded-full"
                    onClick={(e: React.MouseEvent) => {
                      e.stopPropagation()
                      removeSearch(search)
                    }}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {query && (
            <CommandGroup heading="ค้นหา">
              <CommandItem onSelect={() => handleSearch(query)}>
                <Search className="mr-2 h-4 w-4" />
                ค้นหา &quot;{query}&quot;
              </CommandItem>
            </CommandGroup>
          )}

          {skills.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="ทักษะ (Skills)">
                {skills.map((skill: SearchSuggestion) => (
                  <CommandItem
                    key={skill.text}
                    value={skill.text}
                    onSelect={() => handleSearch(skill.text)}
                  >
                    <Badge variant="secondary" className="mr-2">{skill.text}</Badge>
                    ค้นหาคนที่มีทักษะนี้
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          {jobs.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="ตำแหน่งงาน (Jobs)">
                {jobs.map((job: SearchSuggestion) => (
                  <CommandItem
                    key={job.text}
                    value={job.text}
                    onSelect={() => handleSearch(job.text)}
                  >
                    <Search className="mr-2 h-4 w-4 text-muted-foreground" />
                    {job.text}
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          {companies.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="บริษัท (Companies)">
                {companies.map((company: SearchSuggestion) => (
                  <CommandItem
                    key={company.text}
                    value={company.text}
                    onSelect={() => handleSearch(company.text)}
                  >
                    <Search className="mr-2 h-4 w-4 text-muted-foreground" />
                    {company.text}
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}
        </CommandList>
      </CommandDialog>
    </>
  )
}
