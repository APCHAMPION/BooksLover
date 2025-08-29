import { getPublishedBlogs, getFeaturedBlogs, getCategories } from "@/lib/services/blog-service"
import { BlogList } from "@/components/blog/blog-list"
import { CategoryFilter } from "@/components/blog/category-filter"
import { SearchBar } from "@/components/blog/search-bar"
import { Button } from "@/components/ui/button"
import { BookOpen, TrendingUp, Users, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default async function HomePage() {
  const [featuredBlogs, recentBlogs, categories] = await Promise.all([
    getFeaturedBlogs(),
    getPublishedBlogs(6),
    getCategories(),
  ])

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-950 dark:to-orange-950 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-balance animate-fade-in-up delay-200">
                  Your Literary <span className="text-amber-600 animate-pulse">Journey</span> Starts Here
                </h1>
                <p className="text-xl text-muted-foreground text-pretty max-w-2xl animate-fade-in-up delay-400">
                  Discover amazing book reviews, get personalized recommendations, and join our passionate community of
                  book lovers from around the world.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-600">
                <Button
                  asChild
                  size="lg"
                  className="bg-amber-600 hover:bg-amber-700 hover:scale-105 transition-all duration-200"
                >
                  <Link href="#featured">Explore Books</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="hover:scale-105 transition-all duration-200 bg-transparent"
                >
                  <Link href="/auth/signup">Join Community</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 animate-fade-in-up delay-800">
                <div className="text-center group">
                  <div className="text-2xl font-bold text-amber-600 group-hover:scale-110 transition-transform duration-200">
                    1000+
                  </div>
                  <div className="text-sm text-muted-foreground">Book Reviews</div>
                </div>
                <div className="text-center group">
                  <div className="text-2xl font-bold text-amber-600 group-hover:scale-110 transition-transform duration-200">
                    500+
                  </div>
                  <div className="text-sm text-muted-foreground">Active Readers</div>
                </div>
                <div className="text-center group">
                  <div className="text-2xl font-bold text-amber-600 group-hover:scale-110 transition-transform duration-200">
                    50+
                  </div>
                  <div className="text-sm text-muted-foreground">Authors Featured</div>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-in-up delay-300">
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
                <Image
                  src="/cozy-reading-nook-with-books-and-warm-lighting.png"
                  alt="Cozy reading space with books"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-full p-4 shadow-lg animate-bounce delay-1000">
                <BookOpen className="h-8 w-8 text-amber-600" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-full p-4 shadow-lg animate-bounce delay-1500">
                <Star className="h-8 w-8 text-amber-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="container mx-auto px-4 animate-fade-in-up">
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold">Find Your Next Great Read</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Search through thousands of book reviews and discover your next favorite book
          </p>
          <div className="max-w-2xl mx-auto transform hover:scale-105 transition-transform duration-200">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 animate-fade-in-up">
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold">Browse by Category</h2>
          <CategoryFilter categories={categories} />
        </div>
      </section>

      {/* Featured Blogs */}
      {featuredBlogs.length > 0 && (
        <section id="featured" className="container mx-auto px-4 animate-fade-in-up">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
              <TrendingUp className="h-8 w-8 text-amber-600 animate-pulse" />
              Featured Reviews
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hand-picked reviews from our community of passionate readers
            </p>
          </div>
          <BlogList blogs={featuredBlogs} showFeatured />
        </section>
      )}

      {/* Recent Blogs */}
      <section className="container mx-auto px-4 animate-fade-in-up">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold">Latest Reviews</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Fresh perspectives on the newest releases and timeless classics
          </p>
        </div>
        <BlogList blogs={recentBlogs} />

        {recentBlogs.length >= 6 && (
          <div className="text-center mt-12">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="hover:scale-105 transition-all duration-200 bg-transparent"
            >
              <Link href="/search">View All Reviews</Link>
            </Button>
          </div>
        )}
      </section>

      {/* Community Section */}
      <section className="bg-muted/50 animate-fade-in-up">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
                <Users className="h-8 w-8 text-amber-600 animate-pulse" />
                Join Our Community
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Connect with fellow book lovers, share your thoughts, and discover new perspectives on literature
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center space-y-4 group hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900 rounded-full flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-300">
                  <BookOpen className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold">Share Reviews</h3>
                <p className="text-sm text-muted-foreground">
                  Write detailed reviews and help others discover their next favorite book
                </p>
              </div>

              <div className="text-center space-y-4 group hover:scale-105 transition-transform duration-300 delay-100">
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900 rounded-full flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-300">
                  <Users className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold">Connect</h3>
                <p className="text-sm text-muted-foreground">
                  Engage with other readers through comments and discussions
                </p>
              </div>

              <div className="text-center space-y-4 group hover:scale-105 transition-transform duration-300 delay-200">
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900 rounded-full flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-300">
                  <Star className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold">Discover</h3>
                <p className="text-sm text-muted-foreground">
                  Get personalized recommendations based on your reading preferences
                </p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 hover:scale-105 transition-all duration-200"
            >
              <Link href="/auth/signup">Get Started Today</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
