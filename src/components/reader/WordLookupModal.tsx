import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Bookmark, BookmarkCheck, X, ChevronDown, ChevronUp, ExternalLink, Sparkles, BookOpen } from 'lucide-react';
import { WordItem, WorkId } from '../../types';
import { useAudio } from '../../context/AudioContext';
import { useNotebook } from '../../context/NotebookContext';
import { parseAnnotationLayers } from '../../utils/annotationParser';
import { useAiChat } from '../../context/AiChatContext';
import { findParagraphById, getWorkTitle } from '../../data';

interface WordLookupModalProps {
  word: WordItem | null;
  workId: WorkId;
  onClose: () => void;
  onJumpToParagraph?: (paragraphId: string) => void;
}

export const WordLookupModal: React.FC<WordLookupModalProps> = ({
  word,
  workId,
  onClose,
  onJumpToParagraph
}) => {
  const { speakText, isPlaying, activeId, stopAudio, audioError } = useAudio();
  const { toggleSaveWord, isWordSaved } = useNotebook();
  const { openChat } = useAiChat();
  
  const [showExtended, setShowExtended] = useState(false);
  const [autoPronounce, setAutoPronounce] = useState(false);

  // Auto pronounce effect if user toggled it on
  useEffect(() => {
    if (word && autoPronounce) {
      speakText(`word-${word.id}`, word.term, 'en-US');
    }
  }, [word?.id, autoPronounce, speakText]);

  if (!word) return null;

  const saved = isWordSaved(word.id);
  const isCurrentPlaying = isPlaying && activeId === `word-${word.id}`;

  const handleAudioStandard = () => {
    if (isPlaying && activeId === `word-std-${word.id}`) {
      stopAudio();
    } else {
      speakText(`word-std-${word.id}`, word.term, 'en-US', 1.0);
    }
  };

  const handleAudioSlowIpa = () => {
    if (isPlaying && activeId === `word-slow-${word.id}`) {
      stopAudio();
    } else {
      speakText(`word-slow-${word.id}`, word.term, 'en-US', 0.65);
    }
  };

  const isStdPlaying = isPlaying && activeId === `word-std-${word.id}`;
  const isSlowPlaying = isPlaying && activeId === `word-slow-${word.id}`;

  return (
    <>
      {/* Backdrop for mobile */}
      <div 
        className="fixed inset-0 bg-[#302A25]/30 backdrop-blur-[2px] z-50 md:hidden"
        onClick={onClose}
      />

      {/* Main Container: Floating side drawer on Desktop / Bottom Sheet on Mobile */}
      <div 
        className={`fixed z-50 transition-all duration-300 ease-out
          inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl shadow-2xl border-t border-[#E8DDCE]
          md:inset-auto md:top-24 md:right-6 md:bottom-auto md:w-[460px] md:max-h-[calc(100vh-120px)] md:rounded-xl md:border md:shadow-xl
          bg-[#FFFCF7] text-[#302A25] flex flex-col overflow-hidden
        `}
      >
        {/* Header Bar */}
        <div className="px-5 py-4 border-b border-[#E8DDCE] bg-[#F7F3EB]/70 flex items-center justify-between shrink-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
            <span className="whitespace-nowrap text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#69705A]/15 text-[#69705A]">
              {word.isSupplementaryTerm ? 'Thuật ngữ phân tích' : 'Mục từ nguyên tác'}
            </span>
            <span className="whitespace-nowrap text-sm text-[#302A25]/60 font-mono font-semibold">
              {word.id}
            </span>
            <span className="whitespace-nowrap text-xs text-[#A66E53] font-medium px-2 py-0.5 rounded bg-[#E8DDCE]/40 border border-[#E8DDCE]">
              Nhóm {word.groupId}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Auto speak toggle */}
            <label className="hidden sm:flex items-center space-x-1.5 text-sm text-[#302A25]/70 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoPronounce}
                onChange={(e) => setAutoPronounce(e.target.checked)}
                className="rounded-sm text-[#69705A] focus:ring-0 border-[#E8DDCE]"
              />
              <span className="text-xs">Tự nghe</span>
            </label>

            {/* Save to Notebook Button */}
            <button
              onClick={() => toggleSaveWord(word.id, workId)}
              className={`p-1.5 rounded-lg border transition-colors flex items-center space-x-1 text-sm font-medium ${
                saved
                  ? 'bg-[#A66E53] text-[#FFFCF7] border-[#A66E53]'
                  : 'bg-[#FFFCF7] text-[#302A25]/80 border-[#E8DDCE] hover:bg-[#E8DDCE]/50'
              }`}
              title={saved ? 'Đã lưu vào Sổ tay' : 'Lưu vào Sổ tay'}
            >
              {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              <span className="hidden sm:inline">{saved ? 'Đã lưu' : 'Lưu sổ tay'}</span>
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#302A25]/70 hover:bg-[#E8DDCE] hover:text-[#302A25] transition-colors"
              aria-label="Đóng thẻ tra cứu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 overflow-y-auto scrollbar-custom space-y-4 text-base leading-relaxed">
          
          {/* Main Term & Audio Box with Dual Pronunciation */}
          <div className="p-3.5 rounded-xl bg-[#F7F3EB]/80 border border-[#E8DDCE] space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-3xl font-bold text-[#302A25] tracking-tight">
                  {word.term}
                </h3>
                {word.ipa && (
                  <div className="inline-flex items-center space-x-1.5 mt-1">
                    <span className="font-mono text-base font-semibold text-[#69705A] bg-[#FFFCF7] px-2 py-0.5 rounded border border-[#E8DDCE]">
                      {word.ipa}
                    </span>
                    <span className="text-xs text-[#302A25]/60 uppercase tracking-wide">IPA</span>
                  </div>
                )}
                <p className="text-sm text-[#302A25]/60 mt-1 italic">
                  {word.wordType} • Vị trí: <span className="font-medium text-[#302A25]/80">{word.location}</span>
                </p>
              </div>
            </div>

            {/* Dual Audio Actions: Standard & Slow IPA Reading */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#E8DDCE]/60">
              <button
                onClick={handleAudioStandard}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center space-x-1.5 shadow-2xs ${
                  isStdPlaying
                    ? 'bg-[#69705A] text-[#FFFCF7] ring-2 ring-[#69705A]/30'
                    : 'bg-[#FFFCF7] text-[#302A25] hover:bg-[#69705A] hover:text-[#FFFCF7] border border-[#E8DDCE]'
                }`}
                title="Phát âm tốc độ chuẩn"
              >
                {isStdPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#69705A]" />}
                <span>Phát âm chuẩn (1.0x)</span>
              </button>

              <button
                onClick={handleAudioSlowIpa}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center space-x-1.5 shadow-2xs ${
                  isSlowPlaying
                    ? 'bg-[#A66E53] text-[#FFFCF7] ring-2 ring-[#A66E53]/30'
                    : 'bg-[#FFFCF7] text-[#A66E53] hover:bg-[#A66E53] hover:text-[#FFFCF7] border border-[#E8DDCE]'
                }`}
                title="Đọc chậm từng âm vị để luyện theo phiên âm IPA"
              >
                {isSlowPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#A66E53]" />}
                <span>Đọc chậm theo IPA (0.7x)</span>
              </button>
            </div>
          </div>

          {audioError && (
            <div className="p-2 rounded bg-amber-50 border border-amber-200 text-amber-800 text-sm">
              {audioError}
            </div>
          )}

          {/* Nghĩa từ điển cơ bản & Cách dịch trong SGK */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#FFFCF7] border border-[#E8DDCE]">
              <span className="text-xs uppercase font-bold tracking-wider text-[#302A25]/70 block mb-0.5">
                Nghĩa từ điển cơ bản:
              </span>
              <p className="text-[#302A25] text-sm">
                {word.basicMeaning}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#E8DDCE]/30 border border-[#E8DDCE]">
              <span className="text-xs uppercase font-bold tracking-wider text-[#69705A] block mb-0.5">
                Cách dịch trong SGK:
              </span>
              <p className="font-serif italic text-[#302A25] text-base">
                "{word.sgkTranslation}"
              </p>
            </div>
          </div>

          {/* Nghĩa trong ngữ cảnh (Context Meaning) */}
          <div className="bg-[#F7F3EB] p-3.5 rounded-lg border border-[#E8DDCE]">
            <span className="text-xs uppercase font-bold tracking-wider text-[#A66E53] block mb-1">
              Nghĩa trong ngữ cảnh tác phẩm
            </span>
            <p className="font-medium text-[#302A25] text-lg leading-snug">
              {word.contextMeaning}
            </p>
          </div>

          {/* CHÚ GIẢI VÀ NGUỒN (Đa tầng: Văn học, Ngôn ngữ, Lịch sử – văn hóa, Giá trị phân tích, Nguồn) */}
          <div className="space-y-2 pt-2 border-t border-[#E8DDCE]/70">
            <div className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#302A25]">
              <Sparkles className="w-3.5 h-3.5 text-[#A66E53]" />
              <span>Chú giải và nguồn (Đa tầng phân tích)</span>
            </div>

            <div className="space-y-2 text-sm">
              {(() => {
                const raw = word.notesAndSources || word.literaryAnalysis || '';
                const layers = parseAnnotationLayers(raw);

                if (layers.length === 0) {
                  return (
                    <p className="text-[#302A25]/80 bg-[#FFFCF7] p-3 rounded-lg border border-[#E8DDCE]">
                      {raw || 'Chưa có chú giải bổ sung.'}
                    </p>
                  );
                }

                return layers.map((layer, idx) => {
                  const styleMap = {
                    van_hoc: {
                      badge: 'bg-[#69705A] text-white',
                      bg: 'bg-[#69705A]/10 border-[#69705A]/30',
                      text: 'text-[#302A25]'
                    },
                    ngon_ngu: {
                      badge: 'bg-[#4338CA] text-white',
                      bg: 'bg-[#4338CA]/10 border-[#4338CA]/30',
                      text: 'text-[#302A25]'
                    },
                    lich_su_van_hoa: {
                      badge: 'bg-[#A66E53] text-white',
                      bg: 'bg-[#A66E53]/10 border-[#A66E53]/30',
                      text: 'text-[#302A25]'
                    },
                    gia_tri_phan_tich: {
                      badge: 'bg-[#D97706] text-white',
                      bg: 'bg-[#D97706]/10 border-[#D97706]/30',
                      text: 'text-[#302A25]'
                    },
                    nguon: {
                      badge: 'bg-[#4B5563] text-white',
                      bg: 'bg-[#F7F3EB] border-[#E8DDCE]',
                      text: 'text-[#302A25]/80 italic'
                    },
                    khac: {
                      badge: 'bg-[#302A25]/80 text-white',
                      bg: 'bg-[#FFFCF7] border-[#E8DDCE]',
                      text: 'text-[#302A25]'
                    }
                  }[layer.type];

                  return (
                    <div key={idx} className={`p-3 rounded-lg border ${styleMap.bg} space-y-1`}>
                      <span className={`inline-block text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${styleMap.badge}`}>
                        {layer.label}
                      </span>
                      <p className={`text-sm leading-relaxed ${styleMap.text}`}>
                        {layer.content}
                      </p>
                    </div>
                  );
                });
              })()}
            </div>
          </div>

          {/* Actions: Ask AI & Jump to paragraph */}
          <div className="pt-2 space-y-2">
            <button
              onClick={() => {
                const para = word.paragraphId ? findParagraphById(word.paragraphId)?.paragraph : undefined;
                openChat({
                  workId,
                  term: word.term,
                  location: word.location,
                  basicMeaning: word.basicMeaning,
                  contextMeaning: word.contextMeaning,
                  sgkTranslation: word.sgkTranslation,
                  notesAndSources: word.notesAndSources,
                  paragraphText: para ? {
                    speaker: para.speaker,
                    enText: para.enText,
                    viText: para.viText,
                    hasTranslation: para.hasTranslation
                  } : undefined
                }, `Giải thích từ "${word.term}" trong ngữ cảnh tác phẩm ${getWorkTitle(workId)}`);
              }}
              className="w-full py-2.5 px-3 rounded-lg bg-[#69705A] hover:bg-[#585e4b] text-[#FFFCF7] text-sm font-semibold flex items-center justify-center space-x-1.5 transition-colors shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E8DDCE]" />
              <span>Hỏi AI về từ này</span>
            </button>

            {word.paragraphId && onJumpToParagraph && (
              <button
                onClick={() => {
                  onJumpToParagraph(word.paragraphId!);
                  onClose();
                }}
                className="w-full py-2 px-3 rounded-lg border border-[#E8DDCE] bg-[#F7F3EB] hover:bg-[#E8DDCE]/60 text-sm font-medium text-[#302A25] flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#69705A]" />
                <span>Xem trực tiếp trong văn bản đọc ({word.paragraphId})</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </>
  );
};
