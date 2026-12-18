import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, Compass, Table, HelpCircle, MessageSquareQuote, 
  Feather, ArrowRight, Sparkles, GraduationCap, BookmarkCheck
} from 'lucide-react';
import { WorkId, WordItem } from '../types';
import { getWork } from '../data';
import { BilingualReader } from './reader/BilingualReader';
import { WorkBriefOverview } from './WorkBriefOverview';
import { VocabTableView } from './vocab/VocabTableView';
import { QuizView } from './quiz/QuizView';
import { ReflectionsView } from './reflections/ReflectionsView';
import { WordLookupModal } from './reader/WordLookupModal';

interface WorkViewProps {
  workId: WorkId;
  initialSubTab?: string;
  targetParagraphId?: string | null;
  onOpenAiTab?: (workId: WorkId, paragraphId?: string | null, wordId?: string | null) => void;
}

export const WorkView: React.FC<WorkViewProps> = ({
  workId,
  initialSubTab = 'overview',
  targetParagraphId = null,
  onOpenAiTab
}) => {
  // Default to 'overview' as requested ("Mục đầu tiên còn lại được chọn mặc định")
  const [subTab, setSubTab] = useState<'overview' | 'reader' | 'vocab' | 'quiz' | 'reflections'>(
    (initialSubTab as any) || 'overview'
  );
  const [highlightParaId, setHighlightParaId] = useState<string | null>(targetParagraphId);
  const [modalWord, setModalWord] = useState<WordItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load data for the active work
  const work = getWork(workId);
  const { overview, brief, groups, paragraphs, words, quiz, reflections } = work;
  const hasReader = paragraphs.length > 0;
  const hasQuiz = quiz.length > 0;
  const hasReflections = reflections.length > 0;
  const header = overview
    ? {
        location: overview.excerptLocation,
        title: overview.title,
        subTitle: overview.subTitle,
        author: overview.author,
      }
    : {
        location: words.length > 0 ? `${words.length} mục từ vựng` : `${paragraphs.length} đoạn đối chiếu`,
        title: work.title,
        subTitle: brief?.originalWork,
        author: brief?.author,
      };

  // Works imported from a vocabulary file have no reader, quiz or reflections yet: show only the tabs that have content
  const subTabs = [
    { id: 'overview' as const, label: 'Tổng quan tác phẩm', icon: Compass },
    ...(hasReader ? [{ id: 'reader' as const, label: 'Đọc song ngữ', icon: BookOpen }] : []),
    ...(words.length > 0 ? [{ id: 'vocab' as const, label: `Bảng từ & Thuật ngữ (${groups.length} nhóm)`, icon: Table }] : []),
    ...(hasQuiz ? [{ id: 'quiz' as const, label: 'Quiz – Thử sức đọc hiểu', icon: HelpCircle }] : []),
    ...(hasReflections ? [{ id: 'reflections' as const, label: 'Suy ngẫm sau đọc', icon: MessageSquareQuote }] : []),
  ];

  useEffect(() => {
    if (!subTabs.some((tab) => tab.id === subTab)) setSubTab('overview');
  }, [workId]);

  // Update when workId or targetParagraphId changes
  useEffect(() => {
    if (targetParagraphId) {
      setSubTab('reader');
      setHighlightParaId(targetParagraphId);
      // Auto-scroll to paragraph element
      setTimeout(() => {
        const el = document.getElementById(targetParagraphId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }, [targetParagraphId, workId]);

  // Track subtle reading scroll progress for current WorkView content
  useEffect(() => {
    const updateProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const startY = Math.max(0, el.offsetTop - 80);
      const endY = el.offsetTop + el.offsetHeight - window.innerHeight;
      if (endY <= startY) {
        setScrollProgress(0);
        return;
      }
      const pct = ((window.scrollY - startY) / (endY - startY)) * 100;
      setScrollProgress(Math.min(100, Math.max(0, pct)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [workId, subTab]);

  const handleJumpToParagraph = (paraId: string) => {
    setSubTab('reader');
    setHighlightParaId(paraId);
    setTimeout(() => {
      const el = document.getElementById(paraId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  return (
    <div ref={containerRef} className="space-y-6">

      {/* Subtle Reading Progress Bar */}
      <div
        role="progressbar"
        aria-label="Tiến độ đọc văn bản"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        className="sticky top-16 sm:top-20 z-[35] pointer-events-none"
      >
        <div className="h-[3px] w-full bg-[#E8DDCE]/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-[#69705A] to-[#A66E53] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>

      {/* Work Banner */}
      <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-3xl border border-[#E8DDCE] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${work.badgeClass}`}>
                {work.genreLabel}
              </span>
              <span className="text-xs text-[#302A25]/60 font-serif italic">
                {header.location}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#302A25] tracking-tight">
              {header.title}
            </h1>

            {header.subTitle && (
              <p className="font-serif italic text-base sm:text-lg text-[#69705A]">
                {header.subTitle}
              </p>
            )}

            {header.author && (
              <p className="text-xs sm:text-sm text-[#302A25]/75 font-medium pt-0.5">
                Tác giả: <strong>{header.author}</strong>
              </p>
            )}
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => setSubTab('overview')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                subTab === 'overview'
                  ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs'
                  : 'bg-[#F7F3EB] text-[#302A25] hover:bg-[#E8DDCE]'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Tổng quan tác phẩm</span>
            </button>
            {hasReader ? (
              <button
                onClick={() => setSubTab('reader')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  subTab === 'reader'
                    ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs'
                    : 'bg-[#F7F3EB] text-[#302A25] hover:bg-[#E8DDCE]'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Đọc song ngữ</span>
              </button>
            ) : (
              <button
                onClick={() => setSubTab('vocab')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  subTab === 'vocab'
                    ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs'
                    : 'bg-[#F7F3EB] text-[#302A25] hover:bg-[#E8DDCE]'
                }`}
              >
                <Table className="w-4 h-4" />
                <span>Bảng từ vựng</span>
              </button>
            )}
            {hasQuiz && (
              <button
                onClick={() => setSubTab('quiz')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  subTab === 'quiz'
                    ? 'bg-[#A66E53] text-[#FFFCF7] shadow-xs'
                    : 'bg-[#F7F3EB] text-[#302A25] hover:bg-[#E8DDCE]'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Làm Quiz ({quiz.length} câu)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sub-tabs (only the ones this work has content for) */}
      <div className="flex items-center overflow-x-auto scrollbar-none gap-1 sm:gap-2 border-b border-[#E8DDCE] pb-2 text-xs sm:text-sm font-semibold">
        {subTabs.map((tab, index) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                subTab === tab.id
                  ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs'
                  : 'bg-[#FFFCF7] text-[#302A25]/70 hover:bg-[#F7F3EB]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{index + 1}. {tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUB-TAB CONTENT RENDERING */}
      <div className="pt-2">
        
        {/* TAB 1 (imported works): SHORT INTRODUCTION FROM THE SOURCE DOCUMENT */}
        {subTab === 'overview' && !overview && (
          <WorkBriefOverview
            work={work}
            onOpen={() => setSubTab(hasReader ? 'reader' : 'vocab')}
          />
        )}

        {/* TAB 1: OVERVIEW & INTRODUCTIONS */}
        {subTab === 'overview' && overview && (
          <div className="space-y-6 max-w-4xl mx-auto">
            
            <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-8">
              
              {/* PHẦN 1: GIỚI THIỆU TÁC PHẨM (Đưa lên đầu tiên, đã bỏ mục Chú giải thuật ngữ & điển tích) */}
              <div className="space-y-5">
                <div className="flex items-center space-x-2 border-b border-[#E8DDCE] pb-3">
                  <GraduationCap className="w-5 h-5 text-[#69705A]" />
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#302A25]">
                    1. Giới thiệu tác phẩm
                  </h3>
                  <span className="text-xs bg-[#69705A]/15 text-[#69705A] font-bold px-2.5 py-0.5 rounded-full ml-auto">
                    {overview.workIntro?.title || overview.title}
                  </span>
                </div>

                {/* Thể loại & Vị trí đoạn trích */}
                <div className="p-3 bg-[#F7F3EB] rounded-xl border border-[#E8DDCE] text-xs space-y-1">
                  <p><strong>Thể loại tác phẩm:</strong> {overview.workIntro?.genre || overview.genre}</p>
                  <p><strong>Vị trí đoạn trích:</strong> {overview.workIntro?.excerptLocation || overview.excerptLocation}</p>
                </div>

                {/* a) Hoàn cảnh sáng tác */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F3EB]/70 border border-[#E8DDCE] space-y-2">
                  <h5 className="font-serif font-bold text-sm sm:text-base text-[#A66E53] flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#A66E53]" />
                    <span>a) Hoàn cảnh sáng tác & Xuất xứ</span>
                  </h5>
                  <p className="text-xs sm:text-sm text-[#302A25]/90 leading-relaxed pl-3.5 border-l-2 border-[#A66E53]/40 font-serif">
                    {overview.workIntro?.circumstances || overview.creationCircumstances}
                  </p>
                </div>

                {/* b) Nội dung chính ngắn gọn */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F3EB]/70 border border-[#E8DDCE] space-y-2">
                  <h5 className="font-serif font-bold text-sm sm:text-base text-[#69705A] flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#69705A]" />
                    <span>b) Nội dung chính ngắn gọn</span>
                  </h5>
                  <div className="text-xs sm:text-sm text-[#302A25]/90 leading-relaxed pl-3.5 border-l-2 border-[#69705A]/40 whitespace-pre-line font-serif">
                    {overview.workIntro?.mainContent || overview.mainContent}
                  </div>
                </div>

                {/* c) Giá trị tư tưởng & nghệ thuật nổi bật */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#F7F3EB] to-[#FFF9F0] border-2 border-[#69705A]/30 space-y-2.5">
                  <h5 className="font-serif font-bold text-sm sm:text-base text-[#69705A] flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#A66E53]" />
                    <span>c) Giá trị tư tưởng và nghệ thuật nổi bật</span>
                  </h5>
                  <div className="text-xs sm:text-sm text-[#302A25] leading-relaxed pl-3.5 border-l-2 border-[#69705A] whitespace-pre-line font-serif">
                    {overview.workIntro?.outstandingValues || overview.outstandingValues}
                  </div>
                </div>

                {/* d) Một câu nhận định về tác phẩm */}
                {overview.workIntro?.workQuote && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#F7F3EB] to-[#FFF9F0] border-2 border-[#69705A]/30 space-y-2 mt-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#E8DDCE]/80 pb-2 text-xs">
                      <div>
                        <span className="font-bold text-[#302A25] font-serif">
                          Nhận định về tác phẩm theo {overview.workIntro.workQuote.speaker}
                        </span>
                        <span className="text-[#69705A] text-[11px] ml-1.5">
                          ({overview.workIntro.workQuote.speakerRole})
                        </span>
                      </div>
                      <span className="text-[11px] text-[#A66E53] italic">
                        Nguồn: {overview.workIntro.workQuote.source}
                      </span>
                    </div>
                    <p className="font-serif text-sm sm:text-base text-[#302A25] font-medium leading-relaxed pl-3.5 border-l-3 border-[#69705A] italic">
                      "{overview.workIntro.workQuote.quoteVi}"
                    </p>
                  </div>
                )}
              </div>

              {/* PHẦN 2: GIỚI THIỆU TÁC GIẢ (Cuộc đời chi tiết, Dấu mốc sự nghiệp, Vị trí văn học và Một câu nhận định) */}
              {overview.authorIntro && (
              <div className="space-y-5 border-t border-[#E8DDCE] pt-7">
                <div className="flex items-center space-x-2 border-b border-[#E8DDCE] pb-3">
                  <Feather className="w-5 h-5 text-[#A66E53]" />
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#302A25]">
                    2. Giới thiệu tác giả
                  </h3>
                  <span className="text-xs bg-[#A66E53]/15 text-[#A66E53] font-bold px-2.5 py-0.5 rounded-full ml-auto">
                    {overview.authorIntro?.name || overview.author}
                  </span>
                </div>

                {/* Tiêu đề tác giả & năm sinh năm mất */}
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h4 className="font-serif text-2xl font-bold text-[#302A25]">
                    {overview.authorIntro?.name || overview.author}
                  </h4>
                  {overview.authorIntro?.years && (
                    <span className="text-sm font-semibold text-[#69705A]">
                      ({overview.authorIntro.years})
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#302A25]/90 leading-relaxed font-medium italic">
                  {overview.authorBio}
                </p>

                {/* a) Chi tiết về cuộc đời */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F3EB]/70 border border-[#E8DDCE] space-y-2">
                  <h5 className="font-serif font-bold text-sm sm:text-base text-[#69705A] flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#69705A]" />
                    <span>a) Chi tiết về cuộc đời</span>
                  </h5>
                  <p className="text-xs sm:text-sm text-[#302A25]/90 leading-relaxed pl-3.5 border-l-2 border-[#69705A]/40 font-serif">
                    {overview.authorIntro?.lifeDetails || overview.authorDetailedBio}
                  </p>
                </div>

                {/* b) Các dấu mốc sự nghiệp */}
                {overview.authorIntro?.careerMilestones && overview.authorIntro.careerMilestones.length > 0 && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F3EB]/70 border border-[#E8DDCE] space-y-3">
                    <h5 className="font-serif font-bold text-sm sm:text-base text-[#A66E53] flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-[#A66E53]" />
                      <span>b) Các dấu mốc sự nghiệp quan trọng</span>
                    </h5>
                    <div className="space-y-2 pl-3.5 border-l-2 border-[#A66E53]/40">
                      {overview.authorIntro.careerMilestones.map((milestone, idx) => (
                        <div key={idx} className="text-xs sm:text-sm text-[#302A25]/90 leading-relaxed font-serif">
                          {milestone}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* c) Vị trí văn học sử */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F3EB]/70 border border-[#E8DDCE] space-y-2">
                  <h5 className="font-serif font-bold text-sm sm:text-base text-[#302A25] flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#302A25]" />
                    <span>c) Vị trí văn học sử & tầm ảnh hưởng</span>
                  </h5>
                  <p className="text-xs sm:text-sm text-[#302A25]/90 leading-relaxed pl-3.5 border-l-2 border-[#302A25]/40 font-serif">
                    {overview.authorIntro?.literaryPosition || overview.authorDetailedBio}
                  </p>
                </div>

                {/* d) Một câu nhận định về tác giả */}
                {overview.authorIntro?.authorQuote && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#F7F3EB] to-[#FFF9F0] border-2 border-[#A66E53]/30 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#E8DDCE]/80 pb-2 text-xs">
                      <div>
                        <span className="font-bold text-[#302A25] font-serif">
                          Nhận định về tác giả theo {overview.authorIntro.authorQuote.speaker}
                        </span>
                        <span className="text-[#69705A] text-[11px] ml-1.5">
                          ({overview.authorIntro.authorQuote.speakerRole})
                        </span>
                      </div>
                      <span className="text-[11px] text-[#A66E53] italic">
                        Nguồn: {overview.authorIntro.authorQuote.source}
                      </span>
                    </div>
                    <p className="font-serif text-sm sm:text-base text-[#302A25] font-medium leading-relaxed pl-3.5 border-l-3 border-[#A66E53] italic">
                      "{overview.authorIntro.authorQuote.quoteVi}"
                    </p>
                  </div>
                )}
              </div>
              )}

              {/* PHẦN 3: HƯỚNG DẪN ĐỌC HIỆU QUẢ */}
              <div className="space-y-4 border-t border-[#E8DDCE] pt-7">
                <div className="flex items-center space-x-2 border-b border-[#E8DDCE] pb-3">
                  <BookmarkCheck className="w-5 h-5 text-[#69705A]" />
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#302A25]">
                    {overview.authorIntro ? 3 : 2}. Hướng dẫn đọc hiệu quả
                  </h3>
                  <span className="text-xs bg-[#69705A]/15 text-[#69705A] font-bold px-2.5 py-0.5 rounded-full ml-auto">
                    Chiến lược đọc song ngữ
                  </span>
                </div>
                
                <p className="text-xs sm:text-sm text-[#302A25]/80 italic">
                  Các chỉ dẫn phương pháp luận cụ thể giúp người đọc tiếp cận văn bản dịch thuật và đối chiếu Anh - Việt đạt hiệu quả học thuật cao nhất:
                </p>

                <div className="space-y-2.5 pt-1">
                  {(overview.effectiveReadingGuide || overview.readingFocus).map((guide, idx) => (
                    <div 
                      key={idx} 
                      className="p-3.5 rounded-xl bg-[#F7F3EB]/70 border border-[#E8DDCE] text-xs sm:text-sm text-[#302A25]/90 leading-relaxed font-serif flex items-start space-x-3 hover:bg-[#F7F3EB] transition-colors"
                    >
                      <span className="w-6 h-6 rounded-lg bg-[#69705A] text-[#FFFCF7] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div>
                        {guide}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* PHẦN 4: NGUỒN TÀI LIỆU CHUẨN XÁC */}
              <div className="space-y-2 border-t border-[#E8DDCE] pt-6 bg-[#F7F3EB]/50 p-4 rounded-xl">
                <h5 className="font-bold text-xs uppercase text-[#69705A] tracking-wider">
                  {overview.authorIntro ? 4 : 3}. Nguồn tư liệu & Căn cứ trích dẫn:
                </h5>
                <ul className="space-y-1 text-xs text-[#302A25]/80 list-disc pl-4">
                  {overview.sources.map((src, idx) => (
                    <li key={idx} className="italic">{src}</li>
                  ))}
                </ul>
              </div>

              {/* Call to action */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setSubTab('reader')}
                  className="px-6 py-2.5 rounded-xl bg-[#69705A] text-[#FFFCF7] text-xs font-bold flex items-center space-x-2 hover:bg-[#585e4b] shadow-xs cursor-pointer"
                >
                  <span>Chuyển sang Đọc song ngữ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: BILINGUAL READER */}
        {subTab === 'reader' && (
          <BilingualReader
            workId={workId}
            paragraphs={paragraphs}
            words={words}
            highlightParagraphId={highlightParaId}
          />
        )}

        {/* TAB 3: VOCABULARY TABLE (7 GROUPS) */}
        {subTab === 'vocab' && (
          <VocabTableView
            workId={workId}
            words={words}
            groups={groups}
            onJumpToParagraph={handleJumpToParagraph}
          />
        )}

        {/* TAB 4: QUIZ */}
        {subTab === 'quiz' && (
          <QuizView
            workId={workId}
            questions={quiz}
            words={words}
            onJumpToParagraph={handleJumpToParagraph}
            onSelectWord={(word) => setModalWord(word)}
          />
        )}

        {/* TAB 5: REFLECTIONS */}
        {subTab === 'reflections' && (
          <ReflectionsView
            workId={workId}
            reflections={reflections}
          />
        )}

      </div>

      {/* Floating Word Modal if opened from Quiz */}
      <WordLookupModal
        word={modalWord}
        workId={workId}
        onClose={() => setModalWord(null)}
        onJumpToParagraph={handleJumpToParagraph}
      />

    </div>
  );
};
