import { Button } from "@/components/ui/button"
import { BookOpen, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-6 max-w-md mx-auto px-4">
        <div className="space-y-4">
          <div className="w-24 h-24 bg-amber-100 dark:bg-amber-900 rounded-full flex items-center justify-center mx-auto">
            <BookOpen className="h-12 w-12 text-amber-600" />
          </div>
          <h1 className="text-4xl font-bold">Page Not Found</h1>
          <p className="text-muted-foreground">
            Looks like this page got lost in the library. Let's help you find your way back to some great books.
          </p>
        </div>

        <div className="space-y-3">
          <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full bg-transparent">
            <Link href="/search">Search Books</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
