import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { PostDetail } from "@/components/community/post-detail"

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  
  // UUID format: 8-4-4-4-12 hexadecimal characters
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (!uuidRegex.test(id)) {
    notFound()
  }

  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()

  const { data: postData, error: postError } = await supabase
    .from("community_posts")
    .select("*")
    .eq("id", id)
    .maybeSingle()

  if (postError) {
    console.error(" Error fetching post:", postError)
    notFound()
  }

  if (!postData) {
    notFound()
  }

  const { data: userProfile } = await supabase
    .from("profiles")
    .select("id, full_name, avatar_url")
    .eq("id", postData.user_id)
    .maybeSingle()

  let personaData = null
  if (postData.persona_id) {
    const { data } = await supabase.from("personas").select("id, name").eq("id", postData.persona_id).maybeSingle()
    personaData = data
  }

  const post = {
    ...postData,
    profiles: userProfile,
    personas: personaData,
  }

  // Increment view count
  if (post.user_id !== user.id) {
    await supabase
      .from("community_posts")
      .update({ views_count: (post.views_count || 0) + 1 })
      .eq("id", id)
  }

  const { data: commentsData } = await supabase
    .from("post_comments")
    .select("*")
    .eq("post_id", id)
    .order("created_at", { ascending: true })

  const comments = await Promise.all(
    (commentsData || []).map(async (comment) => {
      const { data: commentUserProfile } = await supabase
        .from("profiles")
        .select("id, full_name, avatar_url")
        .eq("id", comment.user_id)
        .maybeSingle()

      return {
        ...comment,
        profiles: commentUserProfile,
      }
    }),
  )

  const { data: likeData } = await supabase
    .from("post_likes")
    .select("id")
    .eq("post_id", id)
    .eq("user_id", user.id)
    .maybeSingle()

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/community">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-[#382418]">Post Details</h1>
            </div>
          </div>
        </div>

        <PostDetail post={post} comments={comments} currentUserId={user.id} isLiked={!!likeData} />
      </div>
    </DashboardShell>
  )
}
