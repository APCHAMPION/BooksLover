import { BlogCard } from "./blog-card"
import type { Blog } from "@/lib/types/database"

interface BlogListProps {
  blogs: Blog[]
  title?: string
  showFeatured?: boolean
}

export function BlogList({ blogs, title, showFeatured = false }: BlogListProps) {
  if (blogs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No blogs found.</p>
      </div>
    )
  }

  const featuredBlogs = showFeatured ? blogs.filter((blog) => blog.featured).slice(0, 1) : []
  const regularBlogs = showFeatured ? blogs.filter((blog) => !blog.featured) : blogs

  return (
    <div className="space-y-8">
      {title && <h2 className="text-3xl font-bold text-center">{title}</h2>}

      {featuredBlogs.length > 0 && (
        <div className="grid gap-6">
          {featuredBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} featured />
          ))}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {regularBlogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  )
}
