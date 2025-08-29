"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim()
}

export async function createBlog(formData: FormData) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("is_admin").eq("id", user.id).single()

  if (!profile?.is_admin) {
    throw new Error("Only admins can create blogs")
  }

  const title = (formData.get("title") as string) || ""
  const contentHtmlFromForm = (formData.get("content") as string) || ""
  const excerpt = (formData.get("excerpt") as string) || ""
  const categoryId = (formData.get("categoryId") as string) || ""
  const featuredImageUrl = (formData.get("featuredImageUrl") as string) || ""
  const published = formData.get("published") === "true"
  const featured = formData.get("featured") === "true"
  const explicitHtml = (formData.get("content_html") as string) || ""
  const contentJsonStr = (formData.get("content_json") as string) || ""
  const contentJson = contentJsonStr ? safeParseJSON(contentJsonStr) : null
  const htmlToSave = explicitHtml || contentHtmlFromForm

  if (!title || !htmlToSave) {
    throw new Error("Title and content are required")
  }

  const slug = generateSlug(title)

  const { data, error } = await supabase
    .from("blogs")
    .insert({
      title,
      slug,
      content: htmlToSave,
      content_html: htmlToSave,
      content_json: contentJson,
      excerpt: excerpt || null,
      featured_image_url: featuredImageUrl || null,
      author_id: user.id,
      category_id: categoryId || null,
      published,
      featured,
    } as any) // cast to any to avoid type issues if types aren't regenerated yet
    .select()
    .single()

  if (error) {
    console.error("Error creating blog:", error)
    throw new Error("Failed to create blog")
  }

  revalidatePath("/")
  revalidatePath("/admin")
  redirect(`/blog/${data.slug}`)
}

export async function updateBlog(blogId: string, formData: FormData) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("is_admin").eq("id", user.id).single()

  if (!profile?.is_admin) {
    throw new Error("Only admins can update blogs")
  }

  const title = (formData.get("title") as string) || ""
  const contentHtmlFromForm = (formData.get("content") as string) || ""
  const excerpt = (formData.get("excerpt") as string) || ""
  const categoryId = (formData.get("categoryId") as string) || ""
  const featuredImageUrl = (formData.get("featuredImageUrl") as string) || ""
  const published = formData.get("published") === "true"
  const featured = formData.get("featured") === "true"
  const explicitHtml = (formData.get("content_html") as string) || ""
  const contentJsonStr = (formData.get("content_json") as string) || ""
  const contentJson = contentJsonStr ? safeParseJSON(contentJsonStr) : null
  const htmlToSave = explicitHtml || contentHtmlFromForm

  if (!title || !htmlToSave) {
    throw new Error("Title and content are required")
  }

  const slug = generateSlug(title)

  const { data, error } = await supabase
    .from("blogs")
    .update({
      title,
      slug,
      content: htmlToSave,
      content_html: htmlToSave,
      content_json: contentJson,
      excerpt: excerpt || null,
      featured_image_url: featuredImageUrl || null,
      category_id: categoryId || null,
      published,
      featured,
      updated_at: new Date().toISOString(),
    } as any)
    .eq("id", blogId)
    .eq("author_id", user.id)
    .select()
    .single()

  if (error) {
    console.error("Error updating blog:", error)
    throw new Error("Failed to update blog")
  }

  revalidatePath("/")
  revalidatePath("/admin")
  revalidatePath(`/blog/${data.slug}`)
  redirect(`/blog/${data.slug}`)
}

export async function deleteBlog(blogId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("is_admin").eq("id", user.id).single()

  if (!profile?.is_admin) {
    throw new Error("Only admins can delete blogs")
  }

  const { error } = await supabase.from("blogs").delete().eq("id", blogId).eq("author_id", user.id)

  if (error) {
    console.error("Error deleting blog:", error)
    throw new Error("Failed to delete blog")
  }

  revalidatePath("/")
  revalidatePath("/admin")
}

export async function toggleLike(blogId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: existingLike } = await supabase
    .from("likes")
    .select("id")
    .eq("blog_id", blogId)
    .eq("user_id", user.id)
    .single()

  if (existingLike) {
    const { error } = await supabase.from("likes").delete().eq("blog_id", blogId).eq("user_id", user.id)
    if (error) {
      console.error("Error removing like:", error)
      throw new Error("Failed to remove like")
    }
  } else {
    const { error } = await supabase.from("likes").insert({
      blog_id: blogId,
      user_id: user.id,
    })
    if (error) {
      console.error("Error adding like:", error)
      throw new Error("Failed to add like")
    }
  }

  revalidatePath("/")
}

export async function addComment(blogId: string, content: string, parentId?: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  if (!content.trim()) {
    throw new Error("Comment content is required")
  }

  const { error } = await supabase.from("comments").insert({
    content: content.trim(),
    blog_id: blogId,
    author_id: user.id,
    parent_id: parentId || null,
  })

  if (error) {
    console.error("Error adding comment:", error)
    throw new Error("Failed to add comment")
  }

  revalidatePath(`/blog/*`)
}

function safeParseJSON(str: string) {
  try {
    return JSON.parse(str)
  } catch {
    return null
  }
}
