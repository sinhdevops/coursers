import { Metadata } from "next"
import { ProductCard } from "@/components/features/products/ProductCard"
import { PRODUCTS } from "@/mock/products.mock"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export const metadata: Metadata = {
  title: "Khóa học - Chợ Khóa Học",
  description: "Khám phá hàng ngàn khóa học chất lượng về Marketing, IT, Kinh doanh, Ngoại ngữ và nhiều lĩnh vực khác. Lọc theo danh mục và cấp độ để tìm khóa học phù hợp.",
  alternates: {
    canonical: "https://chokhoahoc.com/khoa-hoc",
  },
  openGraph: {
    title: "Khóa học - Chợ Khóa Học",
    description: "Khám phá hàng ngàn khóa học chất lượng",
    url: "https://chokhoahoc.com/khoa-hoc",
    type: "website",
  },
};

const LEVELS = [
  { id: "all", name: "Tất cả cấp độ" },
  { id: "basic", name: "Cơ bản" },
  { id: "intermediate", name: "Trung bình" },
  { id: "advanced", name: "Nâng cao" },
];

const EXTENDED_CATEGORIES = [
  "AI",
  "Bán hàng",
  "Bán hàng online",
  "Chăm sóc khách hàng",
  "Chiến lược bán hàng",
  "Livestream",
  "Telesales",
  "Báo cáo tài chính",
  "Bảo hiểm",
  "CEO",
  "Công nghệ",
  "Công nghệ thông tin",
  "Lập trình",
  "Phân tích dữ liệu",
  "Trí tuệ nhân tạo - AI",
  "Copy Writing",
  "Copywriting",
  "Data Analytics",
  "Đầu tư",
  "Đầu tư Tiền Ảo - Crypto",
  "Edit video",
  "Facebook Ads",
  "Google Ads",
  "Kiếm tiền online",
  "Dropshipping",
  "POD",
  "Quay dựng & Chụp ảnh",
  "Thiết kế website",
  "Kiến Thức Chuyên Ngành",
  "Kiến Thức Khoa Học Xã Hội",
  "Kinh doanh",
  "Kinh doanh và khởi nghiệp",
  "Xây dựng thương hiệu",
  "Xuất nhập khẩu",
  "Youtube Ads",
];

export default function CoursesArchivePage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 container mx-auto flex-1 px-4 mb-8">
      {/* Sidebar Filters */}
      <aside className="lg:col-span-1">
        <div className="space-y-6 sticky top-24">
          {/* Level Filter */}
          <Card className="rounded-xl shadow-sm">
            <CardHeader className="pb-3">
              <h3 className="font-bold text-lg">Cấp độ</h3>
            </CardHeader>
            <CardContent className="space-y-2">
              {LEVELS.map((level) => (
                <label key={level.id} className="flex items-center gap-2 cursor-pointer hover:text-brand transition-colors">
                  <input 
                    type="radio" 
                    name="level" 
                    value={level.id}
                    defaultChecked={level.id === "all"}
                    className="w-4 h-4 text-brand focus:ring-brand"
                  />
                  <span className="text-sm">{level.name}</span>
                </label>
              ))}
            </CardContent>
          </Card>

          {/* Category Filter */}
          <Card className="rounded-xl shadow-sm">
            <CardHeader className="pb-3">
              <h3 className="font-bold text-lg">Danh mục</h3>
            </CardHeader>
            <CardContent className="space-y-2 max-h-[500px] overflow-y-auto">
              {EXTENDED_CATEGORIES.map((category, index) => (
                <label key={index} className="flex items-center gap-2 cursor-pointer hover:text-brand transition-colors">
                  <input 
                    type="checkbox" 
                    value={category}
                    className="w-4 h-4 text-brand focus:ring-brand rounded"
                  />
                  <span className="text-sm">{category}</span>
                </label>
              ))}
            </CardContent>
          </Card>

          {/* Clear Filters Button */}
          <Button 
            variant="outline" 
            className="w-full border-brand text-brand hover:bg-brand/5 rounded-full"
          >
            <X className="w-4 h-4 mr-2" />
            Xóa tất cả bộ lọc
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:col-span-3 mt-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Tất cả khóa học</h1>
          <p className="text-gray-600">
            Hiển thị {PRODUCTS.length} khóa học
          </p>
        </div>

        {/* Active Filters (Optional) */}
        <div className="mb-6 flex flex-wrap gap-2">
          {/* Example active filter badges - would be dynamic in real implementation */}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Pagination (Placeholder) */}
        <div className="mt-12 flex justify-center gap-2">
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
      </main>
    </div>
  );
}
