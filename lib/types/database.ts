export interface Profile {
  id: string
  display_name: string | null
  bio: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: string
}

export interface Blog {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string | null
  featured_image_url: string | null
  author_id: string
  category_id: string | null
  published: boolean
  featured: boolean
  view_count: number
  created_at: string
  updated_at: string
  // Relations
  author?: Profile
  category?: Category
  comments?: Comment[]
  likes?: Like[]
  like_count?: number
}

export interface Comment {
  id: string
  content: string
  blog_id: string
  author_id: string
  parent_id: string | null
  created_at: string
  updated_at: string
  // Relations
  author?: Profile
  replies?: Comment[]
}

export interface Like {
  id: string
  blog_id: string
  user_id: string
  created_at: string
}
