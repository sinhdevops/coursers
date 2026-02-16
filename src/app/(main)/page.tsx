import { CategoryGrid } from "@/components/features/home/CategoryGrid"
import { MembershipTiers } from "@/components/features/home/MembershipTiers"
import { CourseSection } from "@/components/features/home/CourseSection"
import { PRODUCTS } from "@/mock/products.mock"
import { HeroBanner } from "@/components/features/home/hero-banner";

export default async function HomePage() {
  // Get latest 8 products
  const latestProducts = PRODUCTS.slice(0, 8);
  
  // Get products sorted by students (most popular)
  const popularProducts = [...PRODUCTS]
    .sort((a, b) => b.students - a.students)
    .slice(0, 8);

  return (
    <div className="space-y-12">
       <HeroBanner />

    <div className="container mx-auto flex-1 px-4">
      {/* Category Grid */}
      <CategoryGrid />

      {/* Membership Tiers */}
      <MembershipTiers />

      {/* Latest Courses */}
      <CourseSection 
        title="Khóa học mới nhất" 
        products={latestProducts}
        viewAllHref="/products"
      />

      {/* Most Popular Courses */}
      <CourseSection 
        title="Khóa học đang được học nhiều nhất" 
        products={popularProducts}
        viewAllHref="/products?sort=popular"
      />
    </div>
    </div>
  );
}
