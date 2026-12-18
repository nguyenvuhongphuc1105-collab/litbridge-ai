import React from 'react';
import { ArrowRight, BookmarkCheck, GraduationCap, Layers, ExternalLink } from 'lucide-react';
import { getMissingParts, type WorkEntry } from '../data';

interface WorkBriefOverviewProps {
  work: WorkEntry;
  onOpen: () => void;
}

/** Overview for works imported from a vocabulary .docx: only facts stated in the source document. */
export const WorkBriefOverview: React.FC<WorkBriefOverviewProps> = ({ work, onOpen }) => {
  const brief = work.brief;
  const supplementary = work.words.filter((w) => w.isSupplementaryTerm).length;
  const missing = getMissingParts(work);
  let section = 0;
  const nextSection = () => ++section;
  const facts: [string, string | undefined][] = [
    ['Tác phẩm', brief?.title ?? work.title],
    ['Tác giả', brief?.author],
    ['Nguyên tác', brief?.originalWork],
    ['Sách giáo khoa', brief?.textbook],
  ];
  const stats = [
    ...(work.words.length > 0
      ? [
          { value: work.words.length, label: 'mục từ vựng' },
          { value: work.groups.length, label: 'nhóm từ' },
          { value: supplementary, label: 'thuật ngữ bổ trợ' },
        ]
      : []),
    ...(work.paragraphs.length > 0 ? [{ value: work.paragraphs.length, label: 'đoạn đối chiếu Anh – Việt' }] : []),
    ...(work.quiz.length > 0 ? [{ value: work.quiz.length, label: 'câu bài tập' }] : []),
    ...(work.reflections.length > 0 ? [{ value: work.reflections.length, label: 'đề suy ngẫm' }] : []),
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-8">
        {/* 1. Giới thiệu ngữ liệu */}
        <div className="space-y-5">
          <div className="flex items-center space-x-2 border-b border-[#E8DDCE] pb-3">
            <GraduationCap className="w-5 h-5 text-[#69705A]" />
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#302A25]">{nextSection()}. Giới thiệu ngữ liệu</h3>
          </div>

          <dl className="p-4 bg-[#F7F3EB] rounded-xl border border-[#E8DDCE] text-xs sm:text-sm space-y-1.5">
            {facts
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label} className="flex gap-2">
                  <dt className="font-bold text-[#302A25] shrink-0">{label}:</dt>
                  <dd className="text-[#302A25]/90 font-serif">{value}</dd>
                </div>
              ))}
          </dl>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="p-3 rounded-xl bg-[#F7F3EB]/70 border border-[#E8DDCE] text-center">
                <p className={`font-serif text-2xl font-bold ${work.textClass}`}>{stat.value}</p>
                <p className="text-[11px] text-[#302A25]/70 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>

          {missing.length > 0 && (
            <p className="text-sm text-[#302A25]/70 italic">
              {missing.join(', ').replace(/^./, (c) => c.toUpperCase())} cho ngữ liệu này đang được bổ sung.
            </p>
          )}
        </div>

        {/* 2. Các nhóm từ */}
        {work.groups.length > 0 && (
        <div className="space-y-4 border-t border-[#E8DDCE] pt-7">
          <div className="flex items-center space-x-2 border-b border-[#E8DDCE] pb-3">
            <Layers className="w-5 h-5 text-[#A66E53]" />
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#302A25]">{nextSection()}. {work.groups.length} nhóm từ vựng</h3>
          </div>
          <ul className="space-y-2">
            {work.groups.map((group) => (
              <li
                key={group.id}
                className="p-3 rounded-xl bg-[#F7F3EB]/70 border border-[#E8DDCE] text-xs sm:text-sm text-[#302A25]/90 font-serif"
              >
                {group.name}
              </li>
            ))}
          </ul>
        </div>
        )}

        {/* 3. Quy ước của bảng từ */}
        {brief && brief.notes.length > 0 && (
          <div className="space-y-4 border-t border-[#E8DDCE] pt-7">
            <div className="flex items-center space-x-2 border-b border-[#E8DDCE] pb-3">
              <BookmarkCheck className="w-5 h-5 text-[#69705A]" />
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#302A25]">{nextSection()}. Quy ước của bảng từ</h3>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#302A25]/85 list-disc pl-5">
              {brief.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        )}

        {/* 4. Nguồn tư liệu */}
        {brief && brief.sources.length > 0 && (
          <div className="space-y-2 border-t border-[#E8DDCE] pt-6 bg-[#F7F3EB]/50 p-4 rounded-xl">
            <h5 className="font-bold text-xs uppercase text-[#69705A] tracking-wider">{nextSection()}. Văn bản đối chiếu</h5>
            <ul className="space-y-1 text-xs text-[#302A25]/80 list-disc pl-4">
              {brief.sources.map((source) => (
                <li key={source.label} className="italic">
                  {source.url ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#E8DDCE] hover:text-[#69705A] inline-flex items-center gap-1"
                    >
                      {source.label}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    source.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <button
            onClick={onOpen}
            className="px-6 py-2.5 rounded-xl bg-[#69705A] text-[#FFFCF7] text-xs font-bold flex items-center space-x-2 hover:bg-[#585e4b] shadow-xs cursor-pointer"
          >
            <span>{work.paragraphs.length > 0 ? 'Chuyển sang Đọc song ngữ' : 'Mở bảng từ vựng'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
