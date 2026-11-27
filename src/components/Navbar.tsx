import React, { useState } from 'react';
import { BookOpen, Feather, Bookmark, HelpCircle, MessageSquare, Menu, X, Database, Sparkles } from 'lucide-react';
import { WorkId } from '../types';
import { useNotebook } from '../context/NotebookContext';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string, workId?: WorkId) => void;
  activeWorkId: WorkId;
  onOpenDataManager: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  activeWorkId,
  onOpenDataManager
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { savedWords, bookmarks, notes, quizMistakes } = useNotebook();

  const totalNotebookItems = savedWords.length + bookmarks.length + notes.length + quizMistakes.length;

  const handleNav = (tab: string, workId?: WorkId) => {
    onSelectTab(tab, workId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFCF7]/95 backdrop-blur-md border-b border-[#E8DDCE] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => handleNav('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-[#69705A] text-[#FFFCF7] flex items-center justify-center shadow-xs group-hover:bg-[#585e4b] transition-colors">
              <Feather className="w-5 h-5 transform -rotate-12" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-display font-bold text-xl sm:text-2xl tracking-wider text-[#302A25]">
                  LITBRIDGE
                </span>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-[#E8DDCE] text-[#302A25]">
                  Chuyên Văn
                </span>
              </div>
              <p className="text-xs text-[#69705A] hidden sm:block font-serif italic">
                Sổ tay Đọc Văn học Anh – Việt Đa phương thức
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              onClick={() => handleNav('home')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                currentTab === 'home'
                  ? 'bg-[#E8DDCE] text-[#302A25] shadow-xs font-semibold'
                  : 'text-[#302A25]/80 hover:bg-[#F7F3EB] hover:text-[#302A25]'
              }`}
            >
              Trang chủ
            </button>

            <button
              onClick={() => handleNav('about')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                currentTab === 'about'
                  ? 'bg-[#E8DDCE] text-[#302A25] shadow-xs font-semibold'
                  : 'text-[#302A25]/80 hover:bg-[#F7F3EB] hover:text-[#302A25]'
              }`}
            >
              Giới thiệu
            </button>

            {/* Hamlet Tab */}
            <button
              onClick={() => handleNav('work', 'hamlet')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-1.5 ${
                currentTab === 'work' && activeWorkId === 'hamlet'
                  ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs font-semibold'
                  : 'text-[#302A25]/80 hover:bg-[#F7F3EB] hover:text-[#302A25]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Hamlet</span>
            </button>

            {/* I Have a Dream Tab */}
            <button
              onClick={() => handleNav('work', 'dream')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-1.5 ${
                currentTab === 'work' && activeWorkId === 'dream'
                  ? 'bg-[#A66E53] text-[#FFFCF7] shadow-xs font-semibold'
                  : 'text-[#302A25]/80 hover:bg-[#F7F3EB] hover:text-[#302A25]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>I Have a Dream</span>
            </button>

            {/* Trên xuồng cứu nạn (Life of Pi) Tab */}
            <button
              onClick={() => handleNav('work', 'pi')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                currentTab === 'work' && activeWorkId === 'pi'
                  ? 'bg-[#3D5A80] text-[#FFFCF7] shadow-xs font-semibold'
                  : 'text-[#302A25]/80 hover:bg-[#F7F3EB] hover:text-[#302A25]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Trên xuồng cứu nạn</span>
            </button>

            {/* Hỏi AI Tab */}
            <button
              onClick={() => handleNav('ai')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-1.5 ${
                currentTab === 'ai'
                  ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs font-semibold'
                  : 'text-[#302A25]/80 hover:bg-[#F7F3EB] hover:text-[#302A25]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#A66E53]" />
              <span>Hỏi AI</span>
            </button>

            {/* Sổ tay của tôi */}
            <button
              onClick={() => handleNav('notebook')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-1.5 relative ${
                currentTab === 'notebook'
                  ? 'bg-[#E8DDCE] text-[#302A25] shadow-xs font-semibold'
                  : 'text-[#302A25]/80 hover:bg-[#F7F3EB] hover:text-[#302A25]'
              }`}
            >
              <Bookmark className="w-4 h-4 text-[#A66E53]" />
              <span>Sổ tay của tôi</span>
              {totalNotebookItems > 0 && (
                <span className="ml-1 bg-[#A66E53] text-[#FFFCF7] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {totalNotebookItems}
                </span>
              )}
            </button>

            {/* Nguồn & Góp ý */}
            <button
              onClick={() => handleNav('feedback')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-1 ${
                currentTab === 'feedback'
                  ? 'bg-[#E8DDCE] text-[#302A25] shadow-xs font-semibold'
                  : 'text-[#302A25]/80 hover:bg-[#F7F3EB] hover:text-[#302A25]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Nguồn & Góp ý</span>
            </button>
          </nav>

          {/* Right Action: Data Manager & Mobile Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenDataManager}
              title="Quản lý & Kiểm tra Ngữ liệu"
              className="p-2 rounded-lg border border-[#E8DDCE] bg-[#FFFCF7] text-[#69705A] hover:bg-[#E8DDCE]/50 transition-colors flex items-center space-x-1 text-xs font-medium"
            >
              <Database className="w-4 h-4" />
              <span className="hidden xl:inline">Ngữ liệu</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#302A25] hover:bg-[#E8DDCE] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E8DDCE] bg-[#FFFCF7] px-4 pt-3 pb-5 space-y-2 shadow-lg">
          <button
            onClick={() => handleNav('home')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              currentTab === 'home' ? 'bg-[#E8DDCE] font-bold text-[#302A25]' : 'text-[#302A25]/90'
            }`}
          >
            Trang chủ
          </button>
          <button
            onClick={() => handleNav('about')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              currentTab === 'about' ? 'bg-[#E8DDCE] font-bold text-[#302A25]' : 'text-[#302A25]/90'
            }`}
          >
            Giới thiệu & Hướng dẫn
          </button>
          <button
            onClick={() => handleNav('work', 'hamlet')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
              currentTab === 'work' && activeWorkId === 'hamlet'
                ? 'bg-[#69705A] text-[#FFFCF7] font-bold'
                : 'text-[#302A25]/90'
            }`}
          >
            <span className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4" />
              <span>Hamlet — Shakespeare</span>
            </span>
            <span className="text-xs opacity-75">Hồi 3 Cảnh 1</span>
          </button>
          <button
            onClick={() => handleNav('work', 'dream')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
              currentTab === 'work' && activeWorkId === 'dream'
                ? 'bg-[#A66E53] text-[#FFFCF7] font-bold'
                : 'text-[#302A25]/90'
            }`}
          >
            <span className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4" />
              <span>I Have a Dream — MLK</span>
            </span>
            <span className="text-xs opacity-75">Diễn văn 1963</span>
          </button>
          <button
            onClick={() => handleNav('work', 'pi')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
              currentTab === 'work' && activeWorkId === 'pi'
                ? 'bg-[#3D5A80] text-[#FFFCF7] font-bold'
                : 'text-[#302A25]/90'
            }`}
          >
            <span className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4" />
              <span>Trên xuồng cứu nạn — Yann Martel</span>
            </span>
            <span className="text-xs opacity-75">Cuộc đời của Pi</span>
          </button>
          <button
            onClick={() => handleNav('ai')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center space-x-2 ${
              currentTab === 'ai' ? 'bg-[#69705A] text-[#FFFCF7] font-bold' : 'text-[#302A25]/90'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#A66E53]" />
            <span>Hỏi AI về nguyên tác & bản dịch</span>
          </button>
          <button
            onClick={() => handleNav('notebook')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
              currentTab === 'notebook' ? 'bg-[#E8DDCE] font-bold text-[#302A25]' : 'text-[#302A25]/90'
            }`}
          >
            <span className="flex items-center space-x-2">
              <Bookmark className="w-4 h-4 text-[#A66E53]" />
              <span>Sổ tay của tôi</span>
            </span>
            {totalNotebookItems > 0 && (
              <span className="bg-[#A66E53] text-[#FFFCF7] text-xs font-bold px-2 py-0.5 rounded-full">
                {totalNotebookItems}
              </span>
            )}
          </button>
          <button
            onClick={() => handleNav('feedback')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center space-x-2 ${
              currentTab === 'feedback' ? 'bg-[#E8DDCE] font-bold text-[#302A25]' : 'text-[#302A25]/90'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Nguồn & Góp ý</span>
          </button>
        </div>
      )}
    </header>
  );
};
