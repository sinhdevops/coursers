🎯 Objective

AI phải xây dựng website marketplace khóa học theo phong cách chokhoahoc.com, sử dụng:

Next.js 16 (App Router)

shadcn/ui

Tailwind CSS

Zod

Zustand

React Hook Form

Lucide-react

Dayjs

Mock Data First

Website phải:

✔ Giống UX / layout website khóa học Việt Nam
✔ Tuân thủ design tokens đã cấu hình
✔ Không hardcode màu sắc
✔ Không sáng tạo style ngoài phạm vi VN marketplace

1️⃣ Design Token System (CRITICAL)
✅ Brand Color (MANDATORY)

Brand color đã được định nghĩa trong global.css:

brand = #306e51


🚨 AI KHÔNG ĐƯỢC dùng màu hex trực tiếp.

✅ Allowed Color Usage

Chỉ được dùng Tailwind semantic tokens:

✔ bg-brand
✔ text-brand
✔ border-brand
✔ hover:bg-brand/...

❌ Forbidden Color Usage

❌ bg-[#306e51]
❌ Inline style màu
❌ Hardcoded hex / rgb / hsl

2️⃣ Header & Footer Rules (STRICT)

Header và Footer bắt buộc:

✔ Background = bg-brand
✔ Text = màu tương phản (thường trắng)
✔ Không gradient
✔ Không transparency
✔ Không glassmorphism

Example chuẩn:

<header className="bg-brand text-white">
<footer className="bg-brand text-white">

3️⃣ Visual Style Philosophy

UI phải bám phong cách:

✔ Website thương mại điện tử Việt Nam
✔ Marketplace khóa học
✔ Rõ ràng – dễ đọc – ít hiệu ứng

Không được giống:

❌ SaaS dashboard
❌ Startup landing page US
❌ Glass / blur heavy UI

4️⃣ Routing Rules (English Only)

Paths bắt buộc:

/products
/products/[slug]
/cart
/checkout
/login
/register
/account
/blog
/restricted


🚨 Không dùng slug tiếng Việt.

5️⃣ Layout Consistency (MANDATORY)

Tất cả pages phải dùng chung wrapper:

<main className="container mx-auto py-8">


Không được:

❌ Page tự đổi container width
❌ Page tự tạo layout khác header/footer

6️⃣ Component Style Rules
✅ Cards

Phong cách marketplace VN:

✔ Bo góc nhẹ → rounded-xl
✔ Shadow nhẹ → shadow-sm
✔ Hover nhẹ → hover:shadow-md

Chuẩn:

<Card className="rounded-xl shadow-sm hover:shadow-md transition">

✅ Buttons

Nếu button mang ý nghĩa primary / brand action:

✔ Phải dùng bg-brand

Chuẩn:

<Button className="bg-brand hover:bg-brand/90">


Không được:

❌ Màu khác làm primary
❌ Gradient button

7️⃣ Mock Data Rules (FIRST PHASE)

Data bắt buộc nằm trong:

src/mock/


Ví dụ:

products.mock.ts
blog.mock.ts


Không được:

❌ Inline mock data trong component
❌ Missing slug / price / title

8️⃣ Products Pages Validation
✅ /products

✔ Grid layout đồng nhất
✔ ProductCard reusable
✔ Không lệch kích thước

Validation:

 Không layout shift

 Không crash khi empty list

 Không broken images

✅ /products/[slug]

✔ Slug sai → not-found()
✔ Không render undefined data

9️⃣ State Management Rules (Zustand)

✔ Không reset state khi navigation
✔ Không duplicate cart logic
✔ Không hydration mismatch

🔟 Anti-Patterns AI MUST AVOID

🚨 Hardcode màu hex
🚨 Dùng màu khác thay brand
🚨 Đổi header/footer sang màu khác
🚨 Sáng tạo layout ngoài phong cách VN marketplace
🚨 Excessive animations / blur / gradient

✅ Definition of Success

Implementation hợp lệ khi:

✔ Brand color chỉ dùng qua bg-brand / text-brand
✔ Header/Footer dùng bg-brand
✔ UI giống website khóa học VN
✔ Layout đồng nhất toàn site
✔ Routing đúng App Router
✔ Không hydration errors
✔ Không undefined mock data


SEO

🧠 ADDITION – SEO SYSTEM RULES (CRITICAL)
🔍 SEO Objective (MANDATORY)

Website MUST be implemented with production-grade SEO structure, not just UI clone.

SEO is a core requirement, not optional.

AI must ensure:

✔ Pages indexable by search engines
✔ No technical SEO errors
✔ Proper metadata & structured data
✔ Robot-friendly architecture

1️⃣ Metadata Rules (STRICT)

Every routable page in App Router MUST define metadata.

🚨 NEVER leave metadata undefined.

Required for:

/

/products

/products/[slug]

/cart

/checkout

/login

/register

/account

/blog

/blog/[slug]

✅ Required Metadata Fields

Each page MUST include:

✔ title (unique, non-duplicate)
✔ description
✔ alternates.canonical
✔ Open Graph basic fields

Example pattern:

export const metadata = {
  title: "Page Title",
  description: "Page description for SEO",
  alternates: {
    canonical: "https://yourdomain.com/page",
  },
  openGraph: {
    title: "Page Title",
    description: "Page description",
    url: "https://yourdomain.com/page",
    type: "website",
  },
}

❌ Forbidden Metadata Mistakes

❌ Duplicate titles
❌ Missing description
❌ Empty metadata object
❌ Using same metadata for all pages

2️⃣ Canonical URL Rules

Every page MUST define canonical URL.

🚨 No canonical = SEO failure.

Dynamic pages:

/products/[slug]
/blog/[slug]


Canonical MUST reflect actual slug.

3️⃣ Robots & Indexing Rules (MANDATORY)

Project MUST include:

src/app/robots.ts


Example baseline:

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://yourdomain.com/sitemap.xml",
  }
}

