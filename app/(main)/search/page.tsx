"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import { Search, MapPin, Briefcase, Users, FileText, Loader2, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useGlobalSearch } from "@/hooks/use-search"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""
  const [query, setQuery] = useState(initialQuery)
  const [activeTab, setActiveTab] = useState("all")

  // Update query when URL changes
  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery)
    }
  }, [initialQuery])

  const { data, isLoading } = useGlobalSearch(query, activeTab)
  const results = data?.results || []

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Using Next.js 13+ router isn't available outside components, 
    // so we just rely on state for now in this mock
  }

  const personaResults = results.filter(r => r.type === "persona")
  const jobResults = results.filter(r => r.type === "job")
  const companyResults = results.filter(r => r.type === "company")

  const renderResults = (items: typeof results) => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin mb-4" />
          <p>กำลังค้นหา...</p>
        </div>
      )
    }

    if (items.length === 0 && query) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
          <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Search className="h-8 w-8 opacity-40" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-1">ไม่พบผลลัพธ์</h3>
          <p className="max-w-md mx-auto">
            ไม่พบข้อมูลที่ตรงกับ &quot;{query}&quot; ลองใช้คำค้นหาอื่นที่กว้างขึ้น หรือค้นหาด้วยทักษะและตำแหน่งงาน
          </p>
        </div>
      )
    }

    if (!query) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
          <Search className="h-12 w-12 opacity-20 mb-4" />
          <p>พิมพ์คำค้นหาเพื่อเริ่มต้น</p>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <div className="flex flex-col sm:flex-row">
              <div className="p-6 flex-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  {item.type === "persona" && <Users className="h-4 w-4" />}
                  {item.type === "job" && <Briefcase className="h-4 w-4" />}
                  {item.type === "company" && <MapPin className="h-4 w-4" />}
                  {item.type === "post" && <FileText className="h-4 w-4" />}
                  <span className="capitalize">{item.type}</span>
                  {item.score && (
                    <span className="ml-auto bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full dark:bg-green-900 dark:text-green-100">
                      {(item.score * 100).toFixed(0)}% Match
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="font-medium text-muted-foreground mb-2">{item.subtitle}</p>
                <p className="text-sm line-clamp-2">{item.description}</p>
              </div>
              <div className="bg-muted/30 p-6 flex items-center justify-center sm:w-48 sm:border-l">
                <Button variant="outline" className="w-full">
                  ดูรายละเอียด
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="container max-w-5xl mx-auto py-8 px-4 md:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-6">ค้นหาข้อมูล</h1>
        <form onSubmit={handleSearch} className="flex gap-2 max-w-2xl">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              type="text" 
              placeholder="ค้นหาทักษะ, งาน, บริษัท..." 
              className="pl-10 h-12 text-base"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button type="submit" className="h-12 px-8">ค้นหา</Button>
        </form>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6 w-full justify-start overflow-x-auto border-b rounded-none bg-transparent p-0 h-auto">
          <TabsTrigger 
            value="all" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            ทั้งหมด
          </TabsTrigger>
          <TabsTrigger 
            value="persona"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            ทาเลนต์ (Talent)
          </TabsTrigger>
          <TabsTrigger 
            value="job"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            งาน (Jobs)
          </TabsTrigger>
          <TabsTrigger 
            value="company"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
          >
            บริษัท (Companies)
          </TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1 space-y-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">ตัวกรอง</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p className="text-muted-foreground text-center py-4">
                  ฟีเจอร์นี้อยู่ระหว่างการพัฒนา
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="md:col-span-3">
            <TabsContent value="all" className="mt-0">
              <div className="mb-4 text-sm text-muted-foreground">
                {query && !isLoading ? `พบ ${results.length} รายการสำหรับ "${query}"` : null}
              </div>
              {renderResults(results)}
            </TabsContent>
            
            <TabsContent value="persona" className="mt-0">
              <div className="mb-4 text-sm text-muted-foreground">
                {query && !isLoading ? `พบ ${personaResults.length} ทาเลนต์สำหรับ "${query}"` : null}
              </div>
              {renderResults(personaResults)}
            </TabsContent>
            
            <TabsContent value="job" className="mt-0">
              <div className="mb-4 text-sm text-muted-foreground">
                {query && !isLoading ? `พบ ${jobResults.length} ตำแหน่งงานสำหรับ "${query}"` : null}
              </div>
              {renderResults(jobResults)}
            </TabsContent>
            
            <TabsContent value="company" className="mt-0">
              <div className="mb-4 text-sm text-muted-foreground">
                {query && !isLoading ? `พบ ${companyResults.length} บริษัทสำหรับ "${query}"` : null}
              </div>
              {renderResults(companyResults)}
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  )
}
