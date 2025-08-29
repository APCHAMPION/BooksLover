import { getBlogsByCategory, getCategories } from "@/lib/services/blog-service"
import { BlogList } from "@/components/blog/blog-list"
import { CategoryFilter } from "@/components/blog/category-filter"
import { SearchBar } from "@/components/blog/search-bar"
import { notFound } from "next/navigation"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const blogs = await getBlogsByCategory(slug)
  const categories = await getCategories()
  const currentCategory = categories.find((cat) => cat.slug === slug)

  if (!currentCategory) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">{currentCategory.name}</h1>
        {currentCategory.description && (
          <p className="text-muted-foreground max-w-2xl mx-auto">{currentCategory.description}</p>
        )}
        <p className="text-sm text-muted-foreground">
          {blogs.length} article{blogs.length !== 1 ? "s" : ""} in this category
        </p>
      </div>

      <SearchBar />
      <CategoryFilter categories={categories} activeCategory={slug} />
      <BlogList blogs={blogs} />
    </div>
  )
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params
  const categories = await getCategories()
  const category = categories.find((cat) => cat.slug === slug)

  if (!category) {
    return {
      title: "Category Not Found",
    }
  }

  return {
    title: `${category.name} | Books Lover`,
    description: category.description || `Browse ${category.name} articles and reviews`,
  }
}
