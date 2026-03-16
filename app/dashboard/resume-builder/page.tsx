import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { ResumeGenerator } from "@/components/resume/resume-generator"
import { ResumeTemplateGallery } from "@/components/resume/resume-template-gallery"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, LayoutTemplate } from "lucide-react"

export default async function ResumeBuilderPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()
  const { data: personas } = await supabase
    .from("personas")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#382418]">Resume Builder</h1>
          <p className="text-[#8a6c57] text-sm mt-1">Generate and customize your professional resume with AI</p>
        </div>

        <Tabs defaultValue="ai-generate">
          <TabsList className="border border-[#e6d5c5] bg-[#f4eee9]">
            <TabsTrigger value="ai-generate" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-[#8B5A2B]">
              <Sparkles className="h-4 w-4" />
              AI Generate
            </TabsTrigger>
            <TabsTrigger value="templates" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-[#8B5A2B]">
              <LayoutTemplate className="h-4 w-4" />
              Templates
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ai-generate" className="mt-6">
            <ResumeGenerator personas={personas || []} profile={profile} />
          </TabsContent>

          <TabsContent value="templates" className="mt-6">
            <ResumeTemplateGallery personas={personas || []} profile={profile} />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
