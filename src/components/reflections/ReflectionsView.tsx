import React, { useState } from 'react';
import { Lightbulb, Quote, Save, Sparkles, Check, HelpCircle } from 'lucide-react';
import { ReflectionPrompt, WorkId } from '../../types';
import { useNotebook } from '../../context/NotebookContext';

interface ReflectionsViewProps {
  workId: WorkId;
  reflections: ReflectionPrompt[];
}

export const ReflectionsView: React.FC<ReflectionsViewProps> = ({
  workId,
  reflections
}) => {
  const { addNote } = useNotebook();
  const [studentReflections, setStudentReflections] = useState<Record<string, string>>({});
  const [savedStatus, setSavedStatus] = useState<Record<string, boolean>>({});

  const handleTextChange = (id: string, text: string) => {
    setStudentReflections(prev => ({ ...prev, [id]: text }));
    if (savedStatus[id]) {
      setSavedStatus(prev => ({ ...prev, [id]: false }));
    }
  };

  const handleSaveToNotebook = (prompt: ReflectionPrompt) => {
    const text = studentReflections[prompt.id];
    if (!text || !text.trim()) return;

    addNote(
      workId,
      `[Suy ngẫm: ${prompt.title}]\nCâu hỏi: ${prompt.question}\n\nBài làm cảm thụ:\n${text.trim()}`
    );

    setSavedStatus(prev => ({ ...prev, [prompt.id]: true }));
    setTimeout(() => {
      setSavedStatus(prev => ({ ...prev, [prompt.id]: false }));
    }, 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      {/* Intro Banner */}
      <div className="bg-[#FFFCF7] p-5 sm:p-6 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-2">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#A66E53]">
          <Sparkles className="w-4 h-4" />
          <span>Không gian đối thoại & Trầm tư học thuật</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25]">
          Suy ngẫm & Cảm thụ sau khi đọc
        </h3>
        <p className="text-xs sm:text-sm text-[#302A25]/80 leading-relaxed">
          Văn chương không có một đáp án độc tôn. Các câu hỏi mở dưới đây không chấm điểm đúng/sai máy móc, mà đóng vai trò là "chiếc cầu dẫn" gợi ý để học sinh Chuyên Văn tự do khám phá chân trời tư tưởng của nguyên tác và nghệ thuật dịch thuật.
        </p>
      </div>

      {/* Prompts List */}
      <div className="space-y-8">
        {reflections.map((prompt, index) => {
          const content = studentReflections[prompt.id] || '';
          const isSaved = savedStatus[prompt.id] || false;

          return (
            <div
              key={prompt.id}
              className="bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] shadow-xs p-6 sm:p-8 space-y-6"
            >
              {/* Prompt Title & Question */}
              <div className="space-y-2 border-b border-[#E8DDCE] pb-4">
                <span className="text-[11px] uppercase font-bold tracking-wider text-[#69705A] block">
                  Đề mục suy ngẫm #{index + 1}
                </span>
                <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#302A25]">
                  {prompt.title}
                </h4>
                <p className="font-serif text-base sm:text-lg text-[#302A25] font-medium leading-relaxed">
                  {prompt.question}
                </p>
              </div>

              {/* Guiding Hints */}
              <div className="bg-[#F7F3EB] p-4 sm:p-5 rounded-xl border border-[#E8DDCE] space-y-3">
                <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#69705A]">
                  <Lightbulb className="w-4 h-4 text-[#A66E53]" />
                  <span>Gợi ý định hướng tư duy & Đặt vấn đề</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#302A25]/90 pl-5 list-disc">
                  {prompt.guidingHints.map((hint, hIdx) => (
                    <li key={hIdx} className="leading-relaxed">
                      {hint}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Textual & Translation Evidence */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#302A25]/70 flex items-center space-x-1.5">
                  <Quote className="w-3.5 h-3.5 text-[#69705A]" />
                  <span>Dẫn chứng & Phân tích gợi ý:</span>
                </span>

                <div className="p-4 rounded-xl bg-[#FFFCF7] border border-[#E8DDCE] space-y-2 font-serif text-xs sm:text-sm">
                  {prompt.literaryEvidence.en && (
                    <p className="italic text-[#302A25] font-medium">"{prompt.literaryEvidence.en}"</p>
                  )}
                  {prompt.literaryEvidence.vi && (
                    <p className="italic text-[#302A25]/80 border-t border-dashed border-[#E8DDCE] pt-2">"{prompt.literaryEvidence.vi}"</p>
                  )}
                  <p className="text-[11px] sm:text-xs text-[#69705A] font-sans font-medium mt-2 bg-[#F7F3EB] p-2.5 rounded">
                    💡 <strong>Điểm nút thẩm mỹ:</strong> {prompt.literaryEvidence.analysisNote}
                  </p>
                </div>
              </div>

              {/* Student Note Area */}
              <div className="space-y-2.5 pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#302A25] block">
                  Không gian ghi chép bài cảm thụ của bạn:
                </label>
                <textarea
                  value={content}
                  onChange={(e) => handleTextChange(prompt.id, e.target.value)}
                  placeholder="Ghi lại luận điểm, cảm nhận cá nhân hoặc những so sánh đối chiếu sắc thái ngôn từ mà bạn đúc kết được..."
                  rows={4}
                  className="w-full text-xs sm:text-sm p-4 rounded-xl border border-[#E8DDCE] bg-[#F7F3EB]/30 focus:bg-[#FFFCF7] focus:outline-hidden focus:ring-2 focus:ring-[#69705A]/30 leading-relaxed font-serif"
                />
                
                <div className="flex justify-end">
                  <button
                    onClick={() => handleSaveToNotebook(prompt)}
                    disabled={!content.trim()}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                      isSaved
                        ? 'bg-emerald-600 text-white'
                        : content.trim()
                        ? 'bg-[#69705A] text-[#FFFCF7] hover:bg-[#585e4b] shadow-xs'
                        : 'bg-[#E8DDCE] text-[#302A25]/40 cursor-not-allowed'
                    }`}
                  >
                    {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                    <span>{isSaved ? 'Đã lưu vào Sổ tay!' : 'Lưu vào Sổ tay của tôi'}</span>
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
