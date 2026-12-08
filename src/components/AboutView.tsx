import React from 'react';
import { 
  Compass, BookOpen, Feather, HelpCircle, Volume2, Bookmark, 
  GitBranch, Sparkles, CheckCircle2, ShieldAlert, ArrowRight
} from 'lucide-react';
import { ABOUT_CONTENT } from '../data/aboutData';
import { WorkId } from '../types';

interface AboutViewProps {
  onSelectTab: (tab: string, workId?: WorkId) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onSelectTab }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      
      {/* Header Banner */}
      <div className="bg-[#FFFCF7] p-6 sm:p-10 rounded-3xl border border-[#E8DDCE] shadow-xs space-y-4">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#69705A]">
          <Feather className="w-4 h-4" />
          <span>Về dự án học thuật</span>
        </div>
        
        <h1 className="font-serif text-4xl sm:text-4xl font-bold text-[#302A25]">
          Giới thiệu Sổ tay LITBRIDGE
        </h1>

        <p className="font-serif italic text-xl sm:text-2xl text-[#69705A]">
          "{ABOUT_CONTENT.subTagline}"
        </p>

        <p className="text-sm sm:text-base text-[#302A25]/80 leading-relaxed pt-2">
          <strong>Đối tượng trọng tâm:</strong> {ABOUT_CONTENT.targetAudience}
        </p>
      </div>

      {/* Vì sao có LitBridge & lợi ích cho từng nhóm người dùng */}
      <section className="bg-[#FFFCF7] p-6 sm:p-10 rounded-3xl border border-[#E8DDCE] shadow-xs space-y-8">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#302A25] leading-tight">
          {ABOUT_CONTENT.story.title}
        </h2>

        <div className="space-y-3">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#69705A]">
            {ABOUT_CONTENT.story.whyTitle}
          </h3>
          {ABOUT_CONTENT.story.why.map((paragraph) => (
            <p key={paragraph} className="text-base sm:text-lg text-[#302A25]/90 leading-relaxed font-serif">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#69705A]">
            {ABOUT_CONTENT.story.benefitsTitle}
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ABOUT_CONTENT.story.benefits.map((benefit) => (
              <li key={benefit.audience} className="p-5 rounded-2xl bg-[#F7F3EB]/70 border border-[#E8DDCE] space-y-2">
                <p className="font-serif font-bold text-lg text-[#A66E53]">{benefit.audience}</p>
                <p className="text-sm sm:text-base text-[#302A25]/90 leading-relaxed">{benefit.text}</p>
              </li>
            ))}
          </ul>
          <p className="text-base sm:text-lg text-[#302A25]/90 leading-relaxed font-serif pt-2">
            {ABOUT_CONTENT.story.closing}
          </p>
        </div>
      </section>

      {/* Ý nghĩa của việc đọc đối chiếu Anh - Việt */}
      <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-6">
        <div className="space-y-2 border-b border-[#E8DDCE] pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#A66E53]">
            Triết lý Sư phạm Chuyên Văn
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#302A25]">
            Ý nghĩa của việc Đọc Đối chiếu Nguyên tác và Bản dịch
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_CONTENT.corePurposes.map((purpose, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#F7F3EB]/60 border border-[#E8DDCE] space-y-2">
              <span className="w-7 h-7 rounded-full bg-[#69705A] text-[#FFFCF7] text-sm font-bold flex items-center justify-center">
                0{idx + 1}
              </span>
              <h4 className="font-serif font-bold text-lg text-[#302A25]">
                {purpose.title}
              </h4>
              <p className="text-sm text-[#302A25]/80 leading-relaxed">
                {purpose.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Hướng dẫn chi tiết từng chức năng */}
      <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-6">
        <div className="space-y-2 border-b border-[#E8DDCE] pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#69705A]">
            Cẩm nang Thao tác
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#302A25]">
            Hướng dẫn Sử dụng các Chức năng Chính
          </h2>
        </div>

        <div className="space-y-4">
          {ABOUT_CONTENT.featureInstructions.map((item) => (
            <div 
              key={item.step} 
              className="p-4 sm:p-5 rounded-xl border border-[#E8DDCE] bg-[#FFFCF7] hover:border-[#69705A]/40 transition-colors flex items-start space-x-4"
            >
              <span className="font-mono text-sm font-bold text-[#69705A] bg-[#F7F3EB] px-2.5 py-1 rounded-md border border-[#E8DDCE] shrink-0 mt-0.5">
                {item.step}
              </span>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-lg text-[#302A25]">
                  {item.title}
                </h4>
                <p className="text-sm sm:text-base text-[#302A25]/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Thông tin minh bạch về nguồn ngữ liệu */}
      <div className="bg-[#F7F3EB] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#A66E53]">
          <ShieldAlert className="w-4 h-4" />
          <span>{ABOUT_CONTENT.transparencyNotice.title}</span>
        </div>
        <p className="text-sm sm:text-base text-[#302A25]/90 leading-relaxed">
          {ABOUT_CONTENT.transparencyNotice.content}
        </p>
        <div className="pt-2 flex justify-end">
          <button
            onClick={() => onSelectTab('feedback')}
            className="text-sm font-semibold text-[#69705A] hover:underline flex items-center space-x-1"
          >
            <span>Xem danh mục thư mục tài liệu tham khảo chi tiết</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};
