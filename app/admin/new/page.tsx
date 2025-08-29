import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getCategories } from "@/lib/services/blog-service"
import { BlogEditor } from "@/components/admin/blog-editor"

export default async function NewBlogPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const categories = await getCategories()

  return <BlogEditor categories={categories} />
}

export const metadata = {
  title: "New Blog Post | Books Lover",
  description: "Create a new blog post",
}
