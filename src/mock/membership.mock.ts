export interface MembershipTier {
  id: string;
  name: string;
  coursesPerDay: number;
  maxValue: number;
  totalCourses: number;
  avgCost: number;
  duration: string;
  price: number;
  features: string[];
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "super-vip",
    name: "SIÊU VIP",
    coursesPerDay: 6,
    maxValue: 500000,
    totalCourses: 2160,
    avgCost: 925,
    duration: "12 tháng",
    price: 1999000,
    features: [
      "Được đăng ký miễn phí 06 khóa học/ngày với các khóa học có giá trị từ 0 - 500,000 VNĐ",
      "Nhận tổng cộng 2,160 khóa học khi đăng ký gói 12 tháng",
      "Chi phí trung bình chỉ từ 925 VNĐ/khóa học",
      "Khóa học đã đăng ký sẽ được sở hữu trọn đời"
    ]
  },
  {
    id: "diamond",
    name: "Kim Cương",
    coursesPerDay: 5,
    maxValue: 250000,
    totalCourses: 900,
    avgCost: 998,
    duration: "6 tháng",
    price: 898000,
    features: [
      "Được đăng ký miễn phí 05 khóa học/ngày với các khóa học có giá trị từ 0 - 250,000 VNĐ",
      "Nhận tổng cộng 900 khóa học khi đăng ký gói 6 tháng",
      "Chi phí trung bình chỉ từ 998 VNĐ/khóa học",
      "Khóa học đã đăng ký sẽ được sở hữu trọn đời"
    ]
  },
  {
    id: "gold",
    name: "Vàng",
    coursesPerDay: 4,
    maxValue: 200000,
    totalCourses: 720,
    avgCost: 1109,
    duration: "6 tháng",
    price: 798000,
    features: [
      "Được đăng ký miễn phí 04 khóa học/ngày với các khóa học có giá trị từ 0 - 200,000 VNĐ",
      "Nhận tổng cộng 720 khóa học khi đăng ký gói 6 tháng",
      "Chi phí trung bình chỉ từ 1,109 VNĐ/khóa học",
      "Khóa học đã đăng ký sẽ được sở hữu trọn đời"
    ]
  },
  {
    id: "silver",
    name: "Bạc",
    coursesPerDay: 3,
    maxValue: 150000,
    totalCourses: 540,
    avgCost: 1294,
    duration: "6 tháng",
    price: 698000,
    features: [
      "Được đăng ký miễn phí 03 khóa học/ngày với các khóa học có giá trị từ 0 - 150,000 VNĐ",
      "Nhận tổng cộng 540 khóa học khi đăng ký gói 6 tháng",
      "Chi phí trung bình chỉ từ 1,294 VNĐ/khóa học",
      "Khóa học đã đăng ký sẽ được sở hữu trọn đời"
    ]
  }
];
