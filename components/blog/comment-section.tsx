"use client"

import type React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { MessageCircle, Reply } from "lucide-react"
import { useState, useTransition } from "react"
import { addComment } from "@/lib/services/blog-actions"
import { useAuth } from "@/lib/hooks/use-auth"
import { useRouter } from "next/navigation"
import type { Comment } from "@/lib/types/database"

interface CommentSectionProps {
  blogId: string
  comments: Comment[]
}

interface CommentItemProps {
  comment: Comment
  blogId: string
  onReply?: (parentId: string) => void
}

function CommentItem({ comment, blogId, onReply }: CommentItemProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={comment.author?.avatar_url || "/placeholder.svg"} />
            <AvatarFallback className="bg-amber-100 text-amber-700">
              {comment.author?.display_name?.charAt(0).toUpperCase() || "A"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="font-medium">{comment.author?.display_name || "Anonymous"}</p>
              <span className="text-xs text-muted-foreground">{formatDate(comment.created_at)}</span>
            </div>
            <p className="text-sm text-muted-foreground">{comment.content}</p>
          </div>
        </div>
      </CardHeader>
      {onReply && (
        <CardContent className="pt-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onReply(comment.id)}
            className="text-amber-600 hover:text-amber-700 hover:bg-amber-50"
          >
            <Reply className="h-4 w-4 mr-1" />
            Reply
          </Button>
        </CardContent>
      )}
    </Card>
  )
}

export function CommentSection({ blogId, comments }: CommentSectionProps) {
  const [newComment, setNewComment] = useState("")
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const { user } = useAuth()
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      router.push("/auth/login")
      return
    }

    if (!newComment.trim()) return

    startTransition(async () => {
      try {
        await addComment(blogId, newComment, replyTo || undefined)
        setNewComment("")
        setReplyTo(null)
      } catch (error) {
        console.error("Error adding comment:", error)
      }
    })
  }

  const handleReply = (parentId: string) => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    setReplyTo(parentId)
  }

  // Separate top-level comments and replies
  const topLevelComments = comments.filter((comment) => !comment.parent_id)
  const replies = comments.filter((comment) => comment.parent_id)

  return (
    <div className="space-y-8">
      <div className="border-t pt-8">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <MessageCircle className="h-6 w-6" />
          Comments ({comments.length})
        </h3>

        {/* Comment Form */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            {user ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.user_metadata?.avatar_url || "/placeholder.svg"} />
                    <AvatarFallback className="bg-amber-100 text-amber-700">
                      {user.user_metadata?.display_name?.charAt(0).toUpperCase() ||
                        user.email?.charAt(0).toUpperCase() ||
                        "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Textarea
                      placeholder={replyTo ? "Write a reply..." : "Share your thoughts about this book review..."}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="min-h-[100px] resize-none"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 justify-end">
                  {replyTo && (
                    <Button type="button" variant="ghost" onClick={() => setReplyTo(null)} disabled={isPending}>
                      Cancel
                    </Button>
                  )}
                  <Button
                    type="submit"
                    disabled={!newComment.trim() || isPending}
                    className="bg-amber-600 hover:bg-amber-700"
                  >
                    {isPending ? "Posting..." : replyTo ? "Reply" : "Post Comment"}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">Sign in to join the discussion</p>
                <Button asChild className="bg-amber-600 hover:bg-amber-700">
                  <a href="/auth/login">Sign In</a>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Comments List */}
        <div className="space-y-4">
          {topLevelComments.length === 0 ? (
            <div className="text-center py-8">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No comments yet. Be the first to share your thoughts!</p>
            </div>
          ) : (
            topLevelComments.map((comment) => (
              <div key={comment.id}>
                <CommentItem comment={comment} blogId={blogId} onReply={handleReply} />
                {/* Render replies */}
                <div className="ml-8 space-y-2">
                  {replies
                    .filter((reply) => reply.parent_id === comment.id)
                    .map((reply) => (
                      <CommentItem key={reply.id} comment={reply} blogId={blogId} />
                    ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
