import { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Star, Users, Clock, Award, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PRODUCTS } from "@/mock/products.mock"

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>
}

async function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug)
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProduct(slug)
  
  if (!product) {
    return {
      title: "Không tìm thấy khóa học",
    }
  }

  return {
    title: `${product.title} - Chợ Khóa Học`,
    description: product.description || `Khóa học ${product.title} do ${product.instructor} giảng dạy`,
    alternates: {
      canonical: `https://chokhoahoc.com/products/${product.slug}`,
    },
    openGraph: {
      title: product.title,
      description: product.description || `Khóa học ${product.title}`,
      url: `https://chokhoahoc.com/products/${product.slug}`,
      type: "website",
      images: [product.thumbnail],
    },
  }
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }))
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.title,
            description: product.description || product.title,
            image: product.thumbnail,
            offers: {
              "@type": "Offer",
              price: product.price,
              priceCurrency: "VND",
              availability: "https://schema.org/InStock",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: product.rating,
              reviewCount: product.reviewCount,
            },
          }),
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Thumbnail */}
          <div className="relative aspect-video rounded-xl overflow-hidden mb-6">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover"
              priority
            />
            {discountPercent > 0 && (
              <div className="absolute top-4 right-4 bg-red-500 text-white text-lg font-bold px-4 py-2 rounded-lg">
                -{discountPercent}%
              </div>
            )}
          </div>

          {/* Title and Instructor */}
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700">{product.instructor}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{product.rating}</span>
              <span className="text-gray-500">({product.reviewCount} đánh giá)</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700">{product.students.toLocaleString('vi-VN')} học viên</span>
            </div>
          </div>

          {/* Description */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Mô tả khóa học</h2>
              <p className="text-gray-700 leading-relaxed">
                {product.description || `Khóa học ${product.title} do ${product.instructor} giảng dạy. Nội dung đầy đủ, chất lượng cao, phù hợp cho người mới bắt đầu và nâng cao.`}
              </p>
            </CardContent>
          </Card>

          {/* What you'll learn */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Bạn sẽ học được gì</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "Nắm vững kiến thức cơ bản và nâng cao",
                  "Áp dụng thực tế vào công việc",
                  "Học từ chuyên gia hàng đầu",
                  "Tài liệu đầy đủ, cập nhật liên tục",
                  "Hỗ trợ học tập trọn đời",
                  "Chứng chỉ hoàn thành khóa học"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Purchase Card */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20 shadow-lg">
            <CardContent className="p-6">
              <div className="mb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-4xl font-bold text-brand">
                    {product.price.toLocaleString('vi-VN')}₫
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-gray-400 line-through">
                      {product.originalPrice.toLocaleString('vi-VN')}₫
                    </span>
                  )}
                </div>
                {discountPercent > 0 && (
                  <p className="text-red-500 font-semibold">
                    Tiết kiệm {discountPercent}% ({(product.originalPrice! - product.price).toLocaleString('vi-VN')}₫)
                  </p>
                )}
              </div>

              <div className="space-y-3 mb-6">
                <Button className="w-full bg-brand hover:bg-brand/90 text-white font-bold py-6 text-lg rounded-full">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Thêm vào giỏ hàng
                </Button>
                <Button variant="outline" className="w-full font-bold py-6 text-lg rounded-full border-brand text-brand hover:bg-brand/5">
                  Mua ngay
                </Button>
              </div>

              <div className="border-t pt-4 space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-700">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <span>Truy cập trọn đời</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Award className="w-5 h-5 text-gray-500" />
                  <span>Chứng chỉ hoàn thành</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Users className="w-5 h-5 text-gray-500" />
                  <span>Hỗ trợ từ giảng viên</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
