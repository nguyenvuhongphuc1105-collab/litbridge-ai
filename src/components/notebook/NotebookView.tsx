import React, { useState } from 'react';
import { 
  Bookmark, FileEdit, Trash2, Edit3, Volume2, VolumeX, BookOpen, 
  RotateCcw, Sparkles, Check, AlertCircle, Plus, Search
} from 'lucide-react';
import { useNotebook } from '../../context/NotebookContext';
import { useAudio } from '../../context/AudioContext';
import { findWordById, findParagraphById, getWorkTitle } from '../../data';
import { WordItem, WorkId } from '../../types';

interface NotebookViewProps {
  onJumpToParagraph: (workId: WorkId, paragraphId: string) => void;
  onOpenWordLookup: (word: WordItem, workId: WorkId) => void;
}

export const NotebookView: React.FC<NotebookViewProps> = ({
  onJumpToParagraph,
  onOpenWordLookup
}) => {
  const { 
    savedWords, toggleSaveWord, 
    bookmarks, toggleBookmark, 
    notes, addNote, updateNote, deleteNote, 
    quizMistakes, removeQuizMistake, clearAllQuizMistakes 
  } = useNotebook();

  const { speakText, isPlaying, activeId, stopAudio } = useAudio();

  const [activeTab, setActiveTab] = useState<'words' | 'bookmarks' | 'notes' | 'mistakes'>('words');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteWorkId, setNewNoteWorkId] = useState<WorkId>('hamlet');
  const [showNewNoteForm, setShowNewNoteForm] = useState(false);

  const handleAudio = (wordId: string, term: string) => {
    const playId = `notebook-word-${wordId}`;
    if (isPlaying && activeId === playId) {
      stopAudio();
    } else {
      speakText(playId, term, 'en-US');
    }
  };

  const handleStartEditNote = (id: string, content: string) => {
    setEditingNoteId(id);
    setEditingContent(content);
  };

  const handleSaveEditNote = (id: string) => {
    if (!editingContent.trim()) return;
    updateNote(id, editingContent);
    setEditingNoteId(null);
  };

  const handleCreateNote = () => {
    if (!newNoteContent.trim()) return;
    addNote(newNoteWorkId, newNoteContent);
    setNewNoteContent('');
    setShowNewNoteForm(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Header Banner */}
      <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#A66E53]">
          <Bookmark className="w-4 h-4" />
          <span>Sổ tay học tập cá nhân</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25]">
          Không gian Lưu trữ & Ôn tập Chuyên Văn
        </h2>
        <p className="text-xs sm:text-sm text-[#302A25]/80 max-w-3xl leading-relaxed">
          Tập hợp toàn bộ các mục từ tâm đắc, đoạn trích đã đánh dấu, nhật ký ghi chép cảm thụ văn học và danh sách các câu hỏi cần củng cố từ bài kiểm tra đọc hiểu.
        </p>

        {/* LocalStorage Sync Notice as specified in prompt */}
        <div className="pt-2">
          <span className="text-[11px] text-[#69705A] bg-[#F7F3EB] px-3 py-1 rounded-full border border-[#E8DDCE] inline-flex items-center space-x-1">
            <AlertCircle className="w-3.5 h-3.5 text-[#69705A]" />
            <span>Dữ liệu được lưu trữ trực tiếp trên trình duyệt của bạn (chưa đồng bộ qua đám mây đa thiết bị).</span>
          </span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E8DDCE] pb-2">
        <button
          onClick={() => setActiveTab('words')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center space-x-2 ${
            activeTab === 'words'
              ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs'
              : 'bg-[#FFFCF7] text-[#302A25]/70 hover:bg-[#F7F3EB]'
          }`}
        >
          <span>Từ vựng đã lưu</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/20">
            {savedWords.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center space-x-2 ${
            activeTab === 'bookmarks'
              ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs'
              : 'bg-[#FFFCF7] text-[#302A25]/70 hover:bg-[#F7F3EB]'
          }`}
        >
          <span>Đoạn văn đánh dấu</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/20">
            {bookmarks.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('notes')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center space-x-2 ${
            activeTab === 'notes'
              ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs'
              : 'bg-[#FFFCF7] text-[#302A25]/70 hover:bg-[#F7F3EB]'
          }`}
        >
          <span>Ghi chép cá nhân</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/20">
            {notes.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('mistakes')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center space-x-2 ${
            activeTab === 'mistakes'
              ? 'bg-[#A66E53] text-[#FFFCF7] shadow-xs'
              : 'bg-[#FFFCF7] text-[#302A25]/70 hover:bg-[#F7F3EB]'
          }`}
        >
          <span>Cần ôn từ Quiz</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/20">
            {quizMistakes.length}
          </span>
        </button>
      </div>

      {/* TAB 1: SAVED WORDS */}
      {activeTab === 'words' && (
        <div className="space-y-4">
          {savedWords.length === 0 ? (
            <div className="p-12 text-center bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] text-sm text-[#302A25]/70 space-y-2">
              <Sparkles className="w-8 h-8 text-[#A66E53] mx-auto opacity-50" />
              <p className="font-semibold text-base">Chưa có mục từ nào được lưu.</p>
              <p className="text-xs">Trong khi đọc văn bản hoặc tra cứu bảng từ, hãy bấm vào biểu tượng Bookmark để lưu từ vựng vào đây.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedWords.map(({ wordId, workId, savedAt }) => {
                const found = findWordById(wordId);
                if (!found) return null;
                const { word } = found;
                const isCurrentPlaying = isPlaying && activeId === `notebook-word-${word.id}`;

                return (
                  <div
                    key={word.id}
                    className="p-5 rounded-2xl border border-[#E8DDCE] bg-[#FFFCF7] shadow-xs hover:border-[#69705A]/50 transition-all flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-2 border-b border-[#E8DDCE]/60">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8DDCE]/60 text-[#302A25]">
                          {getWorkTitle(workId)}
                        </span>
                        <span className="text-[11px] text-[#302A25]/50">
                          {new Date(savedAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>

                      <div className="mt-3">
                        <h4 className="font-serif text-xl font-bold text-[#302A25]">
                          {word.term}
                        </h4>
                        {word.ipa && <p className="font-mono text-xs text-[#69705A]">{word.ipa}</p>}
                        
                        <p className="text-xs text-[#302A25] font-medium mt-2 bg-[#F7F3EB] p-2.5 rounded-lg border border-[#E8DDCE]/70">
                          {word.contextMeaning}
                        </p>

                        <p className="text-xs text-[#69705A] font-serif italic mt-2">
                          Bản dịch: "{word.sgkTranslation}"
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E8DDCE]/60 text-xs">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleAudio(word.id, word.term)}
                          className={`p-1.5 rounded-lg text-xs flex items-center space-x-1 ${
                            isCurrentPlaying ? 'bg-[#A66E53] text-white' : 'bg-[#69705A] text-white hover:bg-[#585e4b]'
                          }`}
                          title="Nghe phát âm"
                        >
                          {isCurrentPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          onClick={() => onOpenWordLookup(word, workId)}
                          className="text-xs text-[#69705A] hover:underline font-medium"
                        >
                          Mở thẻ tra cứu
                        </button>
                      </div>

                      <button
                        onClick={() => toggleSaveWord(word.id, workId)}
                        className="text-xs text-rose-600 hover:text-rose-800 p-1"
                        title="Bỏ lưu"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: BOOKMARKED PARAGRAPHS */}
      {activeTab === 'bookmarks' && (
        <div className="space-y-4">
          {bookmarks.length === 0 ? (
            <div className="p-12 text-center bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] text-sm text-[#302A25]/70 space-y-2">
              <Bookmark className="w-8 h-8 text-[#69705A] mx-auto opacity-50" />
              <p className="font-semibold text-base">Chưa có đoạn văn nào được đánh dấu.</p>
              <p className="text-xs">Trong bài đọc song ngữ, bấm vào biểu tượng cờ đánh dấu trên mỗi đoạn để lưu lại những trường đoạn yêu thích.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((bm) => {
                const found = findParagraphById(bm.paragraphId);
                return (
                  <div
                    key={bm.paragraphId}
                    className="p-5 rounded-2xl border border-[#E8DDCE] bg-[#FFFCF7] shadow-xs flex items-start justify-between gap-4"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs font-bold text-[#69705A] bg-[#F7F3EB] px-2 py-0.5 rounded border border-[#E8DDCE]">
                          {bm.paragraphId}
                        </span>
                        <span className="text-xs font-semibold text-[#A66E53]">
                          {getWorkTitle(bm.workId)}
                        </span>
                        <span className="text-[11px] text-[#302A25]/50">
                          {new Date(bm.savedAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      <p className="font-serif text-sm text-[#302A25] italic line-clamp-3 leading-relaxed">
                        "{bm.excerpt}"
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        onClick={() => onJumpToParagraph(bm.workId, bm.paragraphId)}
                        className="px-3 py-1.5 rounded-lg bg-[#69705A] text-[#FFFCF7] text-xs font-medium hover:bg-[#585e4b] flex items-center space-x-1"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Xem trong bài</span>
                      </button>

                      <button
                        onClick={() => toggleBookmark(bm.paragraphId, bm.workId, bm.excerpt)}
                        className="p-1.5 text-rose-600 hover:text-rose-800"
                        title="Bỏ đánh dấu"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PERSONAL NOTES */}
      {activeTab === 'notes' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs text-[#302A25]/70">
              Nhật ký đọc văn học và cảm thụ cá nhân
            </span>
            <button
              onClick={() => setShowNewNoteForm(!showNewNoteForm)}
              className="px-3 py-1.5 rounded-lg bg-[#69705A] text-[#FFFCF7] text-xs font-semibold hover:bg-[#585e4b] flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Viết ghi chú mới</span>
            </button>
          </div>

          {/* New Note Form */}
          {showNewNoteForm && (
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFCF7] border border-[#69705A] space-y-3 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-[#69705A]">
                <span>Tạo ghi chú mới:</span>
                <select
                  value={newNoteWorkId}
                  onChange={(e) => setNewNoteWorkId(e.target.value as WorkId)}
                  className="bg-[#F7F3EB] border border-[#E8DDCE] rounded px-2 py-1 text-xs"
                >
                  <option value="hamlet">Hamlet</option>
                  <option value="dream">I Have a Dream</option>
                  <option value="pi">Trên xuồng cứu nạn (Cuộc đời của Pi)</option>
                </select>
              </div>
              <textarea
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                placeholder="Nhập cảm nhận, liên hệ văn học hoặc ý tưởng dịch thuật..."
                rows={3}
                className="w-full text-xs sm:text-sm p-3 rounded-lg border border-[#E8DDCE] focus:outline-hidden focus:ring-1 focus:ring-[#69705A]"
              />
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setShowNewNoteForm(false)}
                  className="px-3 py-1 rounded text-xs text-[#302A25]/60 hover:text-[#302A25]"
                >
                  Hủy
                </button>
                <button
                  onClick={handleCreateNote}
                  className="px-4 py-1.5 rounded bg-[#69705A] text-white text-xs font-semibold hover:bg-[#585e4b]"
                >
                  Lưu ghi chú
                </button>
              </div>
            </div>
          )}

          {notes.length === 0 ? (
            <div className="p-12 text-center bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] text-sm text-[#302A25]/70 space-y-2">
              <FileEdit className="w-8 h-8 text-[#69705A] mx-auto opacity-50" />
              <p className="font-semibold text-base">Chưa có ghi chú nào.</p>
              <p className="text-xs">Hãy viết ghi chú phân tích từ các đoạn đọc hoặc từ phần Suy ngẫm sau đọc.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notes.map(note => {
                const isEditing = editingNoteId === note.id;

                return (
                  <div
                    key={note.id}
                    className="p-5 rounded-2xl border border-[#E8DDCE] bg-[#FFFCF7] shadow-xs space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs pb-2 border-b border-[#E8DDCE]/50">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#69705A] uppercase text-[10px] px-2 py-0.5 rounded bg-[#F7F3EB]">
                          {getWorkTitle(note.workId)}
                        </span>
                        {note.paragraphId && (
                          <span className="text-xs text-[#A66E53] font-medium">
                            Đoạn: {note.paragraphId}
                          </span>
                        )}
                        <span className="text-[11px] text-[#302A25]/50">
                          {new Date(note.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>

                      <div className="flex items-center space-x-1.5">
                        <button
                          onClick={() => handleStartEditNote(note.id, note.content)}
                          className="p-1 text-[#302A25]/60 hover:text-[#302A25]"
                          title="Chỉnh sửa ghi chú"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteNote(note.id)}
                          className="p-1 text-rose-600 hover:text-rose-800"
                          title="Xóa ghi chú"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {isEditing ? (
                      <div className="space-y-2">
                        <textarea
                          value={editingContent}
                          onChange={(e) => setEditingContent(e.target.value)}
                          rows={3}
                          className="w-full text-xs sm:text-sm p-3 rounded-lg border border-[#69705A] focus:outline-hidden"
                        />
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => setEditingNoteId(null)}
                            className="px-3 py-1 rounded text-xs text-[#302A25]/60"
                          >
                            Hủy
                          </button>
                          <button
                            onClick={() => handleSaveEditNote(note.id)}
                            className="px-3 py-1 rounded bg-[#69705A] text-white text-xs font-semibold"
                          >
                            Lưu thay đổi
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs sm:text-sm text-[#302A25] whitespace-pre-line leading-relaxed font-serif">
                        {note.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: QUIZ MISTAKES & REVIEW */}
      {activeTab === 'mistakes' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#302A25]/70">
              Các câu hỏi bạn từng trả lời sai trong phần Quiz đọc hiểu
            </span>
            {quizMistakes.length > 0 && (
              <button
                onClick={() => clearAllQuizMistakes()}
                className="text-xs text-rose-600 hover:underline"
              >
                Xóa toàn bộ lịch sử sai
              </button>
            )}
          </div>

          {quizMistakes.length === 0 ? (
            <div className="p-12 text-center bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] text-sm text-[#302A25]/70 space-y-2">
              <Check className="w-8 h-8 text-emerald-600 mx-auto" />
              <p className="font-semibold text-base">Tuyệt vời! Không có câu hỏi nào cần ôn tập.</p>
              <p className="text-xs">Khi bạn làm bài kiểm tra trong mục Quiz, các câu chưa chính xác sẽ tự động được ghi nhớ ở đây để bạn ôn luyện lại.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {quizMistakes.map(m => (
                <div
                  key={m.questionId}
                  className="p-5 rounded-2xl border border-rose-200 bg-rose-50/20 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-rose-100">
                    <span className="font-bold text-[#A66E53] uppercase text-[10px]">
                      Mã câu: {m.questionId} ({getWorkTitle(m.workId)})
                    </span>
                    <button
                      onClick={() => removeQuizMistake(m.questionId)}
                      className="text-xs text-[#302A25]/60 hover:text-rose-600"
                    >
                      Bỏ qua câu này
                    </button>
                  </div>

                  <div className="space-y-1.5 text-xs sm:text-sm">
                    <p className="text-rose-900 font-medium">
                      ❌ <strong>Bạn đã chọn:</strong> {m.userAnswer}
                    </p>
                    <p className="text-emerald-900 font-medium">
                      ✅ <strong>Đáp án đúng:</strong> {m.correctAnswer}
                    </p>
                  </div>

                  {m.wordId && (
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          const found = findWordById(m.wordId!);
                          if (found) onOpenWordLookup(found.word, m.workId);
                        }}
                        className="text-xs text-[#69705A] hover:underline font-semibold flex items-center space-x-1"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Mở mục từ liên quan ({m.wordId})</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
