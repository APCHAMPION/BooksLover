import { searchBlogs, getCategories } from "@/lib/services/blog-service"
import { BlogList } from "@/components/blog/blog-list"
import { CategoryFilter } from "@/components/blog/category-filter"
import { SearchBar } from "@/components/blog/search-bar"

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams
  const query = params.q || ""
  const blogs = query ? await searchBlogs(query) : []
  const categories = await getCategories()

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Search Results</h1>
        {query && (
          <p className="text-muted-foreground">
            {blogs.length} result{blogs.length !== 1 ? "s" : ""} found for "{query}"
          </p>
        )}
      </div>

      <SearchBar />
      <CategoryFilter categories={categories} />

      {query ? (
        <BlogList blogs={blogs} />
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Enter a search term to find blogs</p>
        </div>
      )}
    </div>
  )
}

export async function generateMetadata({ searchParams }: SearchPageProps) {
  const params = await searchParams
  const query = params.q || ""

  return {
    title: query ? `Search: ${query} | Books Lover` : "Search | Books Lover",
    description: query ? `Search results for "${query}"` : "Search for book reviews and articles",
  }
}
