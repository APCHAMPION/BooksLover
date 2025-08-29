"use client"

import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { useState, useTransition } from "react"
import { toggleLike } from "@/lib/services/blog-actions"
import { useAuth } from "@/lib/hooks/use-auth"
import { useRouter } from "next/navigation"

interface LikeButtonProps {
  blogId: string
  initialLikes: number
}

export function LikeButton({ blogId, initialLikes }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(false)
  const [isPending, startTransition] = useTransition()
  const { user } = useAuth()
  const router = useRouter()

  const handleLike = () => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    startTransition(async () => {
      try {
        await toggleLike(blogId)
        setIsLiked(!isLiked)
        setLikes(isLiked ? likes - 1 : likes + 1)
      } catch (error) {
        console.error("Error toggling like:", error)
      }
    })
  }

  return (
    <Button
      onClick={handleLike}
      variant={isLiked ? "default" : "outline"}
      size="lg"
      disabled={isPending}
      className={`gap-2 ${isLiked ? "bg-red-500 hover:bg-red-600" : "hover:bg-red-50 hover:text-red-600 hover:border-red-200"}`}
    >
      <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
      {likes} {likes === 1 ? "Like" : "Likes"}
    </Button>
  )
}
