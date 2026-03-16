import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { CommunityPersonas } from "@/components/community/community-personas"
import { CommunityPosts } from "@/components/community/community-posts"
import { CommunityChatSidebar } from "@/components/community/community-chat-sidebar"
import { AdSpace } from "@/components/ads/ad-space"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default async function CommunityPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: personasData } = await supabase
    .from("personas")
    .select("*")
    .eq("visibility", "published")
    .order("views_count", { ascending: false })

  const publicPersonas = await Promise.all(
    (personasData || []).map(async (persona) => {
      const { data: userProfile } = await supabase
        .from("profiles")
        .select("id, full_name, avatar_url, bio")
        .eq("id", persona.user_id)
        .maybeSingle()

      return {
        ...persona,
        profiles: userProfile,
      }
    }),
  )

  const { data: postsData } = await supabase
    .from("community_posts")
    .select("*")
    .eq("is_published", true)
    .eq("moderation_status", "approved")
    .order("created_at", { ascending: false })
    .limit(50)

  const { data: userPendingPosts } = await supabase
    .from("community_posts")
    .select("*")
    .eq("user_id", user.id)
    .eq("moderation_status", "pending")
    .order("created_at", { ascending: false })

  const allPostsData = [...(postsData || []), ...(userPendingPosts || [])]

  const posts = await Promise.all(
    allPostsData.map(async (post) => {
      const { data: userProfile } = await supabase
        .from("profiles")
        .select("id, full_name, avatar_url")
        .eq("id", post.user_id)
        .maybeSingle()

      let personaData = null
      if (post.persona_id) {
        const { data } = await supabase.from("personas").select("id, name").eq("id", post.persona_id).maybeSingle()
        personaData = data
      }

      return {
        ...post,
        profiles: userProfile,
        personas: personaData,
      }
    }),
  )

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#382418]">Community</h1>
          <p className="text-[#8a6c57] text-sm mt-1">Discover, learn, and connect with other professionals</p>
        </div>

        <AdSpace placement="banner" />

        <div className="flex gap-6">
          <div className="flex-1 w-full max-w-5xl">
            <Tabs defaultValue="personas" className="w-full">
              <TabsList className="bg-[#f4eee9] border border-[#e6d5c5]">
                <TabsTrigger value="personas" className="data-[state=active]:bg-white data-[state=active]:text-[#8B5A2B]">Resumes</TabsTrigger>
                <TabsTrigger value="posts" className="data-[state=active]:bg-white data-[state=active]:text-[#8B5A2B]">Posts</TabsTrigger>
              </TabsList>
              <TabsContent value="personas" className="mt-6">
                <CommunityPersonas personas={publicPersonas} />
              </TabsContent>
              <TabsContent value="posts" className="mt-6">
                <CommunityPosts posts={posts} currentUserId={user.id} />
              </TabsContent>
            </Tabs>
          </div>
          
          <div className="hidden lg:block w-80 shrink-0">
            <CommunityChatSidebar currentUserId={user.id} />
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
