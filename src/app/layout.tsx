import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: "Chợ Khóa Học - Chia Sẻ Khóa Học UY TÍN, ĐẦY ĐỦ, CHẤT LƯỢNG",
  description: "Khóa học đầy đủ video và tài liệu, uy tín hàng đầu, giá bán ưu đãi tốt nhất thị trường. Học kỹ năng mới cùng chuyên gia.",
  alternates: {
    canonical: "https://chokhoahoc.com",
  },
  openGraph: {
    title: "Chợ Khóa Học - Chia Sẻ Khóa Học UY TÍN, ĐẦY ĐỦ, CHẤT LƯỢNG",
    description: "Khóa học đầy đủ video và tài liệu, uy tín hàng đầu, giá bán ưu đãi tốt nhất thị trường",
    url: "https://chokhoahoc.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col bg-gray-50`}>
        <Header />
        <main className="">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
