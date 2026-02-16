import { Sparkles, ChevronRight, GraduationCap, Play, ShieldCheck, Star } from "lucide-react";

export function HeroBanner() {
    return (
     <section className="relative bg-brand min-h-screen flex flex-col justify-center px-6 md:px-20 pt-24 pb-32 overflow-hidden">
      {/* Các hạt sáng trang trí */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#a7f3d0]/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-emerald-400/10 rounded-full blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#a7f3d0] text-sm font-bold mb-8">
            <Sparkles className="w-4 h-4" /> Top 1 Nền tảng học tập 2025
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-8">
            Chợ Khóa Học <br />
            Học Kỹ Năng <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-300 to-teal-100">Cùng Chuyên Gia</span>
          </h1>
          
          <p className="text-emerald-50/80 text-lg md:text-xl font-medium mb-12 max-w-xl leading-relaxed">
            Sở hữu kho tàng tri thức với hơn 1,500+ khóa học chất lượng cao. Video sắc nét, tài liệu chi tiết và lộ trình học bài bản.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 mb-16">
            <button className="px-10 py-5 btn-primary text-white font-bold rounded-2xl flex items-center justify-center gap-2 text-lg">
              Bắt đầu học ngay <ChevronRight className="w-5 h-5" />
            </button>
            <button className="px-10 py-5 bg-white/5 border border-white/20 text-white font-bold rounded-2xl hover:bg-white/10 transition-all text-lg">
              Tìm khóa học
            </button>
          </div>

          <div className="flex flex-wrap gap-8 text-white/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 glass-card rounded-xl flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-emerald-300" />
              </div>
              <div className="text-sm">
                <p className="font-bold text-white">5,000+</p>
                <p className="opacity-70 text-xs uppercase tracking-wider">Học viên</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 glass-card rounded-xl flex items-center justify-center">
                <Play className="w-5 h-5 text-emerald-300" />
              </div>
              <div className="text-sm">
                <p className="font-bold text-white">1,500+</p>
                <p className="opacity-70 text-xs uppercase tracking-wider">Khóa học</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 glass-card rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-emerald-300" />
              </div>
              <div className="text-sm">
                <p className="font-bold text-white">Uy tín</p>
                <p className="opacity-70 text-xs uppercase tracking-wider">Bảo mật</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block relative">
          <div className="relative z-10 p-4 glass-card rounded-[40px] rotate-2 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" 
              alt="Learning environment" 
              className="rounded-[30px] w-full h-[550px] object-cover shadow-2xl"
            />
            {/* Overlay badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4 animate-bounce-slow">
              <div className="bg-emerald-100 p-3 rounded-2xl">
                <Star className="w-6 h-6 text-[#306E51] fill-current" />
              </div>
              <div>
                <p className="text-[#306E51] font-bold text-lg">4.9/5.0</p>
                <p className="text-gray-500 text-xs font-medium uppercase">Đánh giá trung bình</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
    );
}