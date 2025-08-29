import { redirect, notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getCategories } from "@/lib/services/blog-service"
import { BlogEditor } from "@/components/admin/blog-editor"

interface EditBlogPageProps {
  params: Promise<{ id: string }>
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get the blog post
  const { data: blog, error } = await supabase
    .from("blogs")
    .select(`
      *,
      category:categories(name, slug)
    `)
    .eq("id", id)
    .eq("author_id", user.id)
    .single()

  if (error || !blog) {
    notFound()
  }

  const categories = await getCategories()

  return <BlogEditor categories={categories} blog={blog} isEditing />
}

export async function generateMetadata({ params }: EditBlogPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: blog } = await supabase.from("blogs").select("title").eq("id", id).single()

  return {
    title: blog ? `Edit: ${blog.title} | Books Lover` : "Edit Blog Post | Books Lover",
    description: "Edit your blog post",
  }
}
