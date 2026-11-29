import React, { useEffect } from 'react';
import { Home, Info, BookOpen, GraduationCap, Bookmark, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { WorkId } from '../types';
import { useNotebook } from '../context/NotebookContext';

export const SIDEBAR_ID = 'litbridge-sidebar';

interface SidebarProps {
  currentTab: string;
  activeWorkId: WorkId;
  onSelectTab: (tab: string, workId?: WorkId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  label: string;
  hint?: string;
  icon: LucideIcon;
  tab: string;
  workId?: WorkId;
  activeClass: string;
  iconClass?: string;
}

interface NavGroup {
  title?: string;
  items: NavItem[];
}

const NEUTRAL_ACTIVE = 'bg-[#E8DDCE] text-[#302A25] font-semibold';

const NAV_GROUPS: NavGroup[] = [
  {
    items: [
      { label: 'Trang chủ', icon: Home, tab: 'home', activeClass: NEUTRAL_ACTIVE },
      { label: 'Giới thiệu', icon: Info, tab: 'about', activeClass: NEUTRAL_ACTIVE },
    ],
  },
  {
    title: 'Tác phẩm',
    items: [
      {
        label: 'Hamlet',
        hint: 'Shakespeare · Hồi 3, Cảnh 1',
        icon: BookOpen,
        tab: 'work',
        workId: 'hamlet',
        activeClass: 'bg-[#69705A] text-[#FFFCF7] font-semibold',
      },
      {
        label: 'I Have a Dream',
        hint: 'Martin Luther King Jr. · 1963',
        icon: BookOpen,
        tab: 'work',
        workId: 'dream',
        activeClass: 'bg-[#A66E53] text-[#FFFCF7] font-semibold',
      },
      {
        label: 'Trên xuồng cứu nạn',
        hint: 'Yann Martel · Cuộc đời của Pi',
        icon: BookOpen,
        tab: 'work',
        workId: 'pi',
        activeClass: 'bg-[#3D5A80] text-[#FFFCF7] font-semibold',
      },
    ],
  },
  {
    title: 'Học tập',
    items: [
      {
        label: 'Teaching Assistant',
        icon: GraduationCap,
        tab: 'teaching-assistant',
        activeClass: 'bg-[#69705A] text-[#FFFCF7] font-semibold',
        iconClass: 'text-[#A66E53]',
      },
      {
        label: 'Sổ tay của tôi',
        icon: Bookmark,
        tab: 'notebook',
        activeClass: NEUTRAL_ACTIVE,
        iconClass: 'text-[#A66E53]',
      },
    ],
  },
];

const SidebarNav: React.FC<{
  currentTab: string;
  activeWorkId: WorkId;
  onNavigate: (tab: string, workId?: WorkId) => void;
}> = ({ currentTab, activeWorkId, onNavigate }) => {
  const { savedWords, bookmarks, notes, quizMistakes } = useNotebook();
  const totalNotebookItems = savedWords.length + bookmarks.length + notes.length + quizMistakes.length;

  return (
    <nav aria-label="Điều hướng chính" className="space-y-6">
      {NAV_GROUPS.map((group, groupIndex) => (
        <div key={group.title ?? groupIndex}>
          {group.title && (
            <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-[#69705A]">
              {group.title}
            </p>
          )}
          <ul className="space-y-1">
            {group.items.map((item) => {
              const isActive = item.workId
                ? currentTab === 'work' && activeWorkId === item.workId
                : currentTab === item.tab;
              const Icon = item.icon;
              const badge = item.tab === 'notebook' && totalNotebookItems > 0 ? totalNotebookItems : null;

              return (
                <li key={item.workId ?? item.tab}>
                  <button
                    onClick={() => onNavigate(item.tab, item.workId)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
                      isActive
                        ? `${item.activeClass} shadow-xs`
                        : 'font-medium text-[#302A25]/85 hover:bg-[#F7F3EB] hover:text-[#302A25]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? '' : item.iconClass ?? ''}`} />
                    <span className="flex-1 min-w-0">
                      <span className="block truncate">{item.label}</span>
                      {item.hint && (
                        <span className={`block truncate text-[11px] font-normal ${isActive ? 'opacity-80' : 'text-[#302A25]/60'}`}>
                          {item.hint}
                        </span>
                      )}
                    </span>
                    {badge !== null && (
                      <span className="shrink-0 bg-[#A66E53] text-[#FFFCF7] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  activeWorkId,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
}) => {
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const handleNavigate = (tab: string, workId?: WorkId) => {
    onSelectTab(tab, workId);
    onCloseMobile();
  };

  return (
    <>
      {/* Desktop: persistent column under the navbar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#E8DDCE] bg-[#FFFCF7]/60">
        <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto scrollbar-custom px-3 py-6">
          <SidebarNav currentTab={currentTab} activeWorkId={activeWorkId} onNavigate={handleNavigate} />
        </div>
      </aside>

      {/* Mobile & tablet: slide-in drawer */}
      <div
        onClick={onCloseMobile}
        aria-hidden="true"
        className={`lg:hidden fixed inset-0 z-50 bg-[#302A25]/40 backdrop-blur-xs transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        id={SIDEBAR_ID}
        aria-label="Menu điều hướng"
        className={`lg:hidden fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-[#FFFCF7] border-r border-[#E8DDCE] shadow-xl flex flex-col transition-[translate,visibility] duration-200 ease-out ${
          mobileOpen ? 'translate-x-0 visible' : '-translate-x-full invisible'
        }`}
      >
        <div className="flex items-center justify-between h-16 sm:h-20 px-4 border-b border-[#E8DDCE]">
          <span className="font-display font-bold text-lg tracking-wider text-[#302A25]">LITBRIDGE</span>
          <button
            onClick={onCloseMobile}
            aria-label="Đóng menu"
            className="p-2 rounded-lg text-[#302A25] hover:bg-[#E8DDCE] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-custom px-3 py-5">
          <SidebarNav currentTab={currentTab} activeWorkId={activeWorkId} onNavigate={handleNavigate} />
        </div>
      </aside>
    </>
  );
};
