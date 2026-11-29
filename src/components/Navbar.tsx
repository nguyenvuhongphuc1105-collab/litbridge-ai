import React from 'react';
import { Feather, MessageSquare, Menu, Database } from 'lucide-react';
import { WorkId } from '../types';
import { SIDEBAR_ID } from './Sidebar';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string, workId?: WorkId) => void;
  onOpenDataManager: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onOpenDataManager,
  sidebarOpen,
  onToggleSidebar
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FFFCF7]/95 backdrop-blur-md border-b border-[#E8DDCE] shadow-xs">
      <div className="px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Left: sidebar toggle (below lg) + Logo & Brand */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={onToggleSidebar}
              aria-label="Mở menu"
              aria-controls={SIDEBAR_ID}
              aria-expanded={sidebarOpen}
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#302A25] hover:bg-[#E8DDCE] transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <button
              onClick={() => onSelectTab('home')}
              className="flex items-center space-x-3 group text-left min-w-0"
            >
              <div className="w-10 h-10 shrink-0 rounded-lg bg-[#69705A] text-[#FFFCF7] flex items-center justify-center shadow-xs group-hover:bg-[#585e4b] transition-colors">
                <Feather className="w-5 h-5 transform -rotate-12" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="font-display font-bold text-xl sm:text-2xl tracking-wider text-[#302A25]">
                    LITBRIDGE
                  </span>
                  <span className="hidden min-[400px]:inline text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-[#E8DDCE] text-[#302A25]">
                    Chuyên Văn
                  </span>
                </div>
                <p className="text-xs text-[#69705A] hidden sm:block font-serif italic">
                  Sổ tay Đọc Văn học Anh – Việt Đa phương thức
                </p>
              </div>
            </button>
          </div>

          {/* Right: Nguồn & Góp ý + Ngữ liệu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onSelectTab('feedback')}
              title="Nguồn & Góp ý"
              aria-current={currentTab === 'feedback' ? 'page' : undefined}
              className={`p-2 sm:px-3 rounded-lg text-sm font-medium transition-all flex items-center space-x-1.5 ${
                currentTab === 'feedback'
                  ? 'bg-[#E8DDCE] text-[#302A25] shadow-xs font-semibold'
                  : 'text-[#302A25]/80 hover:bg-[#F7F3EB] hover:text-[#302A25]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Nguồn & Góp ý</span>
            </button>

            <button
              onClick={onOpenDataManager}
              title="Quản lý & Kiểm tra Ngữ liệu"
              className="p-2 sm:px-3 rounded-lg border border-[#E8DDCE] bg-[#FFFCF7] text-[#69705A] hover:bg-[#E8DDCE]/50 transition-colors flex items-center space-x-1.5 text-sm font-medium"
            >
              <Database className="w-4 h-4" />
              <span className="hidden sm:inline">Ngữ liệu</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
