import React, { useState, useRef } from 'react';
import { 
  Volume2, VolumeX, Bookmark, BookmarkCheck, FileEdit, 
  Eye, Type, Sparkles, AlertCircle, Info, FastForward
} from 'lucide-react';
import { WorkId, TextParagraph, WordItem } from '../../types';
import { useAudio } from '../../context/AudioContext';
import { useNotebook } from '../../context/NotebookContext';
import { useAiChat } from '../../context/AiChatContext';
import { WordLookupModal } from './WordLookupModal';
import { findViSpans } from '../../utils/alignTerms';
import { getWork } from '../../data';

interface BilingualReaderProps {
  workId: WorkId;
  paragraphs: TextParagraph[];
  words: WordItem[];
  highlightParagraphId?: string | null;
}

export const BilingualReader: React.FC<BilingualReaderProps> = ({
  workId,
  paragraphs,
  words,
  highlightParagraphId
}) => {
  // Reading Display Settings
  const [viewMode, setViewMode] = useState<'bilingual' | 'en_only' | 'vi_only'>('bilingual');
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [showHighlights, setShowHighlights] = useState(true);
  
  // Audio state
  const { speakText, isPlaying, activeId, stopAudio, playbackRate, setPlaybackRate } = useAudio();
  const [audioLang, setAudioLang] = useState<'en-US' | 'vi-VN'>('en-US');

  // Notebook state
  const { bookmarks, toggleBookmark, isBookmarked, addNote } = useNotebook();

  // AI Chat state
  const { openChat } = useAiChat();

  const handleAskAiAboutParagraph = (para: TextParagraph) => {
    openChat({
      workId,
      paragraphText: {
        paragraphId: para.id,
        speaker: para.speaker,
        enText: para.enText,
        viText: para.hasTranslation ? para.viText : undefined,
        hasTranslation: para.hasTranslation
      }
    });
  };

  // Selected word for popup card
  const [selectedWord, setSelectedWord] = useState<WordItem | null>(null);

  // Note dialog state
  const [activeNoteParaId, setActiveNoteParaId] = useState<string | null>(null);
  const [noteContent, setNoteContent] = useState('');

  const handleParagraphAudio = (paraId: string, text: string, lang: 'en-US' | 'vi-VN') => {
    const playId = `para-${paraId}-${lang}`;
    if (isPlaying && activeId === playId) {
      stopAudio();
    } else {
      speakText(playId, text, lang);
    }
  };

  const handleSaveNote = (paraId: string) => {
    if (!noteContent.trim()) return;
    addNote(workId, noteContent, paraId);
    setNoteContent('');
    setActiveNoteParaId(null);
  };

  const entry = getWork(workId);
  const colEn = entry.enLabel ?? 'Nguyên tác tiếng Anh';
  const colVi = entry.viLabel ?? 'Bản dịch tiếng Việt đối chiếu';

  // Original and translation share one size; notes are one step smaller
  const fontSizeClass = {
    sm: 'text-sm sm:text-base md:text-lg leading-relaxed',
    base: 'text-base sm:text-lg md:text-xl leading-relaxed',
    lg: 'text-lg sm:text-xl md:text-2xl leading-relaxed'
  }[fontSize];
  const noteSizeClass = {
    sm: 'text-xs sm:text-sm md:text-base',
    base: 'text-sm sm:text-base md:text-lg',
    lg: 'text-base sm:text-lg md:text-xl'
  }[fontSize];

  // Helper to render text with interactive highlight spans
  const renderInteractiveText = (text: string, paraWordIds: string[]) => {
    if (!showHighlights || !paraWordIds || paraWordIds.length === 0) {
      return <span>{text}</span>;
    }

    // Get all word objects relevant to this paragraph
    const paraWords = paraWordIds
      .map(id => words.find(w => w.id === id))
      .filter((w): w is WordItem => !!w)
      // Sort longer terms first so multi-word idioms get matched before single words
      .sort((a, b) => b.term.length - a.term.length);

    if (paraWords.length === 0) {
      return <span>{text}</span>;
    }

    const normalizeStr = (str: string) => str.replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
    const escapeRegex = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    // Expand slash-separated terms (e.g. "joyous daybreak / long night of their captivity")
    const termVariants: { patternStr: string; word: WordItem }[] = [];
    for (const w of paraWords) {
      const partsBySlash = w.term.includes(' / ') ? w.term.split(' / ') : [w.term];
      for (const rawVariant of partsBySlash) {
        const cleaned = rawVariant.trim();
        if (!cleaned) continue;
        // Build regex allowing straight or curly apostrophes in the source text
        const regexSource = escapeRegex(normalizeStr(cleaned)).replace(/'/g, "['’‘]");
        termVariants.push({ patternStr: regexSource, word: w });
      }
    }
    termVariants.sort((a, b) => b.patternStr.length - a.patternStr.length);

    if (termVariants.length === 0) {
      return <span>{text}</span>;
    }

    const pattern = new RegExp(
      `\\b(${termVariants.map(v => v.patternStr).join('|')})\\b`,
      'gi'
    );

    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    // Reset lastIndex for exec
    pattern.lastIndex = 0;

    let keyCounter = 0;
    while ((match = pattern.exec(text)) !== null) {
      const matchIndex = match.index;
      const matchedString = match[0];

      // Add preceding plain text
      if (matchIndex > lastIndex) {
        parts.push(
          <span key={`plain-${keyCounter++}`}>
            {text.substring(lastIndex, matchIndex)}
          </span>
        );
      }

      // Find the corresponding word object (case-insensitive & apostrophe-normalized)
      const normMatched = normalizeStr(matchedString).toLowerCase();
      const matchedWord = termVariants.find(v => {
        const re = new RegExp(`^${v.patternStr}$`, 'i');
        return re.test(matchedString) || re.test(normMatched);
      })?.word;

      if (matchedWord) {
        parts.push(
          <button
            key={`term-${matchedWord.id}-${keyCounter++}`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedWord(matchedWord);
            }}
            className={`inline text-left font-serif font-bold transition-all duration-150 cursor-pointer
              underline decoration-[#A66E53] decoration-1.5 underline-offset-3 hover:decoration-2
              ${selectedWord?.id === matchedWord.id ? 'decoration-2 text-[#302A25]' : 'text-[#302A25]'}
            `}
            title={`Bấm để tra cứu & nghe đọc IPA: ${matchedWord.term} ${matchedWord.ipa ? `[${matchedWord.ipa}]` : ''} — ${matchedWord.contextMeaning}`}
          >
            {matchedString}
          </button>
        );
      } else {
        parts.push(<span key={`unmatched-${keyCounter++}`}>{matchedString}</span>);
      }

      lastIndex = matchIndex + matchedString.length;
    }

    if (lastIndex < text.length) {
      parts.push(
        <span key={`trailing-${keyCounter++}`}>
          {text.substring(lastIndex)}
        </span>
      );
    }

    return <>{parts}</>;
  };

  // Vietnamese column: the same annotated terms in bold (matched by meaning through the textbook
  // rendering of each term), no background, nothing else emphasised.
  const renderViText = (raw: string, paraWordIds: string[]) => {
    const text = raw.normalize('NFC');
    if (!showHighlights || !paraWordIds || paraWordIds.length === 0) return text;
    const paraWords = paraWordIds
      .map((id) => words.find((w) => w.id === id))
      .filter((w): w is WordItem => !!w);
    const spans = findViSpans(text, paraWords);
    if (spans.length === 0) return text;
    const parts: React.ReactNode[] = [];
    let last = 0;
    spans.forEach((s, i) => {
      if (s.start > last) parts.push(text.slice(last, s.start));
      parts.push(<strong key={`vi-${s.wordId}-${i}`} className="font-bold text-[#302A25]">{text.slice(s.start, s.end)}</strong>);
      last = s.end;
    });
    if (last < text.length) parts.push(text.slice(last));
    return <>{parts}</>;
  };

  return (
    <div className="space-y-6">
      
      {/* Control Bar */}
      <div className="sticky top-16 sm:top-20 z-30 bg-[#FFFCF7]/95 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-[#E8DDCE] shadow-xs flex flex-wrap items-center justify-between gap-3">
        
        {/* Left: View Mode Options */}
        <div className="flex items-center space-x-1 sm:space-x-2 bg-[#F7F3EB] p-1 rounded-lg border border-[#E8DDCE]">
          <button
            onClick={() => setViewMode('bilingual')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
              viewMode === 'bilingual' ? 'bg-[#FFFCF7] text-[#302A25] shadow-xs font-semibold' : 'text-[#302A25]/70 hover:text-[#302A25]'
            }`}
          >
            Song ngữ
          </button>
          <button
            onClick={() => setViewMode('en_only')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
              viewMode === 'en_only' ? 'bg-[#FFFCF7] text-[#302A25] shadow-xs font-semibold' : 'text-[#302A25]/70 hover:text-[#302A25]'
            }`}
          >
            Chỉ Anh
          </button>
          <button
            onClick={() => setViewMode('vi_only')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
              viewMode === 'vi_only' ? 'bg-[#FFFCF7] text-[#302A25] shadow-xs font-semibold' : 'text-[#302A25]/70 hover:text-[#302A25]'
            }`}
          >
            Chỉ Việt
          </button>
        </div>

        {/* Center: Font Size & Highlight Toggle */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Font Size Adjust */}
          <div className="flex items-center space-x-1 text-xs bg-[#F7F3EB] p-1 rounded-lg border border-[#E8DDCE]">
            <Type className="w-3.5 h-3.5 text-[#69705A] ml-1" />
            <button
              onClick={() => setFontSize('sm')}
              className={`px-2 py-0.5 rounded text-xs ${fontSize === 'sm' ? 'bg-[#FFFCF7] font-bold shadow-xs' : 'text-[#302A25]/70'}`}
              title="Cỡ chữ nhỏ"
            >
              A-
            </button>
            <button
              onClick={() => setFontSize('base')}
              className={`px-2 py-0.5 rounded text-xs ${fontSize === 'base' ? 'bg-[#FFFCF7] font-bold shadow-xs' : 'text-[#302A25]/70'}`}
              title="Cỡ chữ vừa"
            >
              A
            </button>
            <button
              onClick={() => setFontSize('lg')}
              className={`px-2 py-0.5 rounded text-xs ${fontSize === 'lg' ? 'bg-[#FFFCF7] font-bold shadow-xs' : 'text-[#302A25]/70'}`}
              title="Cỡ chữ lớn"
            >
              A+
            </button>
          </div>

          {/* Highlights Toggle */}
          <button
            onClick={() => setShowHighlights(!showHighlights)}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center space-x-1.5 transition-colors ${
              showHighlights
                ? 'bg-[#A66E53]/15 border-[#A66E53] text-[#A66E53]'
                : 'bg-[#FFFCF7] border-[#E8DDCE] text-[#302A25]/60 hover:text-[#302A25]'
            }`}
            title="Bật/Tắt gạch chân mục từ tra cứu"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Mục từ</span>
          </button>
        </div>

        {/* Right: Audio Speed Selector */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-xs text-[#302A25]/70 bg-[#F7F3EB] px-2 py-1 rounded-lg border border-[#E8DDCE]">
            <FastForward className="w-3.5 h-3.5 text-[#69705A]" />
            <span className="text-[11px] font-medium hidden sm:inline">Tốc độ:</span>
            <select
              value={playbackRate}
              onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}
              className="bg-transparent text-xs font-semibold focus:outline-hidden cursor-pointer"
            >
              <option value="0.75">0.75x</option>
              <option value="0.9">0.9x</option>
              <option value="1.0">1.0x</option>
              <option value="1.2">1.2x</option>
            </select>
          </div>
        </div>

      </div>

      {/* Reader Guidance Banner */}
      <div className="bg-[#FFFCF7] p-3 rounded-lg border border-[#E8DDCE] flex items-center justify-between text-xs text-[#302A25]/80">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-[#69705A] shrink-0" />
          <span>
            <strong>Mẹo đọc Chuyên Văn:</strong> Bấm trực tiếp vào các từ hoặc cụm từ được gạch chân để mở thẻ tra cứu ngữ cảnh và nghe audio.
          </span>
        </div>
      </div>

      {/* Column Guide Bar when in Bilingual Mode */}
      {viewMode === 'bilingual' && (
        <div className="grid grid-cols-2 gap-2 sm:gap-6 md:gap-8 px-3 sm:px-6 py-2 bg-[#F7F3EB] rounded-lg border border-[#E8DDCE] text-xs sm:text-sm font-bold uppercase tracking-wider">
          <div className="flex items-center space-x-1.5 text-[#69705A] min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#69705A] shrink-0"></span>
            <span className="truncate">Cột 1: {colEn}</span>
          </div>
          <div className="flex items-center space-x-1.5 text-[#A66E53] border-l border-[#E8DDCE] pl-2 sm:pl-6 md:pl-8 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#A66E53] shrink-0"></span>
            <span className="truncate">Cột 2: {colVi}</span>
          </div>
        </div>
      )}

      {/* Paragraphs List */}
      <div className="space-y-6">
        {paragraphs.map((para, index) => {
          const isTargetHighlight = highlightParagraphId === para.id;
          const bookmarked = isBookmarked(para.id);
          const isEnPlaying = isPlaying && activeId === `para-${para.id}-en-US`;
          const isViPlaying = isPlaying && activeId === `para-${para.id}-vi-VN`;

          return (
            <div
              key={para.id}
              id={para.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isTargetHighlight
                  ? 'border-[#A66E53] ring-2 ring-[#A66E53]/30 bg-[#FFFCF7] shadow-md'
                  : 'border-[#E8DDCE] bg-[#FFFCF7] shadow-xs hover:border-[#69705A]/40'
              }`}
            >
              {/* Paragraph Header: Speaker, Actions (Audio, Bookmark, Note) */}
              <div className="px-4 py-2.5 bg-[#F7F3EB]/80 border-b border-[#E8DDCE] flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-semibold text-[#69705A]">
                    #{index + 1}
                  </span>
                  {para.speaker && (
                    <span className="font-bold text-[#302A25] tracking-wide uppercase text-[11px] px-2 py-0.5 rounded bg-[#E8DDCE]/50">
                      {para.speaker}
                    </span>
                  )}
                  {para.stageDirection && (
                    <span className="text-[#302A25]/70 italic hidden sm:inline text-xs">
                      {para.stageDirection}
                    </span>
                  )}
                </div>

                {/* Paragraph Toolbar */}
                <div className="flex items-center space-x-1.5 sm:space-x-2">
                  {/* Listen English */}
                  <button
                    onClick={() => handleParagraphAudio(para.id, para.enText, 'en-US')}
                    className={`px-2 py-1 rounded text-xs font-medium flex items-center space-x-1 transition-colors ${
                      isEnPlaying
                        ? 'bg-[#69705A] text-[#FFFCF7]'
                        : 'bg-[#FFFCF7] text-[#302A25]/80 border border-[#E8DDCE] hover:bg-[#E8DDCE]/40'
                    }`}
                    title="Nghe giọng đọc đoạn tiếng Anh"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Nghe Anh</span>
                  </button>

                  {/* Listen Vietnamese (if translation exists) */}
                  {para.hasTranslation && (
                    <button
                      onClick={() => handleParagraphAudio(para.id, para.viText, 'vi-VN')}
                      className={`px-2 py-1 rounded text-xs font-medium flex items-center space-x-1 transition-colors ${
                        isViPlaying
                          ? 'bg-[#69705A] text-[#FFFCF7]'
                          : 'bg-[#FFFCF7] text-[#302A25]/80 border border-[#E8DDCE] hover:bg-[#E8DDCE]/40'
                      }`}
                      title="Nghe giọng đọc đoạn tiếng Việt"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Nghe Việt</span>
                    </button>
                  )}



                  {/* Ask AI About This Passage Button */}
                  <button
                    onClick={() => handleAskAiAboutParagraph(para)}
                    className="px-2 sm:px-2.5 py-1 rounded-md text-xs font-semibold flex items-center space-x-1.5 transition-all bg-[#69705A]/10 hover:bg-[#69705A] text-[#69705A] hover:text-[#FFFCF7] border border-[#69705A]/30 shadow-2xs cursor-pointer group"
                    title="Hỏi AI phân tích đoạn văn song ngữ này"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#69705A] group-hover:text-[#E8DDCE] transition-colors" />
                    <span className="hidden xs:inline sm:inline">Hỏi AI về đoạn này</span>
                    <span className="xs:hidden sm:hidden">Hỏi AI</span>
                  </button>

                  {/* Bookmark Button */}
                  <button
                    onClick={() => toggleBookmark(para.id, workId, para.enText.substring(0, 80) + '...')}
                    className={`p-1 rounded text-xs transition-colors ${
                      bookmarked
                        ? 'text-[#A66E53]'
                        : 'text-[#302A25]/60 hover:text-[#302A25]'
                    }`}
                    title={bookmarked ? 'Bỏ đánh dấu đoạn này' : 'Đánh dấu đoạn này'}
                  >
                    {bookmarked ? <BookmarkCheck className="w-4 h-4 fill-current" /> : <Bookmark className="w-4 h-4" />}
                  </button>

                  {/* Add Note Button */}
                  <button
                    onClick={() => setActiveNoteParaId(activeNoteParaId === para.id ? null : para.id)}
                    className="p-1 text-[#302A25]/60 hover:text-[#302A25] rounded transition-colors"
                    title="Viết ghi chú phân tích cho đoạn này"
                  >
                    <FileEdit className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Note Input Box (when opened) */}
              {activeNoteParaId === para.id && (
                <div className="p-3 bg-[#F7F3EB] border-b border-[#E8DDCE] space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium text-[#69705A]">
                    <span>Thêm ghi chú cá nhân cho đoạn {para.id}:</span>
                    <button 
                      onClick={() => setActiveNoteParaId(null)}
                      className="text-xs text-[#302A25]/60 hover:text-[#302A25]"
                    >
                      Hủy
                    </button>
                  </div>
                  <textarea
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="Ghi lại cảm nhận về nghệ thuật dịch, hình ảnh hoặc sắc thái ngôn từ..."
                    rows={2}
                    className="w-full text-xs p-2.5 rounded-lg border border-[#E8DDCE] bg-[#FFFCF7] focus:outline-hidden focus:ring-1 focus:ring-[#69705A]"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={() => handleSaveNote(para.id)}
                      className="px-3 py-1 bg-[#69705A] text-[#FFFCF7] text-xs font-medium rounded-md hover:bg-[#585e4b]"
                    >
                      Lưu ghi chú
                    </button>
                  </div>
                </div>
              )}

              {/* Content Area: Two Parallel Horizontal Columns */}
              <div className="px-2.5 py-3 sm:p-5 md:p-6">
                
                {/* Two parallel columns aligned horizontally side-by-side on both mobile and desktop */}
                <div className={
                  viewMode === 'bilingual' 
                    ? 'grid grid-cols-2 gap-2.5 sm:gap-6 md:gap-8 items-start' 
                    : 'space-y-4'
                }>
                  
                  {/* English Column */}
                  {(viewMode === 'bilingual' || viewMode === 'en_only') && (
                    <div className="min-w-0">
                      <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#69705A] font-bold mb-1.5 flex items-center space-x-1">
                        <span>{colEn}</span>
                      </div>
                      <div className={`font-serif text-[#302A25] whitespace-pre-line break-words ${fontSizeClass}`}>
                        {renderInteractiveText(para.enText, para.wordIds)}
                      </div>
                    </div>
                  )}

                  {/* Vietnamese Column */}
                  {(viewMode === 'bilingual' || viewMode === 'vi_only') && (
                    <div className={`min-w-0 ${viewMode === 'bilingual' ? 'border-l border-[#E8DDCE]/80 pl-2.5 sm:pl-6 md:pl-8' : ''}`}>
                      <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#A66E53] font-bold mb-1.5 flex items-center space-x-1">
                        <span>{colVi}</span>
                      </div>
                      {para.hasTranslation ? (
                        <div className={`font-serif text-[#302A25]/90 whitespace-pre-line break-words ${fontSizeClass}`}>
                          {renderViText(para.viText, para.wordIds)}
                        </div>
                      ) : (
                        <div className={`p-2 sm:p-3 rounded-lg bg-[#F7F3EB] border border-dashed border-[#E8DDCE] ${noteSizeClass} text-[#302A25]/70 flex items-start space-x-1.5 sm:space-x-2`}>
                          <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-amber-800">Chưa có bản dịch trong tài liệu cung cấp</p>
                            <p className="mt-0.5 text-[#302A25]/70 hidden xs:block sm:block">
                              Đoạn này thuộc phần nguyên tác mở rộng nhằm cung cấp toàn cảnh văn bản cho học sinh Chuyên Văn đối chiếu.
                            </p>
                          </div>
                        </div>
                      )}
                      
                      {para.translationNote && (
                        <p className={`mt-2 sm:mt-3 ${noteSizeClass} text-[#69705A] italic border-t border-dashed border-[#E8DDCE]/60 pt-1.5 sm:pt-2 break-words`}>
                          * {para.translationNote}
                        </p>
                      )}
                    </div>
                  )}

                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Floating Word Lookup Modal / Side Drawer */}
      <WordLookupModal
        word={selectedWord}
        workId={workId}
        onClose={() => setSelectedWord(null)}
      />

    </div>
  );
};
