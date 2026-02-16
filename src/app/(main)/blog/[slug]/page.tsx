import { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Calendar, User, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BLOG_POSTS } from "@/mock/blog.mock"

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>
}

async function getBlogPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  
  if (!post) {
    return {
      title: "Không tìm thấy bài viết",
    }
  }

  return {
    title: `${post.title} - Blog - Chợ Khóa Học`,
    description: post.excerpt,
    alternates: {
      canonical: `https://chokhoahoc.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://chokhoahoc.com/blog/${post.slug}`,
      type: "article",
      images: [post.thumbnail],
      publishedTime: post.date,
      authors: [post.author],
    },
  }
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    notFound()
  }

  // Get related posts (same category, exclude current)
  const relatedPosts = BLOG_POSTS
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <div>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: post.thumbnail,
            datePublished: post.date,
            author: {
              "@type": "Person",
              name: post.author,
            },
            publisher: {
              "@type": "Organization",
              name: "Chợ Khóa Học",
            },
          }),
        }}
      />

      {/* Back Button */}
      <Link href="/blog">
        <Button variant="ghost" className="mb-6 -ml-4 hover:text-brand">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại Blog
        </Button>
      </Link>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto">
        <div className="mb-6">
          <span className="inline-block px-3 py-1 bg-brand/10 text-brand rounded-full text-sm font-semibold mb-4">
            {post.category}
          </span>
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.date).toLocaleDateString('vi-VN', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} phút đọc</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-video rounded-xl overflow-hidden mb-8">
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            {post.excerpt}
          </p>
          
          <div className="text-gray-700 leading-relaxed space-y-4">
            <p>
              {post.content}
            </p>
            
            {/* Placeholder content */}
            <h2 className="text-2xl font-bold mt-8 mb-4">Giới thiệu</h2>
            <p>
              Trong bài viết này, chúng ta sẽ cùng tìm hiểu chi tiết về chủ đề {post.title.toLowerCase()}. 
              Đây là một chủ đề rất quan trọng và hữu ích cho những ai đang muốn phát triển kỹ năng của mình.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Nội dung chính</h2>
            <p>
              Để thành công trong lĩnh vực này, bạn cần nắm vững các kiến thức cơ bản và áp dụng 
              chúng vào thực tế một cách hiệu quả. Dưới đây là những điểm quan trọng bạn cần lưu ý:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Nắm vững kiến thức nền tảng</li>
              <li>Thực hành thường xuyên</li>
              <li>Học hỏi từ các chuyên gia</li>
              <li>Cập nhật xu hướng mới nhất</li>
              <li>Xây dựng portfolio cá nhân</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Kết luận</h2>
            <p>
              Hy vọng qua bài viết này, bạn đã có thêm nhiều kiến thức hữu ích về {post.title.toLowerCase()}. 
              Hãy tiếp tục theo dõi blog của chúng tôi để cập nhật thêm nhiều bài viết hay và bổ ích khác.
            </p>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="border-t pt-12">
            <h2 className="text-2xl font-bold mb-6">Bài viết liên quan</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <Link href={`/blog/${relatedPost.slug}`}>
                    <div className="relative aspect-video overflow-hidden rounded-t-xl">
                      <Image
                        src={relatedPost.thumbnail}
                        alt={relatedPost.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                  </Link>
                  <CardContent className="p-4">
                    <Link href={`/blog/${relatedPost.slug}`}>
                      <h3 className="font-bold line-clamp-2 hover:text-brand transition-colors">
                        {relatedPost.title}
                      </h3>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
