import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Calendar, Eye, Heart, MessageCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Blog } from "@/lib/types/database"
import { LikeButton } from "./like-button"
import { CommentSection } from "./comment-section"

interface BlogContentProps {
  blog: Blog
}

export function BlogContent({ blog }: BlogContentProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="space-y-6 mb-8">
        {blog.category && (
          <div className="flex justify-center">
            <Link href={`/category/${blog.category.slug}`}>
              <Badge className="bg-amber-600 hover:bg-amber-700">{blog.category.name}</Badge>
            </Link>
          </div>
        )}

        <h1 className="text-4xl md:text-5xl font-bold text-center text-balance">{blog.title}</h1>

        {blog.excerpt && (
          <p className="text-xl text-muted-foreground text-center text-pretty max-w-3xl mx-auto">{blog.excerpt}</p>
        )}

        {/* Author and Meta Info */}
        <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src={blog.author?.avatar_url || "/placeholder.svg"} />
              <AvatarFallback className="bg-amber-100 text-amber-700">
                {blog.author?.display_name?.charAt(0).toUpperCase() || "A"}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-foreground">{blog.author?.display_name || "Anonymous"}</p>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatDate(blog.created_at)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {blog.view_count || 0}
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-4 w-4" />
              {blog.likes?.length || 0}
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              {blog.comments?.length || 0}
            </div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {blog.featured_image_url && (
        <div className="relative h-96 md:h-[500px] mb-8 rounded-lg overflow-hidden">
          <Image
            src={blog.featured_image_url || "/placeholder.svg"}
            alt={blog.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Content */}
      <div className="prose prose-lg max-w-none mb-12">
        <div dangerouslySetInnerHTML={{ __html: blog.content.replace(/\n/g, "<br />") }} />
      </div>

      {/* Author Bio */}
      {blog.author?.bio && (
        <div className="border-t pt-8 mb-12">
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={blog.author.avatar_url || "/placeholder.svg"} />
              <AvatarFallback className="bg-amber-100 text-amber-700">
                {blog.author.display_name?.charAt(0).toUpperCase() || "A"}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-semibold mb-2">About {blog.author.display_name}</h3>
              <p className="text-muted-foreground">{blog.author.bio}</p>
            </div>
          </div>
        </div>
      )}

      {/* Like Button */}
      <div className="flex justify-center mb-12">
        <LikeButton blogId={blog.id} initialLikes={blog.likes?.length || 0} />
      </div>

      {/* Comments */}
      <CommentSection blogId={blog.id} comments={blog.comments || []} />
    </article>
  )
}
