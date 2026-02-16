import { Metadata } from "next"
import { BlogCard } from "@/components/features/blog/BlogCard"
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/mock/blog.mock"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Blog - Chợ Khóa Học",
  description: "Chia sẻ kiến thức, hướng dẫn và mẹo học tập từ các chuyên gia hàng đầu. Cập nhật tin tức mới nhất về giáo dục và phát triển kỹ năng.",
  alternates: {
    canonical: "https://chokhoahoc.com/blog",
  },
  openGraph: {
    title: "Blog - Chợ Khóa Học",
    description: "Chia sẻ kiến thức, hướng dẫn và mẹo học tập",
    url: "https://chokhoahoc.com/blog",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <div className="mb-8 mt-3 ">
      <div className="mb-8 ">
        <h1 className="text-3xl font-bold mb-2">Blog</h1>
        <p className="text-gray-600">
          Chia sẻ kiến thức, hướng dẫn và mẹo học tập từ các chuyên gia
        </p>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((category, index) => (
            <Button
              key={index}
              variant={index === 0 ? "default" : "outline"}
              className={index === 0 
                ? "bg-brand hover:bg-brand/90 text-white rounded-full" 
                : "border-gray-300 hover:border-brand hover:text-brand rounded-full"
              }
              size="sm"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {BLOG_POSTS.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2">
        <Button variant="outline" className="rounded-full" disabled>
          Trước
        </Button>
        <Button className="bg-brand hover:bg-brand/90 rounded-full">
          1
        </Button>
        <Button variant="outline" className="rounded-full">
          2
        </Button>
        <Button variant="outline" className="rounded-full">
          3
        </Button>
        <Button variant="outline" className="rounded-full">
          Sau
        </Button>
      </div>
    </div>
  );
}
