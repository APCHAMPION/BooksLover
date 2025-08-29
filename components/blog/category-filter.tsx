import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import type { Category } from "@/lib/types/database"

interface CategoryFilterProps {
  categories: Category[]
  activeCategory?: string
}

export function CategoryFilter({ categories, activeCategory }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      <Link href="/">
        <Badge variant={!activeCategory ? "default" : "secondary"} className="cursor-pointer hover:bg-amber-600">
          All Categories
        </Badge>
      </Link>
      {categories.map((category) => (
        <Link key={category.id} href={`/category/${category.slug}`}>
          <Badge
            variant={activeCategory === category.slug ? "default" : "secondary"}
            className="cursor-pointer hover:bg-amber-600"
          >
            {category.name}
          </Badge>
        </Link>
      ))}
    </div>
  )
}
