"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Eye } from "lucide-react"
import Link from "next/link"
import { useState, useTransition } from "react"
import { createBlog, updateBlog } from "@/lib/services/blog-actions"
import type { Category, Blog } from "@/lib/types/database"
import RichTextEditor from "@/components/rich-text/rich-text-editor"

interface BlogEditorProps {
  categories: Category[]
  blog?: Blog
  isEditing?: boolean
}

export function BlogEditor({ categories, blog, isEditing = false }: BlogEditorProps) {
  const [title, setTitle] = useState(blog?.title || "")
  const [content, setContent] = useState(blog?.content || "")
  const [excerpt, setExcerpt] = useState(blog?.excerpt || "")
  const [categoryId, setCategoryId] = useState(blog?.category_id || "")
  const [featuredImageUrl, setFeaturedImageUrl] = useState(blog?.featured_image_url || "")
  const [published, setPublished] = useState(blog?.published || false)
  const [featured, setFeatured] = useState(blog?.featured || false)
  const [isPending, startTransition] = useTransition()
  const [rtHTML, setRtHTML] = useState<string>(blog?.content || "")
  const [rtJSON, setRtJSON] = useState<unknown>(undefined)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append("title", title)
    formData.append("content", rtHTML || content)
    formData.append("excerpt", excerpt)
    formData.append("categoryId", categoryId)
    formData.append("featuredImageUrl", featuredImageUrl)
    formData.append("published", published.toString())
    formData.append("featured", featured.toString())
    if (rtHTML) formData.append("content_html", rtHTML)
    if (rtJSON) formData.append("content_json", JSON.stringify(rtJSON))

    startTransition(async () => {
      try {
        if (isEditing && blog) {
          await updateBlog(blog.id, formData)
        } else {
          await createBlog(formData)
        }
      } catch (error) {
        console.error("Error saving blog:", error)
      }
    })
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="sm">
                <Link href="/admin">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Link>
              </Button>
            </div>
            <h1 className="text-3xl font-bold">{isEditing ? "Edit Blog Post" : "Create New Blog Post"}</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Content</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter your blog post title..."
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="excerpt">Excerpt (Optional)</Label>
                    <Textarea
                      id="excerpt"
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      placeholder="A brief summary of your post..."
                      className="min-h-[100px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="content">Content</Label>
                    <RichTextEditor
                      initialHTML={blog?.content || ""}
                      placeholder="Write your blog post content here..."
                      onChange={(v) => {
                        setRtHTML(v.html)
                        setRtJSON(v.json)
                        // keep legacy 'content' in sync for other parts of the UI
                        setContent(v.html)
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={categoryId} onValueChange={setCategoryId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="featuredImage">Featured Image URL (Optional)</Label>
                    <Input
                      id="featuredImage"
                      type="url"
                      value={featuredImageUrl}
                      onChange={(e) => setFeaturedImageUrl(e.target.value)}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="published" className="text-sm font-medium">
                        Published
                      </Label>
                      <Switch id="published" checked={published} onCheckedChange={setPublished} />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="featured" className="text-sm font-medium">
                        Featured
                      </Label>
                      <Switch id="featured" checked={featured} onCheckedChange={setFeatured} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700" disabled={isPending}>
                  <Save className="mr-2 h-4 w-4" />
                  {isPending ? "Saving..." : isEditing ? "Update Post" : "Create Post"}
                </Button>

                {published && blog && (
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href={`/blog/${blog.slug}`}>
                      <Eye className="mr-2 h-4 w-4" />
                      Preview
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
