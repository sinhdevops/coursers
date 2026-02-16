import Link from "next/link"
import Image from "next/image"
import { Calendar, User, Clock } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { BlogPost } from "@/mock/blog.mock"

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Card className="rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group">
      <Link href={`/blog/${post.slug}`}>
        <div className="relative aspect-video overflow-hidden bg-gray-100">
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
      </Link>

      <CardContent className="p-4">
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="px-2 py-1 bg-brand/10 text-brand rounded font-semibold">
            {post.category}
          </span>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{new Date(post.date).toLocaleDateString('vi-VN')}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{post.readTime} phút đọc</span>
          </div>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h3 className="font-bold text-lg line-clamp-2 mb-2 hover:text-brand transition-colors min-h-[3.5rem]">
            {post.title}
          </h3>
        </Link>

        <p className="text-sm text-gray-600 line-clamp-3 mb-3">
          {post.excerpt}
        </p>
      </CardContent>

      <CardFooter className="px-4 pb-4 pt-0">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <User className="w-4 h-4" />
          <span>{post.author}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
