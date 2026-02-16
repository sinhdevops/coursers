export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail: string;
  author: string;
  date: string;
  category: string;
  readTime: number; // in minutes
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Hướng dẫn mua khóa học tại Chợ Khóa Học",
    slug: "huong-dan-mua-khoa-hoc",
    excerpt: "Hướng dẫn chi tiết từng bước để mua và thanh toán khóa học tại Chợ Khóa Học một cách nhanh chóng và dễ dàng.",
    content: "Nội dung chi tiết về cách mua khóa học...",
    thumbnail: "https://placehold.co/800x450/306e51/white?text=Huong+Dan+Mua+Khoa+Hoc",
    author: "Chợ Khóa Học",
    date: "2026-02-10",
    category: "Hướng dẫn",
    readTime: 5
  },
  {
    id: "2",
    title: "Hướng dẫn Fix Lag khi xem video học tập",
    slug: "huong-dan-fix-lag-khi-xem-video",
    excerpt: "Giải pháp khắc phục tình trạng giật lag khi xem video khóa học để có trải nghiệm học tập tốt nhất.",
    content: "Nội dung chi tiết về cách fix lag...",
    thumbnail: "https://placehold.co/800x450/306e51/white?text=Fix+Lag+Video",
    author: "Admin",
    date: "2026-02-09",
    category: "Hướng dẫn",
    readTime: 4
  },
  {
    id: "3",
    title: "Hướng dẫn xóa bộ nhớ đệm trình duyệt",
    slug: "huong-dan-xoa-bo-nho-dem",
    excerpt: "Cách xóa cache và cookies trên các trình duyệt phổ biến để cải thiện hiệu suất xem video.",
    content: "Nội dung chi tiết về cách xóa cache...",
    thumbnail: "https://placehold.co/800x450/306e51/white?text=Xoa+Cache",
    author: "Admin",
    date: "2026-02-08",
    category: "Hướng dẫn",
    readTime: 3
  },
  {
    id: "4",
    title: "10 kỹ năng Marketing Online cần thiết năm 2026",
    slug: "10-ky-nang-marketing-online-2026",
    excerpt: "Tổng hợp những kỹ năng Marketing Online quan trọng nhất mà bạn cần nắm vững để thành công trong năm 2026.",
    content: "Nội dung chi tiết về kỹ năng marketing...",
    thumbnail: "https://placehold.co/800x450/306e51/white?text=Marketing+2026",
    author: "Nguyễn Văn A",
    date: "2026-02-07",
    category: "Marketing",
    readTime: 8
  },
  {
    id: "5",
    title: "Bí quyết học tiếng Anh hiệu quả cho người đi làm",
    slug: "bi-quyet-hoc-tieng-anh-hieu-qua",
    excerpt: "Phương pháp học tiếng Anh phù hợp với người đi làm, giúp bạn cải thiện kỹ năng giao tiếp trong thời gian ngắn.",
    content: "Nội dung chi tiết về học tiếng Anh...",
    thumbnail: "https://placehold.co/800x450/306e51/white?text=Hoc+Tieng+Anh",
    author: "Trần Thị B",
    date: "2026-02-06",
    category: "Ngoại ngữ",
    readTime: 6
  },
  {
    id: "6",
    title: "Cách kiếm tiền online với Dropshipping 2026",
    slug: "kiem-tien-online-dropshipping-2026",
    excerpt: "Hướng dẫn chi tiết cách bắt đầu kinh doanh Dropshipping từ con số 0, không cần vốn lớn.",
    content: "Nội dung chi tiết về dropshipping...",
    thumbnail: "https://placehold.co/800x450/306e51/white?text=Dropshipping",
    author: "Lê Văn C",
    date: "2026-02-05",
    category: "Kiếm tiền online",
    readTime: 10
  },
  {
    id: "7",
    title: "Excel nâng cao: 15 công thức thường dùng nhất",
    slug: "excel-nang-cao-15-cong-thuc",
    excerpt: "Tổng hợp 15 công thức Excel được sử dụng nhiều nhất trong công việc văn phòng và kế toán.",
    content: "Nội dung chi tiết về Excel...",
    thumbnail: "https://placehold.co/800x450/306e51/white?text=Excel+Tips",
    author: "Phạm Thị D",
    date: "2026-02-04",
    category: "Tin học văn phòng",
    readTime: 7
  },
  {
    id: "8",
    title: "Thiết kế logo chuyên nghiệp với Adobe Illustrator",
    slug: "thiet-ke-logo-adobe-illustrator",
    excerpt: "Hướng dẫn từng bước thiết kế logo chuyên nghiệp bằng Adobe Illustrator cho người mới bắt đầu.",
    content: "Nội dung chi tiết về thiết kế logo...",
    thumbnail: "https://placehold.co/800x450/306e51/white?text=Logo+Design",
    author: "Ngô Văn E",
    date: "2026-02-03",
    category: "Thiết kế",
    readTime: 12
  },
];

export const BLOG_CATEGORIES = [
  "Tất cả",
  "Hướng dẫn",
  "Marketing",
  "Ngoại ngữ",
  "Kiếm tiền online",
  "Tin học văn phòng",
  "Thiết kế",
  "Kinh doanh",
  "Phát triển bản thân",
];
