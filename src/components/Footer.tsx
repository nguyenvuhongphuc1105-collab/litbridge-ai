import React from 'react';
import { Feather, Heart } from 'lucide-react';
import { WorkId } from '../types';

interface FooterProps {
  onSelectTab: (tab: string, workId?: WorkId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="mt-20 border-t border-[#E8DDCE] bg-[#FFFCF7] text-[#302A25]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Brand & Philosophy */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-md bg-[#69705A] text-[#FFFCF7] flex items-center justify-center">
                <Feather className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-[#302A25]">
                LITBRIDGE
              </span>
            </div>
            <p className="font-serif italic text-base text-[#302A25]/80 max-w-md leading-relaxed">
              "Đọc nguyên tác, đối chiếu bản dịch, khám phá những lớp nghĩa của văn chương."
            </p>
            <p className="text-xs text-[#302A25]/70 leading-relaxed max-w-lg">
              Sổ tay đọc văn học Anh – Việt đa phương thức được biên soạn chuyên biệt dành cho học sinh THPT Chuyên Văn và độc giả yêu thích thi pháp dịch thuật so sánh.
            </p>
          </div>

          {/* Column 2: Khám phá tác phẩm */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#69705A] mb-3">
              Tác phẩm Trọng tâm
            </h4>
            <ul className="space-y-2 text-sm text-[#302A25]/80">
              <li>
                <button 
                  onClick={() => onSelectTab('work', 'hamlet')}
                  className="hover:text-[#A66E53] transition-colors text-left"
                >
                  William Shakespeare — <em>Hamlet</em> (Hồi 3, Cảnh 1)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectTab('work', 'dream')}
                  className="hover:text-[#A66E53] transition-colors text-left"
                >
                  Martin Luther King Jr. — <em>I Have a Dream</em> (1963)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectTab('work', 'pi')}
                  className="hover:text-[#A66E53] transition-colors text-left"
                >
                  Yann Martel — <em>Trên xuồng cứu nạn</em> (Cuộc đời của Pi)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectTab('about')}
                  className="hover:text-[#A66E53] transition-colors text-left"
                >
                  Phương pháp đọc đối chiếu Chuyên Văn
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Tiện ích & Nguồn */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#69705A] mb-3">
              Công cụ & Hỗ trợ
            </h4>
            <ul className="space-y-2 text-sm text-[#302A25]/80">
              <li>
                <button 
                  onClick={() => onSelectTab('notebook')}
                  className="hover:text-[#A66E53] transition-colors text-left"
                >
                  Sổ tay cá nhân & Thẻ ghi nhớ
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectTab('feedback')}
                  className="hover:text-[#A66E53] transition-colors text-left"
                >
                  Thư mục nguồn ngữ liệu & Góp ý
                </button>
              </li>
              <li>
                <span className="text-xs text-[#302A25]/60 block mt-2">
                  Tương thích hoàn hảo máy tính, iPad và thiết bị di động.
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-[#E8DDCE]/60 flex flex-col sm:flex-row items-center justify-between text-xs text-[#302A25]/60">
          <p>© {new Date().getFullYear()} LITBRIDGE — Sổ tay Văn học Anh - Việt. Thiết kế vì nền tảng tư duy Chuyên Văn sâu sắc.</p>
          <p className="mt-2 sm:mt-0 flex items-center space-x-1">
            <span>Thiết kế thanh lịch, trang nhã</span>
            <span className="text-[#A66E53]">•</span>
            <span>Bảo vệ quyền riêng tư người học</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
