import { getBlogBySlug } from "@/lib/services/blog-service"
import { BlogContent } from "@/components/blog/blog-content"
import { notFound } from "next/navigation"

interface BlogPageProps {
  params: Promise<{ slug: string }>
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)

  if (!blog) {
    notFound()
  }

  return <BlogContent blog={blog} />
}

export async function generateMetadata({ params }: BlogPageProps) {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)

  if (!blog) {
    return {
      title: "Blog Not Found",
    }
  }

  return {
    title: `${blog.title} | Books Lover`,
    description: blog.excerpt || blog.content.substring(0, 160),
    openGraph: {
      title: blog.title,
      description: blog.excerpt || blog.content.substring(0, 160),
      images: blog.featured_image_url ? [blog.featured_image_url] : [],
    },
  }
}
