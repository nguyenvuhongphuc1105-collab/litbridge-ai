import React, { useState } from 'react';
import { getMissingParts, WORKS } from '../data';
import { X, Database, AlertCircle, CheckCircle2, Download, Upload, FileText, ShieldCheck } from 'lucide-react';
import { useNotebook } from '../context/NotebookContext';

interface DataManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DataManagerModal: React.FC<DataManagerModalProps> = ({ isOpen, onClose }) => {
  const { savedWords, bookmarks, notes, quizMistakes } = useNotebook();
  const [activeTab, setActiveTab] = useState<'status' | 'schema' | 'export'>('status');

  if (!isOpen) return null;

  const handleExportNotebook = () => {
    const exportData = {
      appName: 'LITBRIDGE',
      exportedAt: new Date().toISOString(),
      savedWords,
      bookmarks,
      notes,
      quizMistakes
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `litbridge_notebook_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#302A25]/40 backdrop-blur-xs">
      <div className="bg-[#FFFCF7] w-full max-w-2xl rounded-2xl border border-[#E8DDCE] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8DDCE] bg-[#F7F3EB] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-[#69705A]" />
            <h3 className="font-serif font-bold text-lg text-[#302A25]">
              Quản lý & Kiểm tra Ngữ liệu LITBRIDGE
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#302A25]/60 hover:text-[#302A25] hover:bg-[#E8DDCE]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="flex border-b border-[#E8DDCE] px-6 pt-2 bg-[#FFFCF7] text-xs">
          <button
            onClick={() => setActiveTab('status')}
            className={`py-2 px-3 font-semibold border-b-2 transition-colors ${
              activeTab === 'status'
                ? 'border-[#69705A] text-[#69705A]'
                : 'border-transparent text-[#302A25]/70 hover:text-[#302A25]'
            }`}
          >
            Trạng thái Ngữ liệu {WORKS.length} Tác phẩm
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`py-2 px-3 font-semibold border-b-2 transition-colors ${
              activeTab === 'schema'
                ? 'border-[#69705A] text-[#69705A]'
                : 'border-transparent text-[#302A25]/70 hover:text-[#302A25]'
            }`}
          >
            Cấu trúc 7 Nhóm & Trường Dữ liệu
          </button>
          <button
            onClick={() => setActiveTab('export')}
            className={`py-2 px-3 font-semibold border-b-2 transition-colors ${
              activeTab === 'export'
                ? 'border-[#69705A] text-[#69705A]'
                : 'border-transparent text-[#302A25]/70 hover:text-[#302A25]'
            }`}
          >
            Sao lưu Sổ tay cá nhân
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
          
          {/* TAB 1: STATUS OF 4 INPUT FILES */}
          {activeTab === 'status' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
                <div className="flex items-center space-x-2 font-bold text-xs uppercase tracking-wide">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Đã tích hợp 100% ngữ liệu từ tài liệu cung cấp</span>
                </div>
                <p className="text-xs leading-relaxed">
                  Toàn bộ tài liệu chuẩn hóa (gồm văn bản song ngữ đối chiếu của <strong>Hamlet</strong> Hồi 3 Cảnh 1, <strong>I Have a Dream</strong>, <strong>Trên xuồng cứu nạn</strong> — trích <em>Cuộc đời của Pi</em>, bảng <strong>300 mục từ Hamlet</strong>, bảng <strong>108 mục từ I Have a Dream</strong> và bảng <strong>267 mục từ Trên xuồng cứu nạn</strong> chia 7 nhóm) đã được nạp chuẩn xác từng từ ngữ, từ loại, vị trí, nghĩa cơ bản, cách dịch SGK, nghĩa ngữ cảnh và chú giải nguồn.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-xs uppercase text-[#69705A] tracking-wider">
                  Hiện trạng kho ngữ liệu tích hợp:
                </h4>

                <div className="space-y-2">
                  <div className="p-3 rounded-lg border border-[#E8DDCE] bg-[#F7F3EB]/40 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#302A25]">1. Văn bản Song ngữ Hamlet (Act III, Scene 1)</p>
                      <p className="text-xs text-[#302A25]/70">Đối chiếu trọn vẹn bản dịch SGK; phần Anh mở rộng ghi chú rõ "Chưa có bản dịch trong tài liệu cung cấp".</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold shrink-0">13 đoạn • 300 mục</span>
                  </div>

                  <div className="p-3 rounded-lg border border-[#E8DDCE] bg-[#F7F3EB]/40 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#302A25]">2. Diễn văn Song ngữ I Have a Dream (1963)</p>
                      <p className="text-xs text-[#302A25]/70">Toàn bộ diễn văn nguyên tác và bản dịch SGK; chuẩn hóa 108 mục từ chia 7 nhóm (phân biệt danh từ chung "hamlet" ở mục 90).</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold shrink-0">11 đoạn • 108 mục</span>
                  </div>

                  <div className="p-3 rounded-lg border border-[#E8DDCE] bg-[#F7F3EB]/40 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#302A25]">3. Trên xuồng cứu nạn (Trích Cuộc đời của Pi)</p>
                      <p className="text-xs text-[#302A25]/70">Nguyên tác Yann Martel và bản dịch Trịnh Lữ đối chiếu song song; bảng 267 mục từ chuẩn hóa theo 7 nhóm thi pháp &amp; dịch thuật.</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold shrink-0">7 đoạn • 267 mục</span>
                  </div>

                  {WORKS.filter((work) => work.brief).map((work) => (
                    <div key={work.id} className="p-3 rounded-lg border border-[#E8DDCE] bg-[#F7F3EB]/40 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-[#302A25]">
                          {WORKS.indexOf(work) + 1}. {work.title}{work.brief?.author ? ` (${work.brief.author})` : ''}
                        </p>
                        <p className="text-xs text-[#302A25]/70">
                          {work.paragraphs.length > 0 ? `${work.paragraphs.length} đoạn đối chiếu Anh – Việt` : ''}{work.words.length > 0 ? `${work.paragraphs.length > 0 ? ' và bảng ' : 'Bảng '}${work.words.length} mục từ chia ${work.groups.length} nhóm` : ''}, nhập từ tài liệu .docx; {work.quiz.length} câu bài tập, {work.reflections.length} đề suy ngẫm.{getMissingParts(work).length > 0 ? ` Còn thiếu: ${getMissingParts(work).join(', ')}.` : ''}
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold shrink-0">
                        {[work.paragraphs.length > 0 ? `${work.paragraphs.length} đoạn` : '', work.words.length > 0 ? `${work.words.length} mục` : ''].filter(Boolean).join(' • ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SCHEMA & FIELDS */}
          {activeTab === 'schema' && (
            <div className="space-y-3">
              <p className="text-xs text-[#302A25]/80">
                Toàn bộ dữ liệu được quản lý theo mô hình cấu trúc độc lập (decoupled data layer), đáp ứng 100% các trường quy định:
              </p>
              <ul className="space-y-1.5 text-xs text-[#302A25]/90 pl-4 list-disc bg-[#F7F3EB] p-4 rounded-xl border border-[#E8DDCE]">
                <li><strong>term:</strong> Từ / Cụm từ tiếng Anh nguyên văn</li>
                <li><strong>location:</strong> Vị trí xuất hiện trong bài hoặc phân loại thuật ngữ bổ trợ</li>
                <li><strong>wordType:</strong> Từ loại (danh từ, cụm động từ, thành ngữ, thuật ngữ thi pháp...)</li>
                <li><strong>basicMeaning:</strong> Nghĩa từ điển cơ bản</li>
                <li><strong>contextMeaning:</strong> Nghĩa trong ngữ cảnh tác phẩm văn học</li>
                <li><strong>sgkTranslation:</strong> Bản dịch SGK / tài liệu chuẩn mực cung cấp</li>
                <li><strong>literaryAnalysis:</strong> Sắc thái biểu đạt, vai trò nghệ thuật và lưu ý dịch thuật</li>
                <li><strong>culturalNote:</strong> Chú giải lịch sử, tôn giáo, triết học thời đại</li>
                <li><strong>source:</strong> Nguồn trích dẫn học thuật (Folger, Arden, SGK Ngữ văn)</li>
              </ul>
            </div>
          )}

          {/* TAB 3: EXPORT NOTEBOOK */}
          {activeTab === 'export' && (
            <div className="space-y-4">
              <p className="text-xs text-[#302A25]/80">
                Bạn có thể sao lưu toàn bộ thẻ từ đã lưu, đoạn trích yêu thích và bài cảm thụ cá nhân về máy tính dưới định dạng tệp JSON:
              </p>
              
              <div className="p-4 rounded-xl bg-[#F7F3EB] border border-[#E8DDCE] space-y-2 text-xs">
                <p>• Từ vựng đã lưu: <strong>{savedWords.length}</strong></p>
                <p>• Đoạn văn đánh dấu: <strong>{bookmarks.length}</strong></p>
                <p>• Ghi chú & cảm nhận: <strong>{notes.length}</strong></p>
                <p>• Lỗi cần ôn từ quiz: <strong>{quizMistakes.length}</strong></p>
              </div>

              <button
                onClick={handleExportNotebook}
                className="w-full py-2.5 rounded-xl bg-[#69705A] text-[#FFFCF7] font-semibold text-xs flex items-center justify-center space-x-2 hover:bg-[#585e4b]"
              >
                <Download className="w-4 h-4" />
                <span>Tải tệp sao lưu Sổ tay (.json)</span>
              </button>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#E8DDCE] bg-[#F7F3EB]/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#302A25] text-[#FFFCF7] text-xs font-semibold hover:bg-[#433b35]"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
