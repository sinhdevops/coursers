"use client"

import Link from "next/link"
import { Search, ShoppingCart, User, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

const COURSE_CATEGORIES = [
  { name: "Tất Cả Khóa Học", href: "/khoa-hoc" },
  { name: "Kiếm Tiền Online", href: "/khoa-hoc?category=kiem-tien-online" },
  { 
    name: "Ngoại Ngữ", 
    href: "/khoa-hoc?category=ngoai-ngu",
    submenu: [
      { name: "Tiếng Anh", href: "/khoa-hoc?category=tieng-anh" },
      { name: "Tiếng Trung", href: "/khoa-hoc?category=tieng-trung" },
      { name: "Tiếng Hàn", href: "/khoa-hoc?category=tieng-han" },
      { name: "Tiếng Nhật", href: "/khoa-hoc?category=tieng-nhat" },
      { name: "Tiếng Đức", href: "/khoa-hoc?category=tieng-duc" },
    ]
  },
  { name: "Marketing", href: "/khoa-hoc?category=marketing" },
  { name: "Tin Học Văn Phòng", href: "/khoa-hoc?category=tin-hoc-van-phong" },
  { name: "Kinh Doanh Và Khởi Nghiệp", href: "/khoa-hoc?category=kinh-doanh" },
  { name: "Tài Chính Và Kế Toán", href: "/khoa-hoc?category=tai-chinh-ke-toan" },
  { name: "Bán Hàng", href: "/khoa-hoc?category=ban-hang" },
  { name: "Thiết Kế Và Đồ Họa", href: "/khoa-hoc?category=thiet-ke-do-hoa" },
];

export function Header() {
  const [showCourseMenu, setShowCourseMenu] = useState(false);
  const [showPackageMenu, setShowPackageMenu] = useState(false);
  const [showGuideMenu, setShowGuideMenu] = useState(false);

  return (
    <header className="bg-brand text-white sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-2xl">🎓</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold">CHỢ</span>
              <span className="text-lg font-bold -mt-1">KHÓA HỌC</span>
            </div>
          </Link>

          {/* Main Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Khóa học Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setShowCourseMenu(true)}
              onMouseLeave={() => setShowCourseMenu(false)}
            >
              <button className="px-4 py-2 hover:bg-white/10 rounded flex items-center gap-1 font-medium transition-colors">
                Khóa học
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {showCourseMenu && (
                <div className="absolute top-full left-0 mt-0 bg-white text-gray-900 rounded-lg shadow-xl min-w-[250px] py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {COURSE_CATEGORIES.map((category, index) => (
                    <div key={index} className="relative group/item">
                      <Link 
                        href={category.href}
                        className="block px-4 py-2 hover:bg-gray-100 transition-colors flex items-center justify-between"
                      >
                        <span>{category.name}</span>
                        {category.submenu && <ChevronDown className="w-4 h-4 -rotate-90" />}
                      </Link>
                      
                      {/* Submenu */}
                      {category.submenu && (
                        <div className="absolute left-full top-0 ml-1 bg-white rounded-lg shadow-xl min-w-[200px] py-2 opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200">
                          {category.submenu.map((sub, subIndex) => (
                            <Link 
                              key={subIndex}
                              href={sub.href}
                              className="block px-4 py-2 hover:bg-gray-100 transition-colors"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Gói khóa học Dropdown */}
            {/* <div 
              className="relative"
              onMouseEnter={() => setShowPackageMenu(true)}
              onMouseLeave={() => setShowPackageMenu(false)}
            >
              <button className="px-4 py-2 hover:bg-white/10 rounded flex items-center gap-1 font-medium transition-colors">
                Gói khóa học
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {showPackageMenu && (
                <div className="absolute top-full left-0 mt-0 bg-white text-gray-900 rounded-lg shadow-xl min-w-[200px] py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <Link href="/membership/super-vip" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                    Gói SIÊU VIP
                  </Link>
                  <Link href="/membership/diamond" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                    Gói Kim Cương
                  </Link>
                  <Link href="/membership/gold" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                    Gói Vàng
                  </Link>
                  <Link href="/membership/silver" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                    Gói Bạc
                  </Link>
                </div>
              )}
            </div> */}

{/*           
            <div 
              className="relative"
              onMouseEnter={() => setShowGuideMenu(true)}
              onMouseLeave={() => setShowGuideMenu(false)}
            >
              <button className="px-4 py-2 hover:bg-white/10 rounded flex items-center gap-1 font-medium transition-colors">
                Hướng dẫn
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {showGuideMenu && (
                <div className="absolute top-full left-0 mt-0 bg-white text-gray-900 rounded-lg shadow-xl min-w-[200px] py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <Link href="/guide/register" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                    Hướng dẫn đăng ký
                  </Link>
                  <Link href="/guide/payment" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                    Hướng dẫn thanh toán
                  </Link>
                  <Link href="/guide/learning" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                    Hướng dẫn học tập
                  </Link>
                  <Link href="/faq" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                    Câu hỏi thường gặp
                  </Link>
                </div>
              )}
            </div> */}

            {/* Góp Hội Viên */}
            {/* <Link href="/membership" className="px-4 py-2 hover:bg-white/10 rounded font-medium transition-colors">
              Góp Hội Viên
            </Link> */}
{/* Bài Viết */}
            <Link href="/blog" className="px-4 py-2 hover:bg-white/10 rounded font-medium transition-colors">
              Bài Viết
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search Icon */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white hover:bg-white/10 hover:text-white"
              aria-label="Tìm kiếm"
            >
              <Search className="w-5 h-5" />
            </Button>
            
            {/* Cart */}
            <Link href="/cart">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/10 hover:text-white relative"
                aria-label="Giỏ hàng"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </Button>
            </Link>

            {/* Login Button */}
            <Link href="/login">
              <Button 
                className="bg-white text-brand hover:bg-white/90 font-bold rounded-full px-6"
              >
                Đăng nhập
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
