import Link from "next/link"
import { Facebook, Youtube, Instagram, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-brand text-white pt-12 pb-6 mt-auto">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Column 1: About */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg mb-4">Về Chợ Khóa Học</h3>
            <p className="text-sm opacity-90 leading-relaxed">
              Nền tảng chia sẻ kiến thức uy tín hàng đầu Việt Nam. Nơi kết nối chuyên gia và học viên với hàng ngàn khóa học chất lượng.
            </p>
            <div className="flex gap-4 pt-2">
              <Link 
                href="https://facebook.com" 
                target="_blank"
                className="hover:text-white/80 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link 
                href="https://youtube.com" 
                target="_blank"
                className="hover:text-white/80 transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="w-5 h-5" />
              </Link>
              <Link 
                href="https://instagram.com" 
                target="_blank"
                className="hover:text-white/80 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Column 2: Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Thông tin</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <Link href="/about" className="hover:underline hover:opacity-100 transition-opacity">
                  Giới thiệu
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline hover:opacity-100 transition-opacity">
                  Liên hệ hợp tác
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:underline hover:opacity-100 transition-opacity">
                  Câu hỏi thường gặp
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:underline hover:opacity-100 transition-opacity">
                  Điều khoản sử dụng
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:underline hover:opacity-100 transition-opacity">
                  Chính sách bảo mật
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h3 className="font-bold text-lg mb-4">Danh mục nổi bật</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <Link href="/products?category=marketing" className="hover:underline hover:opacity-100 transition-opacity">
                  Marketing Online
                </Link>
              </li>
              <li>
                <Link href="/products?category=it" className="hover:underline hover:opacity-100 transition-opacity">
                  Công nghệ thông tin
                </Link>
              </li>
              <li>
                <Link href="/products?category=design" className="hover:underline hover:opacity-100 transition-opacity">
                  Thiết kế đồ họa
                </Link>
              </li>
              <li>
                <Link href="/products?category=business" className="hover:underline hover:opacity-100 transition-opacity">
                  Kinh doanh khởi nghiệp
                </Link>
              </li>
              <li>
                <Link href="/products?category=language" className="hover:underline hover:opacity-100 transition-opacity">
                  Ngoại ngữ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Liên hệ</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0" />
                <span>Tầng 5, Tòa nhà ABC, 123 Đường XYZ, Quận 1, TP.HCM</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0" />
                <a href="tel:0909123456" className="hover:underline hover:opacity-100 transition-opacity">
                  0909 123 456
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0" />
                <a href="mailto:support@chokhoahoc.com" className="hover:underline hover:opacity-100 transition-opacity">
                  support@chokhoahoc.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/20 text-center text-sm opacity-75">
          <p>© 2026 Chợ Khóa Học. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
