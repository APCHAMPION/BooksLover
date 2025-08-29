import { BookOpen, Github, Twitter, Mail } from "lucide-react"
import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <BookOpen className="h-8 w-8 text-amber-600" />
              <span className="text-amber-900 dark:text-amber-100">Books Lover</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your literary journey starts here. Discover amazing book reviews, recommendations, and join our community
              of book enthusiasts.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link href="/" className="block text-muted-foreground hover:text-amber-600 transition-colors">
                Home
              </Link>
              <Link href="/search" className="block text-muted-foreground hover:text-amber-600 transition-colors">
                Search
              </Link>
              <Link href="/admin" className="block text-muted-foreground hover:text-amber-600 transition-colors">
                Write Blog
              </Link>
              <Link href="/profile" className="block text-muted-foreground hover:text-amber-600 transition-colors">
                Profile
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold">Categories</h3>
            <div className="space-y-2 text-sm">
              <Link
                href="/category/fiction"
                className="block text-muted-foreground hover:text-amber-600 transition-colors"
              >
                Fiction
              </Link>
              <Link
                href="/category/non-fiction"
                className="block text-muted-foreground hover:text-amber-600 transition-colors"
              >
                Non-Fiction
              </Link>
              <Link
                href="/category/mystery-thriller"
                className="block text-muted-foreground hover:text-amber-600 transition-colors"
              >
                Mystery & Thriller
              </Link>
              <Link
                href="/category/romance"
                className="block text-muted-foreground hover:text-amber-600 transition-colors"
              >
                Romance
              </Link>
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="font-semibold">Connect</h3>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-amber-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-amber-600 transition-colors">
                <Github className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-amber-600 transition-colors">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
            <p className="text-xs text-muted-foreground">
              Follow us for the latest book recommendations and literary discussions.
            </p>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Books Lover. All rights reserved. Made with love for book enthusiasts.</p>
        </div>
      </div>
    </footer>
  )
}
