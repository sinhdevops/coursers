import { TrendingUp, Globe, Lightbulb, Palette, Briefcase, Code, BookOpen, Camera, Database, HeartPulse, Music, Trophy } from "lucide-react"

const CATEGORY_ICONS = [
  { name: 'Kỹ năng mềm', icon: <BookOpen className="w-6 h-6" />, color: 'bg-orange-50 text-orange-600' },
  { name: 'Marketing', icon: <TrendingUp className="w-6 h-6" />, color: 'bg-blue-50 text-blue-600' },
  { name: 'Lập trình', icon: <Code className="w-6 h-6" />, color: 'bg-emerald-50 text-[#306E51]' },
  { name: 'Thiết kế', icon: <Palette className="w-6 h-6" />, color: 'bg-pink-50 text-pink-600' },
  { name: 'Ngoại ngữ', icon: <Globe className="w-6 h-6" />, color: 'bg-purple-50 text-purple-600' },
  { name: 'Kinh doanh', icon: <Briefcase className="w-6 h-6" />, color: 'bg-cyan-50 text-cyan-600' },
  { name: 'Dữ liệu', icon: <Database className="w-6 h-6" />, color: 'bg-indigo-50 text-indigo-600' },
  { name: 'Nhiếp ảnh', icon: <Camera className="w-6 h-6" />, color: 'bg-red-50 text-red-600' },
  { name: 'Âm nhạc', icon: <Music className="w-6 h-6" />, color: 'bg-yellow-50 text-yellow-700' },
  { name: 'Sức khỏe', icon: <HeartPulse className="w-6 h-6" />, color: 'bg-rose-50 text-rose-600' },
  { name: 'Luyện thi', icon: <Trophy className="w-6 h-6" />, color: 'bg-teal-50 text-teal-600' },
  { name: 'Khởi nghiệp', icon: <Lightbulb className="w-6 h-6" />, color: 'bg-amber-50 text-amber-600' },
];


export function CategoryGrid() {
  return (
    <section className="py-24 bg-[#f8faf9]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a3d2d] mb-6 tracking-tight">
            Khám Phá Danh Mục
          </h2>
          <p className="text-gray-500 text-lg font-medium leading-relaxed">
            Lựa chọn lĩnh vực bạn muốn theo đuổi và bắt đầu hành trình chinh phục kiến thức mới ngay hôm nay. 
            Chúng tôi có mọi thứ bạn cần để phát triển sự nghiệp.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {CATEGORY_ICONS.map((cat, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative h-full flex flex-col items-center p-8 bg-white rounded-[2rem] border border-gray-100 transition-all duration-500 hover:border-[#306E51]/30 hover:-translate-y-3 hover:shadow-[0_25px_50px_-12px_rgba(48,110,81,0.15)] overflow-hidden">
                {/* Decorative background glow on hover */}
                <div className="absolute -inset-1 bg-linear-to-b from-[#306E51]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className={`relative p-5 rounded-2xl mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${cat.color} shadow-sm`}>
                  {cat.icon}
                </div>
                
                <span className="relative font-bold text-[#1a3d2d] text-[15px] text-center transition-colors group-hover:text-[#306E51]">
                  {cat.name}
                </span>
                
                <div className="mt-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <span className="text-[10px] font-bold text-[#306E51] uppercase tracking-widest">Khám phá</span>
                  <div className="w-1 h-1 rounded-full bg-[#306E51]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
