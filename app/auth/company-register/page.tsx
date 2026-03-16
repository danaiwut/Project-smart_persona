"use client"

import type React from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Sparkles, Building2, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function CompanyRegisterPage() {
  const [companyName, setCompanyName] = useState("")
  const [slug, setSlug] = useState("")
  const [description, setDescription] = useState("")
  const [industry, setIndustry] = useState("")
  const [size, setSize] = useState("")
  const [website, setWebsite] = useState("")
  const [location, setLocation] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleSlugChange = (name: string) => {
    setCompanyName(name)
    setSlug(name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    const supabase = createClient()
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error("Not authenticated")

      const { error } = await supabase.from("companies").insert({
        user_id: user.id,
        name: companyName,
        slug,
        description,
        industry,
        size: size || null,
        website: website || null,
        location: location || null,
        is_verified: false,
      })
      if (error) throw error

      await supabase.from("profiles").update({ role: "company" }).eq("id", user.id)

      setSuccess(true)
      setTimeout(() => router.push("/company"), 2000)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to register company")
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center p-6 bg-[#faf8f5]">
        <Card className="w-full max-w-md border border-[#e6d5c5] shadow-lg bg-white text-center">
          <CardContent className="pt-8 pb-8 space-y-4">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-[#382418]">Company Registered!</h2>
            <p className="text-sm text-[#8a6c57]">
              Your company profile has been created. Our team will review your verification request shortly.
            </p>
            <p className="text-xs text-[#8a6c57]">Redirecting to company dashboard...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-6 bg-[#faf8f5]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-[400px] w-[400px] rounded-full bg-[#8B5A2B]/8 blur-3xl" />
      </div>

      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold text-[#382418]">
            <Sparkles className="h-6 w-6 text-[#8B5A2B]" />
            Smart Persona
          </Link>
          <p className="text-sm text-[#8a6c57] mt-2">For Business</p>
        </div>

        <Card className="border border-[#e6d5c5] shadow-lg bg-white">
          <CardHeader className="space-y-3 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#8B5A2B]/10">
              <Building2 className="h-7 w-7 text-[#8B5A2B]" />
            </div>
            <CardTitle className="text-2xl font-bold text-[#382418]">Register Your Company</CardTitle>
            <CardDescription className="text-[#8a6c57]">
              Set up your company profile to start posting jobs and finding talent.
              Verification badge will be issued after review.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyName" className="text-sm font-medium text-[#382418]">Company Name <span className="text-destructive">*</span></Label>
                <Input
                  id="companyName" required value={companyName}
                  onChange={(e) => handleSlugChange(e.target.value)}
                  placeholder="Acme Corporation"
                  className="h-11 border-[#e6d5c5]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug" className="text-sm font-medium text-[#382418]">Company URL Slug <span className="text-destructive">*</span></Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#8a6c57] shrink-0">smartpersona.com/company/</span>
                  <Input
                    id="slug" required value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="acme-corporation"
                    className="h-11 border-[#e6d5c5]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium text-[#382418]">Company Description</Label>
                <Textarea
                  id="description" value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell candidates about your company, culture, and mission..."
                  rows={3}
                  className="border-[#e6d5c5]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="industry" className="text-sm font-medium text-[#382418]">Industry</Label>
                  <Input
                    id="industry" value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="Technology"
                    className="h-11 border-[#e6d5c5]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-[#382418]">Company Size</Label>
                  <Select value={size} onValueChange={setSize}>
                    <SelectTrigger className="h-11 border-[#e6d5c5]">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="STARTUP">Startup (1–10)</SelectItem>
                      <SelectItem value="SMALL">Small (11–50)</SelectItem>
                      <SelectItem value="MEDIUM">Medium (51–200)</SelectItem>
                      <SelectItem value="LARGE">Large (201–1000)</SelectItem>
                      <SelectItem value="ENTERPRISE">Enterprise (1000+)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website" className="text-sm font-medium text-[#382418]">Website</Label>
                <Input
                  id="website" type="url" value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourcompany.com"
                  className="h-11 border-[#e6d5c5]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="text-sm font-medium text-[#382418]">Location</Label>
                <Input
                  id="location" value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Bangkok, Thailand"
                  className="h-11 border-[#e6d5c5]"
                />
              </div>

              <div className="rounded-lg bg-[#8B5A2B]/5 border border-[#e6d5c5] p-4">
                <p className="text-sm text-[#8a6c57]">
                  <span className="font-semibold text-[#382418]">Verification Note:</span> After submitting, our team will review your company details and issue a verified badge within 1–3 business days.
                </p>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="h-11 w-full bg-[#8B5A2B] hover:bg-[#7a4e25] text-white text-base font-medium"
                disabled={isLoading}
              >
                {isLoading ? "Registering Company..." : "Register & Request Verification"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
