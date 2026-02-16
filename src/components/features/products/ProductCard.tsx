import Link from "next/link"
import Image from "next/image"
import { Star, Users, ShoppingCart } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Product } from "@/mock/products.mock"

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card className="rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group">
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-3/2 overflow-hidden bg-gray-100">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
          />
          {discountPercent > 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              -{discountPercent}%
            </div>
          )}
        </div>
      </Link>

      <CardContent className="p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-base line-clamp-2 mb-2 hover:text-brand transition-colors min-h-12">
            {product.title}
          </h3>
        </Link>

        <p className="text-sm text-gray-600 mb-3 flex items-center gap-1">
          <Users className="w-4 h-4" />
          {product.instructor}
        </p>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold">{product.rating}</span>
          </div>
          <span className="text-xs text-gray-500">
            ({product.reviewCount} đánh giá)
          </span>
          <span className="text-xs text-gray-500">
            • {product.students.toLocaleString('vi-VN')} học viên
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-brand">
            {product.price.toLocaleString('vi-VN')}₫
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {product.originalPrice.toLocaleString('vi-VN')}₫
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full bg-brand hover:bg-brand/90 text-white rounded-full font-semibold"
          size="sm"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Thêm vào giỏ
        </Button>
      </CardFooter>
    </Card>
  );
}
