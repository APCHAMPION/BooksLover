import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getUserBlogs } from "@/lib/services/blog-service"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("is_admin").eq("id", user.id).single()

  if (!profile?.is_admin) {
    redirect("/") // non-admins go home
  }

  const userBlogs = await getUserBlogs(user.id)

  return <AdminDashboard user={user} blogs={userBlogs} />
}

export const metadata = {
  title: "Admin Dashboard | Books Lover",
  description: "Manage your blog posts and content",
}