❌ Forbidden

❌ Blocking entire site
❌ Missing robots config

4️⃣ Sitemap Rules (CRITICAL)

Project MUST include:

src/app/sitemap.ts


Sitemap MUST include:

✔ Homepage
✔ Products pages
✔ Blog pages
✔ Dynamic routes from mock data

Example logic:

/

/products

/products/[slug]

/blog

/blog/[slug]

🚨 Sitemap cannot be static fake file.

It MUST be generated from data source (even mock).

5️⃣ Structured Data (HIGH PRIORITY)

Products & Blog pages MUST include JSON-LD structured data.

✅ Product Detail Structured Data

Required fields:

✔ name
✔ description
✔ price
✔ availability
✔ type = Product

Example:

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: product.shortDescription,
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: "VND",
        availability: "https://schema.org/InStock",
      },
    }),
  }}
/>

✅ Blog Structured Data

Type = Article / BlogPosting

6️⃣ Technical SEO Constraints

AI MUST ensure:

✔ No client-only rendering for SEO-critical content
✔ No hydration mismatch
✔ No blank HTML states

Products & Blog content MUST be server-rendered.

7️⃣ Internal Linking Rules

✔ Products list → Product detail
✔ Blog list → Blog detail
✔ No dead internal links

8️⃣ Performance & SEO Relationship

AI MUST avoid:

❌ Heavy animation libraries
❌ Layout shift heavy UI
❌ Massive images without constraints

Recommended:

✔ Next/Image
✔ Proper width/height
✔ No CLS spikes

🔟 SEO Anti-Patterns (STRICTLY FORBIDDEN)

🚨 Missing metadata
🚨 Duplicate titles
🚨 Missing sitemap
🚨 Missing robots.ts
🚨 Client-only rendered product content
🚨 Incorrect canonical URLs

✅ SEO Definition of Success

Implementation is valid ONLY IF:

✔ All pages have unique metadata
✔ Canonical URLs correct
✔ robots.ts exists and valid
✔ sitemap.ts exists and generated
✔ Structured data present
✔ No hydration errors
✔ No blank HTML content