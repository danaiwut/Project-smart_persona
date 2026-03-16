import { redirect } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { CreatePostForm } from "@/components/community/create-post-form"

export default async function NewPostPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Fetch user's personas for linking
  const { data: personas } = await supabase.from("personas").select("id, name").eq("user_id", user.id).order("name")

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/community">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-[#382418]">Create Post</h1>
            <p className="text-[#8a6c57] text-sm mt-1">Share your thoughts with the community</p>
          </div>
        </div>

        <CreatePostForm userId={user.id} personas={personas || []} />
      </div>
    </DashboardShell>
  )
}
