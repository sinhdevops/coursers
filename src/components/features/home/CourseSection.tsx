import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProductCard } from "@/components/features/products/ProductCard"
import { Product } from "@/mock/products.mock"

interface CourseSectionProps {
  title: string;
  products: Product[];
  viewAllHref?: string;
}

export function CourseSection({ title, products, viewAllHref }: CourseSectionProps) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        {viewAllHref && (
          <Link 
            href={viewAllHref}
            className="text-brand hover:text-brand/80 font-semibold flex items-center gap-1 text-sm transition-colors"
          >
            Xem thêm
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
