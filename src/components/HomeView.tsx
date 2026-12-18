import React from 'react';
import { 
  BookOpen, Sparkles, Volume2, Table, HelpCircle, ArrowRight, 
  Feather, Bookmark, Quote, CheckCircle2, ChevronRight, Layers, FileText
} from 'lucide-react';
import { WorkId } from '../types';
import { getWork, WORKS } from '../data';
import { UsageGuide } from './home/UsageGuide';

interface HomeViewProps {
  onStartReading: (workId?: WorkId) => void;
  onSelectTab: (tab: string, workId?: WorkId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onStartReading, onSelectTab }) => {
  return (
    <div className="space-y-16">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-b from-[#FFFCF7] to-[#F7F3EB] border border-[#E8DDCE] p-8 sm:p-14 lg:p-16 shadow-xs">
        
        {/* Subtle decorative background touches */}
        <div className="absolute top-6 right-8 text-[#E8DDCE]/60 select-none pointer-events-none hidden sm:block">
          <Feather className="w-48 h-48 transform rotate-12 stroke-[0.75]" />
        </div>

        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#E8DDCE]/70 border border-[#E8DDCE] text-sm font-semibold text-[#302A25]">
            <Sparkles className="w-3.5 h-3.5 text-[#A66E53]" />
            <span>Sổ tay Văn học Anh – Việt Đa phương thức</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#302A25] tracking-tight leading-tight">
            LITBRIDGE
          </h1>

          <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#69705A] leading-relaxed">
            "Đọc nguyên tác, đối chiếu bản dịch, khám phá những tầng nghĩa của văn chương."
          </p>

          <p className="text-base sm:text-lg text-[#302A25]/80 leading-relaxed max-w-2xl">
            Được phát triển với trọng tâm là học sinh THPT chuyên Văn và giáo viên Ngữ văn, LitBridge là cầu nối giữa nguyên tác tiếng Anh và bản dịch tiếng Việt, giữa người dạy và người học. Thông qua hệ thống học liệu đa phương thức, chú giải tương tác và các công cụ hỗ trợ học tập, LitBridge hướng đến nâng cao năng lực đọc hiểu chuyên sâu, mở rộng nguồn học liệu giảng dạy, đồng thời tạo cơ hội tiếp cận nguyên tác cho mọi học sinh THPT yêu thích văn học và ngôn ngữ.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onStartReading('hamlet')}
              className="px-7 py-3.5 rounded-xl bg-[#69705A] text-[#FFFCF7] font-semibold text-base hover:bg-[#585e4b] transition-all shadow-sm flex items-center space-x-2 group"
            >
              <span>Bắt đầu đọc</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onSelectTab('about')}
              className="px-6 py-3.5 rounded-xl border border-[#E8DDCE] bg-[#FFFCF7] text-[#302A25] font-medium text-base hover:bg-[#E8DDCE]/40 transition-colors"
            >
              Phương pháp & Hướng dẫn
            </button>
          </div>
        </div>
      </section>

      {/* USAGE GUIDE: three cards that open the Read / Ask AI / Practice guides */}
      <UsageGuide
        onStartReading={() => onStartReading('hamlet')}
        onOpenPracticeAssistant={() => onSelectTab('teaching-assistant')}
      />

      {/* THREE FEATURED WORKS CARDS */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E8DDCE] pb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#A66E53]">
              Ngữ liệu Trọng tâm
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#302A25]">
              {WORKS.length} Tác Phẩm Văn Học Đối Chiếu
            </h2>
          </div>
          <span className="text-sm text-[#302A25]/70 italic font-serif">
            Hamlet, I Have a Dream, Trên xuồng cứu nạn &amp; ngữ liệu mới bổ sung
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          
          {/* Card 1: Hamlet */}
          <div className="group rounded-3xl bg-[#FFFCF7] border border-[#E8DDCE] p-7 shadow-xs hover:shadow-md hover:border-[#69705A] transition-all duration-300 flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-28 h-28 bg-[#69705A]/5 rounded-bl-full pointer-events-none" />

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="whitespace-nowrap px-3 py-1 rounded-full text-sm font-bold bg-[#69705A]/15 text-[#69705A]">
                  {getWork('hamlet').genreLabel}
                </span>
                <span className="font-mono text-sm text-[#302A25]/60">
                  Act III, Scene 1
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25] group-hover:text-[#69705A] transition-colors">
                  Hamlet
                </h3>
                <p className="font-serif italic text-base text-[#A66E53] mt-0.5">
                  Độc thoại "Sống hay không sống" (To be, or not to be)
                </p>
                <p className="text-sm text-[#302A25]/70 font-medium mt-1">
                  William Shakespeare (1564 – 1616)
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#302A25]/80 leading-relaxed font-serif">
                Lời tự vấn hiện sinh bất hủ của hoàng tử Đan Mạch trước thực tại đen tối. Cuộc đấu tranh dữ dội giữa suy tưởng triết học và thôi thúc hành động quả quyết.
              </p>

              {/* Highlights tag list */}
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                <span className="px-2.5 py-1 rounded bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]">
                  Bản dịch Bùi Ý - Bùi Phụng
                </span>
                <span className="px-2.5 py-1 rounded bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]">
                  7 Nhóm từ vựng thi pháp
                </span>
                <span className="px-2.5 py-1 rounded bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]">
                  Kịch thơ không vần (Blank Verse)
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8DDCE]/70 flex items-center justify-between">
              <button
                onClick={() => onSelectTab('work', 'hamlet')}
                className="font-bold text-sm text-[#69705A] group-hover:text-[#302A25] flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <span>Mở tác phẩm Hamlet</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <span className="text-xs text-[#302A25]/60 italic font-serif">
                13 đoạn đối chiếu • 300 mục từ vựng
              </span>
            </div>
          </div>

          {/* Card 2: I Have a Dream */}
          <div className="group rounded-3xl bg-[#FFFCF7] border border-[#E8DDCE] p-7 shadow-xs hover:shadow-md hover:border-[#A66E53] transition-all duration-300 flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-28 h-28 bg-[#A66E53]/5 rounded-bl-full pointer-events-none" />

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="whitespace-nowrap px-3 py-1 rounded-full text-sm font-bold bg-[#A66E53]/15 text-[#A66E53]">
                  {getWork('dream').genreLabel}
                </span>
                <span className="font-mono text-sm text-[#302A25]/60">
                  Washington 1963
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25] group-hover:text-[#A66E53] transition-colors">
                  I Have a Dream
                </h3>
                <p className="font-serif italic text-base text-[#69705A] mt-0.5">
                  Tôi có một giấc mơ — Diễn văn lịch sử
                </p>
                <p className="text-sm text-[#302A25]/70 font-medium mt-1">
                  Martin Luther King Jr. (1929 – 1968)
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#302A25]/80 leading-relaxed font-serif">
                Áng văn chính luận mẫu mực của thế kỷ 20 kết hợp tài tình giữa ngôn ngữ luật pháp, điển tích Kinh thánh và ngọn lửa khát vọng bình đẳng chủng tộc bất bạo động.
              </p>

              {/* Highlights tag list */}
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                <span className="px-2.5 py-1 rounded bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]">
                  Phân biệt từ 'hamlet' (thôn xóm)
                </span>
                <span className="px-2.5 py-1 rounded bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]">
                  Ẩn dụ tài chính & Hối phiếu
                </span>
                <span className="px-2.5 py-1 rounded bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]">
                  Nghệ thuật điệp ngữ Anaphora
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8DDCE]/70 flex items-center justify-between">
              <button
                onClick={() => onSelectTab('work', 'dream')}
                className="font-bold text-sm text-[#A66E53] group-hover:text-[#302A25] flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <span>Mở tác phẩm I Have a Dream</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <span className="text-xs text-[#302A25]/60 italic font-serif">
                11 đoạn đối chiếu • 108 mục từ vựng
              </span>
            </div>
          </div>

          {/* Card 3: Trên xuồng cứu nạn (Cuộc đời của Pi) */}
          <div className="group rounded-3xl bg-[#FFFCF7] border border-[#E8DDCE] p-7 shadow-xs hover:shadow-md hover:border-[#3D5A80] transition-all duration-300 flex flex-col justify-between space-y-6 relative overflow-hidden md:col-span-2 lg:col-span-1">
            <div className="absolute top-0 right-0 w-28 h-28 bg-[#3D5A80]/5 rounded-bl-full pointer-events-none" />

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="whitespace-nowrap px-3 py-1 rounded-full text-sm font-bold bg-[#3D5A80]/15 text-[#3D5A80]">
                  {getWork('pi').genreLabel}
                </span>
                <span className="font-mono text-sm text-[#302A25]/60">
                  Life of Pi (2001)
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25] group-hover:text-[#3D5A80] transition-colors">
                  Trên xuồng cứu nạn
                </h3>
                <p className="font-serif italic text-base text-[#69705A] mt-0.5">
                  Trích tiểu thuyết "Cuộc đời của Pi"
                </p>
                <p className="text-sm text-[#302A25]/70 font-medium mt-1">
                  Yann Martel (1963) • Dịch giả Trịnh Lữ
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#302A25]/80 leading-relaxed font-serif">
                Bức tranh thiên nhiên biển trời biến ảo và cuộc đấu tranh tâm lí đầy nghịch lí của cậu bé Pi giữa Thái Bình Dương, kết tinh thành triết lí sinh tồn "ván cờ kì chung cục".
              </p>

              {/* Highlights tag list */}
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                <span className="px-2.5 py-1 rounded bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]">
                  Bản dịch Trịnh Lữ
                </span>
                <span className="px-2.5 py-1 rounded bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]">
                  Hình học kẻ đắm tàu
                </span>
                <span className="px-2.5 py-1 rounded bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]">
                  Nghịch lí & Dao động con lắc
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8DDCE]/70 flex items-center justify-between">
              <button
                onClick={() => onSelectTab('work', 'pi')}
                className="font-bold text-sm text-[#3D5A80] group-hover:text-[#302A25] flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <span>Mở Trên xuồng cứu nạn</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <span className="text-xs text-[#302A25]/60 italic font-serif">
                7 đoạn đối chiếu • 267 mục từ vựng
              </span>
            </div>
          </div>

        </div>

        {/* Works imported from vocabulary files */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#69705A]">Ngữ liệu mới bổ sung</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {WORKS.filter((work) => work.brief).map((work) => (
              <button
                key={work.id}
                onClick={() => onSelectTab('work', work.id)}
                className="group text-left rounded-2xl bg-[#FFFCF7] border border-[#E8DDCE] p-5 shadow-xs hover:shadow-md hover:border-[#69705A] transition-all space-y-2 cursor-pointer"
              >
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-sm font-bold ${work.badgeClass}`}>
                  {work.genreLabel}
                </span>
                <h4 className="font-serif text-2xl font-bold text-[#302A25] group-hover:text-[#69705A] transition-colors">
                  {work.title}
                </h4>
                <p className="text-sm text-[#302A25]/70 font-medium">{work.navHint}</p>
                <p className="text-xs text-[#302A25]/60 italic font-serif flex items-center justify-between pt-1">
                  <span>
                    {[work.paragraphs.length > 0 ? `${work.paragraphs.length} đoạn đối chiếu` : '', work.words.length > 0 ? `${work.words.length} mục từ vựng` : ''].filter(Boolean).join(' • ')}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4 CORE FUNCTION STEPS GUIDE */}
      <section className="bg-[#FFFCF7] rounded-3xl border border-[#E8DDCE] p-8 sm:p-12 shadow-xs space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#69705A]">
            Chu trình Học tập Khép kín
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#302A25]">
            4 Thao tác Nền tảng trên LITBRIDGE
          </h2>
          <p className="text-sm sm:text-base text-[#302A25]/75">
            Từ đọc hiểu bề mặt ngôn từ đến thẩm thấu chiều sâu tư tưởng và cấu trúc thi pháp.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Step 1: Click word & audio */}
          <div className="p-5 rounded-2xl bg-[#F7F3EB]/60 border border-[#E8DDCE] space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#69705A]/15 text-[#69705A] flex items-center justify-center">
                <Volume2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-[#69705A]">BƯỚC 01</span>
              <h4 className="font-serif font-bold text-xl text-[#302A25]">
                Bấm từ & Nghe Audio
              </h4>
              <p className="text-sm text-[#302A25]/80 leading-relaxed">
                Bấm vào bất kỳ từ/cụm từ gạch chân nào trong bài đọc để mở Thẻ tra cứu tức thì: nghe phát âm bản ngữ, xem nghĩa ngữ cảnh và bản dịch SGK.
              </p>
            </div>
            <div className="pt-2 text-xs text-[#69705A] font-medium flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Không cần chuyển trang</span>
            </div>
          </div>

          {/* Step 2: Compare translations */}
          <div className="p-5 rounded-2xl bg-[#F7F3EB]/60 border border-[#E8DDCE] space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#A66E53]/15 text-[#A66E53] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-[#A66E53]">BƯỚC 02</span>
              <h4 className="font-serif font-bold text-xl text-[#302A25]">
                Đối chiếu Song ngữ
              </h4>
              <p className="text-sm text-[#302A25]/80 leading-relaxed">
                Đọc song song hai cột trên máy tính hoặc mở ngăn kéo đoạn trên điện thoại. So sánh dụng công dịch thuật và những biến đổi sắc thái.
              </p>
            </div>
            <div className="pt-2 text-xs text-[#A66E53] font-medium flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Nghe audio từng đoạn</span>
            </div>
          </div>

          {/* Step 3: Vocab Table */}
          <div className="p-5 rounded-2xl bg-[#F7F3EB]/60 border border-[#E8DDCE] space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#69705A]/15 text-[#69705A] flex items-center justify-center">
                <Table className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-[#69705A]">BƯỚC 03</span>
              <h4 className="font-serif font-bold text-xl text-[#302A25]">
                Bảng Từ & Thuật Ngữ
              </h4>
              <p className="text-sm text-[#302A25]/80 leading-relaxed">
                Nhìn bao quát hệ thống 7 nhóm từ vựng và thuật ngữ thi pháp; tra cứu nghĩa trong ngữ cảnh, đối chiếu cách dịch SGK và phân tích nghệ thuật.
              </p>
            </div>
            <div className="pt-2 text-xs text-[#69705A] font-medium flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Phân chia 7 nhóm rõ ràng</span>
            </div>
          </div>

          {/* Step 4: Quiz & Notebook */}
          <div className="p-5 rounded-2xl bg-[#F7F3EB]/60 border border-[#E8DDCE] space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#A66E53]/15 text-[#A66E53] flex items-center justify-center">
                <HelpCircle className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-[#A66E53]">BƯỚC 04</span>
              <h4 className="font-serif font-bold text-xl text-[#302A25]">
                Quiz & Sổ tay Ôn tập
              </h4>
              <p className="text-sm text-[#302A25]/80 leading-relaxed">
                Thử sức với các dạng câu hỏi trắc nghiệm, ghép cặp chạm và điền từ. Tự động lưu lỗi sai và các mục từ tâm đắc vào Sổ tay cá nhân.
              </p>
            </div>
            <div className="pt-2 text-xs text-[#A66E53] font-medium flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Chấm điểm & giải thích rõ</span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
