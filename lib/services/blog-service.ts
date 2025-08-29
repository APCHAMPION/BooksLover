import { createClient } from "@/lib/supabase/server"
import type { Blog, Category } from "@/lib/types/database"

export async function getPublishedBlogs(limit?: number) {
  const supabase = await createClient()

  let query = supabase.from("blogs").select("*").eq("published", true).order("created_at", { ascending: false })

  if (limit) {
    query = query.limit(limit)
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching blogs:", error)
    return []
  }

  const blogsWithRelatedData = await Promise.all(
    (data || []).map(async (blog) => {
      const { data: author } = await supabase
        .from("profiles")
        .select("display_name, avatar_url")
        .eq("id", blog.author_id)
        .single()

      const { data: category } = await supabase
        .from("categories")
        .select("name, slug")
        .eq("id", blog.category_id)
        .single()

      const { count } = await supabase.from("likes").select("*", { count: "exact", head: true }).eq("blog_id", blog.id)

      return {
        ...blog,
        author: author || { display_name: "Unknown", avatar_url: null },
        category: category || { name: "Uncategorized", slug: "uncategorized" },
        like_count: count || 0,
      }
    }),
  )

  return blogsWithRelatedData as Blog[]
}

export async function getFeaturedBlogs() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("published", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(3)

  if (error) {
    console.error("Error fetching featured blogs:", error)
    return []
  }

  const blogsWithRelatedData = await Promise.all(
    (data || []).map(async (blog) => {
      const { data: author } = await supabase
        .from("profiles")
        .select("display_name, avatar_url")
        .eq("id", blog.author_id)
        .single()

      const { data: category } = await supabase
        .from("categories")
        .select("name, slug")
        .eq("id", blog.category_id)
        .single()

      const { count } = await supabase.from("likes").select("*", { count: "exact", head: true }).eq("blog_id", blog.id)

      return {
        ...blog,
        author: author || { display_name: "Unknown", avatar_url: null },
        category: category || { name: "Uncategorized", slug: "uncategorized" },
        like_count: count || 0,
      }
    }),
  )

  return blogsWithRelatedData as Blog[]
}

export async function getBlogBySlug(slug: string) {
  const supabase = await createClient()

  const { data, error } = await supabase.from("blogs").select("*").eq("slug", slug).eq("published", true).single()

  if (error) {
    console.error("Error fetching blog:", error)
    return null
  }

  const { data: author } = await supabase
    .from("profiles")
    .select("display_name, avatar_url, bio")
    .eq("id", data.author_id)
    .single()

  const { data: category } = await supabase.from("categories").select("name, slug").eq("id", data.category_id).single()

  const { data: commentsData } = await supabase
    .from("comments")
    .select("*")
    .eq("blog_id", data.id)
    .order("created_at", { ascending: false })

  const comments = await Promise.all(
    (commentsData || []).map(async (comment) => {
      const { data: commentAuthor } = await supabase
        .from("profiles")
        .select("display_name, avatar_url")
        .eq("id", comment.author_id)
        .single()

      return {
        ...comment,
        author: commentAuthor || { display_name: "Unknown", avatar_url: null },
      }
    }),
  )

  const { count: likeCount } = await supabase
    .from("likes")
    .select("*", { count: "exact", head: true })
    .eq("blog_id", data.id)

  await supabase
    .from("blogs")
    .update({ view_count: (data.view_count || 0) + 1 })
    .eq("id", data.id)

  return {
    ...data,
    author: author || { display_name: "Unknown", avatar_url: null, bio: null },
    category: category || { name: "Uncategorized", slug: "uncategorized" },
    comments,
    like_count: likeCount || 0,
  } as Blog
}

export async function getBlogsByCategory(categorySlug: string, limit?: number) {
  const supabase = await createClient()

  const { data: category } = await supabase.from("categories").select("id").eq("slug", categorySlug).single()

  if (!category) {
    return []
  }

  let query = supabase
    .from("blogs")
    .select("*")
    .eq("published", true)
    .eq("category_id", category.id)
    .order("created_at", { ascending: false })

  if (limit) {
    query = query.limit(limit)
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching blogs by category:", error)
    return []
  }

  const blogsWithRelatedData = await Promise.all(
    (data || []).map(async (blog) => {
      const { data: author } = await supabase
        .from("profiles")
        .select("display_name, avatar_url")
        .eq("id", blog.author_id)
        .single()

      const { data: categoryData } = await supabase
        .from("categories")
        .select("name, slug")
        .eq("id", blog.category_id)
        .single()

      const { count } = await supabase.from("likes").select("*", { count: "exact", head: true }).eq("blog_id", blog.id)

      return {
        ...blog,
        author: author || { display_name: "Unknown", avatar_url: null },
        category: categoryData || { name: "Uncategorized", slug: "uncategorized" },
        like_count: count || 0,
      }
    }),
  )

  return blogsWithRelatedData as Blog[]
}

export async function searchBlogs(searchTerm: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("published", true)
    .or(`title.ilike.%${searchTerm}%,content.ilike.%${searchTerm}%,excerpt.ilike.%${searchTerm}%`)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error searching blogs:", error)
    return []
  }

  const blogsWithRelatedData = await Promise.all(
    (data || []).map(async (blog) => {
      const { data: author } = await supabase
        .from("profiles")
        .select("display_name, avatar_url")
        .eq("id", blog.author_id)
        .single()

      const { data: category } = await supabase
        .from("categories")
        .select("name, slug")
        .eq("id", blog.category_id)
        .single()

      const { count } = await supabase.from("likes").select("*", { count: "exact", head: true }).eq("blog_id", blog.id)

      return {
        ...blog,
        author: author || { display_name: "Unknown", avatar_url: null },
        category: category || { name: "Uncategorized", slug: "uncategorized" },
        like_count: count || 0,
      }
    }),
  )

  return blogsWithRelatedData as Blog[]
}

export async function getCategories() {
  const supabase = await createClient()

  const { data, error } = await supabase.from("categories").select("*").order("name")

  if (error) {
    console.error("Error fetching categories:", error)
    return []
  }

  return data as Category[]
}

export async function getUserBlogs(userId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("author_id", userId)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching user blogs:", error)
    return []
  }

  const blogsWithRelatedData = await Promise.all(
    (data || []).map(async (blog) => {
      const { data: category } = await supabase
        .from("categories")
        .select("name, slug")
        .eq("id", blog.category_id)
        .single()

      const { count } = await supabase.from("likes").select("*", { count: "exact", head: true }).eq("blog_id", blog.id)

      return {
        ...blog,
        category: category || { name: "Uncategorized", slug: "uncategorized" },
        like_count: count || 0,
      }
    }),
  )

  return blogsWithRelatedData as Blog[]
}
