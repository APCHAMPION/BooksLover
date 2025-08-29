import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Eye, Heart, MessageCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Blog } from "@/lib/types/database"

interface BlogCardProps {
  blog: Blog
  featured?: boolean
}

export function BlogCard({ blog, featured = false }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card
      className={`group hover:shadow-xl transition-all duration-500 overflow-hidden border-0 shadow-md hover:-translate-y-1 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <Link href={`/blog/${blog.slug}`}>
        {blog.featured_image_url && (
          <div className={`relative overflow-hidden ${featured ? "h-64" : "h-48"}`}>
            <Image
              src={blog.featured_image_url || "/placeholder.svg"}
              alt={blog.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {blog.featured && (
              <Badge className="absolute top-4 left-4 bg-amber-600 hover:bg-amber-700 animate-pulse">Featured</Badge>
            )}
          </div>
        )}
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between">
            {blog.category && (
              <Badge
                variant="secondary"
                className="text-xs hover:bg-amber-100 hover:text-amber-800 transition-colors duration-200"
              >
                {blog.category.name}
              </Badge>
            )}
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1 hover:text-amber-600 transition-colors duration-200">
                <Eye className="h-3 w-3" />
                {blog.view_count || 0}
              </div>
              <div className="flex items-center gap-1 hover:text-red-500 transition-colors duration-200">
                <Heart className="h-3 w-3" />
                {blog.like_count || 0}
              </div>
              <div className="flex items-center gap-1 hover:text-blue-500 transition-colors duration-200">
                <MessageCircle className="h-3 w-3" />
                {blog.comments?.length || 0}
              </div>
            </div>
          </div>
          <h3
            className={`font-bold group-hover:text-amber-600 transition-colors duration-300 line-clamp-2 ${
              featured ? "text-2xl" : "text-xl"
            }`}
          >
            {blog.title}
          </h3>
          {blog.excerpt && (
            <p
              className={`text-muted-foreground line-clamp-3 group-hover:text-foreground transition-colors duration-300 ${
                featured ? "text-base" : "text-sm"
              }`}
            >
              {blog.excerpt}
            </p>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8 ring-2 ring-transparent group-hover:ring-amber-200 transition-all duration-300">
                <AvatarImage src={blog.author?.avatar_url || "/placeholder.svg"} />
                <AvatarFallback className="bg-amber-100 text-amber-700 text-xs">
                  {blog.author?.display_name?.charAt(0).toUpperCase() || "A"}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium group-hover:text-amber-600 transition-colors duration-200">
                  {blog.author?.display_name || "Anonymous"}
                </p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {formatDate(blog.created_at)}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
