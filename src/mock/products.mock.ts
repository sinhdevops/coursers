export interface Product {
  id: string;
  title: string;
  slug: string;
  price: number;
  originalPrice?: number;
  thumbnail: string;
  instructor: string;
  rating: number;
  reviewCount: number;
  students: number;
  category: string;
  description?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Khóa học Nhập Hàng Trung Quốc An Toàn – Tận Gốc",
    slug: "nhap-hang-trung-quoc-an-toan",
    price: 499000,
    originalPrice: 2000000,
    thumbnail: "https://placehold.co/600x400/306e51/white?text=Nhap+Hang+TQ",
    instructor: "Nguyễn Trí Long",
    rating: 4.8,
    reviewCount: 120,
    students: 3500,
    category: "business",
    description: "Học cách nhập hàng Trung Quốc an toàn, hiệu quả với kinh nghiệm thực tế từ chuyên gia."
  },
  {
    id: "2",
    title: "Bùng nổ doanh số bán hàng cùng Instagram",
    slug: "instagram-marketing-bung-no-doanh-so",
    price: 399000,
    originalPrice: 1500000,
    thumbnail: "https://placehold.co/600x400/306e51/white?text=Instagram",
    instructor: "Văn Thượng Hỉ",
    rating: 4.5,
    reviewCount: 85,
    students: 1200,
    category: "marketing",
    description: "Chiến lược Instagram Marketing hiệu quả để tăng doanh số bán hàng nhanh chóng."
  },
  {
    id: "3",
    title: "Dạy con phát triển toàn diện theo phương pháp Do Thái",
    slug: "day-con-phat-trien-toan-dien-phuong-phap-do-thai",
    price: 299000,
    originalPrice: 800000,
    thumbnail: "https://placehold.co/600x400/306e51/white?text=Parenting",
    instructor: "Lê Thị Minh Hoa",
    rating: 5.0,
    reviewCount: 200,
    students: 5000,
    category: "personal-development",
    description: "Phương pháp giáo dục con cái hiệu quả từ người Do Thái."
  },
  {
    id: "4",
    title: "Định khoản kế toán cho người mới bắt đầu",
    slug: "dinh-khoan-ke-toan-cho-nguoi-moi",
    price: 199000,
    originalPrice: 600000,
    thumbnail: "https://placehold.co/600x400/306e51/white?text=Accounting",
    instructor: "Phan Đắc Hoan",
    rating: 4.2,
    reviewCount: 50,
    students: 800,
    category: "office",
    description: "Học kế toán cơ bản, định khoản chính xác cho người mới bắt đầu."
  },
  {
    id: "5",
    title: "Dựng phim hoạt hình 3D (Phần 1)",
    slug: "dung-phim-hoat-hinh-3d-maya-online",
    price: 699000,
    originalPrice: 3000000,
    thumbnail: "https://placehold.co/600x400/306e51/white?text=3D+Animation",
    instructor: "Chợ Khóa Học",
    rating: 4.9,
    reviewCount: 300,
    students: 1500,
    category: "design",
    description: "Khóa học Maya 3D Animation từ cơ bản đến nâng cao."
  },
  {
    id: "6",
    title: "Email Marketing với công nghệ optin",
    slug: "email-marketing-optin-tu-dong-hoa",
    price: 250000,
    originalPrice: 1000000,
    thumbnail: "https://placehold.co/600x400/306e51/white?text=Email+Marketing",
    instructor: "Chợ Khóa Học",
    rating: 4.0,
    reviewCount: 30,
    students: 400,
    category: "marketing",
    description: "Tự động hóa Email Marketing với công nghệ optin hiện đại."
  },
  {
    id: "7",
    title: "Facebook Ads Cầm Tay Chỉ Việc Chuyên Sâu",
    slug: "facebook-ads-cam-tay-chi-viec",
    price: 599000,
    originalPrice: 2500000,
    thumbnail: "https://placehold.co/600x400/306e51/white?text=FB+Ads",
    instructor: "Lê Bá Tùng",
    rating: 4.7,
    reviewCount: 180,
    students: 2800,
    category: "marketing",
    description: "Chiến lược Facebook Ads hiệu quả, tối ưu chi phí quảng cáo."
  },
  {
    id: "8",
    title: "Khóa học Java Online Tiếng Việt toàn tập",
    slug: "java-online-vietjack-toan-tap",
    price: 799000,
    originalPrice: 3500000,
    thumbnail: "https://placehold.co/600x400/306e51/white?text=Java",
    instructor: "VietJack",
    rating: 4.6,
    reviewCount: 250,
    students: 4200,
    category: "it",
    description: "Học Java từ cơ bản đến nâng cao với VietJack."
  },
];

export interface Category {
  id: string;
  name: string;
  slug: string;
  count: number;
}

export const CATEGORIES: Category[] = [
  { id: "1", name: "Kiếm tiền online", slug: "kiem-tien-online", count: 450 },
  { id: "2", name: "Marketing online", slug: "marketing-online", count: 320 },
  { id: "3", name: "Tin học văn phòng", slug: "tin-hoc-van-phong", count: 280 },
  { id: "4", name: "Học ngoại ngữ", slug: "hoc-ngoai-ngu", count: 210 },
  { id: "5", name: "Phát triển bản thân", slug: "phat-trien-ban-than", count: 380 },
  { id: "6", name: "Thiết kế đồ họa", slug: "thiet-ke-do-hoa", count: 190 },
  { id: "7", name: "Kinh doanh", slug: "kinh-doanh", count: 340 },
  { id: "8", name: "Công nghệ thông tin", slug: "cong-nghe-thong-tin", count: 270 },
];
