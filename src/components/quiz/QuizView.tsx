import React, { useState, useMemo } from 'react';
import { 
  CheckCircle2, XCircle, HelpCircle, RotateCcw, ArrowRight, 
  Award, BookOpen, BookmarkPlus, Sparkles, Filter, ChevronRight
} from 'lucide-react';
import { QuizQuestion, WorkId, QuizCategory, WordItem } from '../../types';
import { useNotebook } from '../../context/NotebookContext';
import { TapToMatchQuestion } from './TapToMatchQuestion';
import { getWorkTitle } from '../../data';

interface QuizViewProps {
  workId: WorkId;
  questions: QuizQuestion[];
  words: WordItem[];
  onJumpToParagraph: (paragraphId: string) => void;
  onSelectWord: (word: WordItem) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  workId,
  questions,
  words,
  onJumpToParagraph,
  onSelectWord
}) => {
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | 'all'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, { isCorrect: boolean; answer: any }>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [retryOnlyMistakes, setRetryOnlyMistakes] = useState(false);

  const { addQuizMistake, toggleSaveWord } = useNotebook();

  // Filter pool of questions
  const activeQuestions = useMemo(() => {
    let pool = questions;
    if (selectedCategory !== 'all') {
      pool = pool.filter(q => q.category === selectedCategory);
    }
    if (retryOnlyMistakes) {
      const mistakeIds = Object.entries(userAnswers)
        .filter(([_, res]) => !res.isCorrect)
        .map(([id]) => id);
      pool = pool.filter(q => mistakeIds.includes(q.id));
    }
    return pool;
  }, [questions, selectedCategory, retryOnlyMistakes, userAnswers]);

  const currentQuestion: QuizQuestion | undefined = activeQuestions[currentIndex];

  // Submit answer for single choice or fill blank
  const handleSubmitChoice = () => {
    if (selectedOption === null || !currentQuestion) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    setIsAnswerSubmitted(true);

    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: { isCorrect, answer: selectedOption }
    }));

    if (!isCorrect) {
      addQuizMistake({
        questionId: currentQuestion.id,
        workId,
        userAnswer: currentQuestion.options ? currentQuestion.options[selectedOption] : String(selectedOption),
        correctAnswer: currentQuestion.options && typeof currentQuestion.correctAnswer === 'number'
          ? currentQuestion.options[currentQuestion.correctAnswer]
          : String(currentQuestion.correctAnswer),
        missedAt: new Date().toISOString(),
        wordId: currentQuestion.relatedWordId
      });
    }
  };

  // Callback from TapToMatch
  const handleMatchingComplete = (isCorrect: boolean, matches: Record<string, string>) => {
    if (!currentQuestion) return;

    setIsAnswerSubmitted(true);
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: { isCorrect, answer: matches }
    }));

    if (!isCorrect) {
      addQuizMistake({
        questionId: currentQuestion.id,
        workId,
        userAnswer: 'Ghép cặp chưa chính xác',
        correctAnswer: 'Ghép cặp theo ngữ cảnh bài học',
        missedAt: new Date().toISOString(),
        wordId: currentQuestion.relatedWordId
      });
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = (onlyMistakes: boolean = false) => {
    setRetryOnlyMistakes(onlyMistakes);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setIsFinished(false);
    if (!onlyMistakes) {
      setUserAnswers({});
    }
  };

  // Calculate score
  const totalCorrect = Object.values(userAnswers).filter(a => a.isCorrect).length;
  const answeredCount = Object.keys(userAnswers).length;
  const scorePercent = answeredCount > 0 ? Math.round((totalCorrect / activeQuestions.length) * 100) : 0;

  // Save all missed words to notebook
  const handleSaveMissedWords = () => {
    activeQuestions.forEach(q => {
      const result = userAnswers[q.id];
      if (result && !result.isCorrect && q.relatedWordId) {
        toggleSaveWord(q.relatedWordId, workId);
      }
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Quiz Top Category Filter & Progress Header */}
      {!isFinished && (
        <div className="bg-[#FFFCF7] p-4 sm:p-5 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] uppercase font-bold tracking-wider text-[#69705A] block">
                Thử sức đọc hiểu & Phân tích chuyên sâu
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#302A25]">
                Bộ câu hỏi đọc hiểu: {getWorkTitle(workId)}
              </h3>
            </div>

            {/* Category Selector */}
            <div className="flex items-center space-x-1.5 bg-[#F7F3EB] p-1 rounded-lg border border-[#E8DDCE] text-xs">
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  handleRestart(false);
                }}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  selectedCategory === 'all' ? 'bg-[#FFFCF7] font-bold text-[#302A25] shadow-xs' : 'text-[#302A25]/70'
                }`}
              >
                Tất cả
              </button>
              <button
                onClick={() => {
                  setSelectedCategory('context_meaning');
                  handleRestart(false);
                }}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  selectedCategory === 'context_meaning' ? 'bg-[#FFFCF7] font-bold text-[#302A25] shadow-xs' : 'text-[#302A25]/70'
                }`}
              >
                Hiểu từ
              </button>
              <button
                onClick={() => {
                  setSelectedCategory('translation_contrast');
                  handleRestart(false);
                }}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  selectedCategory === 'translation_contrast' ? 'bg-[#FFFCF7] font-bold text-[#302A25] shadow-xs' : 'text-[#302A25]/70'
                }`}
              >
                Đối chiếu dịch
              </button>
              <button
                onClick={() => {
                  setSelectedCategory('literary_analysis');
                  handleRestart(false);
                }}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  selectedCategory === 'literary_analysis' ? 'bg-[#FFFCF7] font-bold text-[#302A25] shadow-xs' : 'text-[#302A25]/70'
                }`}
              >
                Thi pháp
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          {activeQuestions.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs text-[#302A25]/70">
                <span>Câu hỏi <strong>{currentIndex + 1}</strong> / {activeQuestions.length}</span>
                <span>Chính xác: {totalCorrect} câu</span>
              </div>
              <div className="w-full bg-[#E8DDCE]/50 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-[#69705A] h-full transition-all duration-300"
                  style={{ width: `${((currentIndex + (isAnswerSubmitted ? 1 : 0)) / activeQuestions.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* QUIZ COMPLETION SCREEN */}
      {isFinished ? (
        <div className="bg-[#FFFCF7] p-8 sm:p-12 rounded-3xl border border-[#E8DDCE] shadow-md text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#E8DDCE]/60 text-[#69705A] flex items-center justify-center mx-auto shadow-inner">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase font-bold tracking-wider text-[#A66E53]">
              Kết quả lượt làm bài
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#302A25]">
              {totalCorrect === activeQuestions.length
                ? 'Xuất sắc! Bạn đã thấu suốt các lớp nghĩa'
                : totalCorrect >= activeQuestions.length / 2
                ? 'Làm tốt lắm! Bạn đã nắm vững các ý niệm cốt lõi'
                : 'Hãy tiếp tục đối chiếu và đào sâu ngữ liệu'}
            </h3>
            <p className="text-sm text-[#302A25]/70">
              Bạn đã trả lời đúng <strong>{totalCorrect}</strong> trên tổng số <strong>{activeQuestions.length}</strong> câu hỏi ({scorePercent}%).
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={() => handleRestart(false)}
              className="px-5 py-2.5 rounded-xl bg-[#69705A] text-[#FFFCF7] font-semibold text-sm hover:bg-[#585e4b] transition-colors flex items-center space-x-1.5 shadow-xs"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Bắt đầu lượt mới</span>
            </button>

            {totalCorrect < activeQuestions.length && (
              <button
                onClick={() => handleRestart(true)}
                className="px-5 py-2.5 rounded-xl bg-[#A66E53] text-[#FFFCF7] font-semibold text-sm hover:bg-[#925f46] transition-colors flex items-center space-x-1.5 shadow-xs"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm lại các câu sai ({activeQuestions.length - totalCorrect})</span>
              </button>
            )}

            <button
              onClick={handleSaveMissedWords}
              className="px-5 py-2.5 rounded-xl border border-[#E8DDCE] bg-[#FFFCF7] text-[#302A25] font-medium text-sm hover:bg-[#F7F3EB] transition-colors flex items-center space-x-1.5"
            >
              <BookmarkPlus className="w-4 h-4 text-[#A66E53]" />
              <span>Lưu từ vựng câu sai vào Sổ tay</span>
            </button>
          </div>

        </div>
      ) : currentQuestion ? (
        
        /* ACTIVE QUESTION CARD */
        <div className="bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] shadow-xs overflow-hidden">
          
          {/* Question Category & Type Tag */}
          <div className="px-6 py-4 bg-[#F7F3EB]/70 border-b border-[#E8DDCE] flex items-center justify-between text-xs">
            <span className="font-bold text-[#69705A] uppercase tracking-wider">
              {currentQuestion.categoryLabel}
            </span>
            <span className="text-[#302A25]/60 font-medium">
              Dạng: {currentQuestion.questionType === 'tap_to_match' ? 'Ghép cặp chạm' : currentQuestion.questionType === 'fill_blank' ? 'Điền từ khuyết' : 'Trắc nghiệm'}
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Question Prompt */}
            <h4 className="font-serif text-lg sm:text-xl font-bold text-[#302A25] leading-snug">
              {currentQuestion.prompt}
            </h4>

            {/* QUESTION TYPE 1 & 3: Single Choice or Fill Blank Options */}
            {(currentQuestion.questionType === 'single_choice' || currentQuestion.questionType === 'fill_blank') && currentQuestion.options && (
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = isAnswerSubmitted && idx === currentQuestion.correctAnswer;
                  const isWrongSelected = isAnswerSubmitted && isSelected && !isCorrect;

                  return (
                    <div
                      key={idx}
                      onClick={() => !isAnswerSubmitted && setSelectedOption(idx)}
                      className={`p-4 rounded-xl border text-sm font-serif cursor-pointer transition-all duration-150 flex items-start space-x-3 ${
                        isCorrect
                          ? 'border-emerald-500 bg-emerald-50/60 text-emerald-950 font-medium shadow-xs'
                          : isWrongSelected
                          ? 'border-rose-400 bg-rose-50/60 text-rose-950 shadow-xs'
                          : isSelected
                          ? 'border-[#69705A] bg-[#69705A]/15 ring-2 ring-[#69705A]/20'
                          : 'border-[#E8DDCE] bg-[#FFFCF7] hover:border-[#69705A]/40 hover:bg-[#F7F3EB]/50'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        isCorrect
                          ? 'bg-emerald-600 text-white'
                          : isWrongSelected
                          ? 'bg-rose-600 text-white'
                          : isSelected
                          ? 'bg-[#69705A] text-[#FFFCF7]'
                          : 'bg-[#E8DDCE]/60 text-[#302A25]'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1 leading-relaxed text-[#302A25]">
                        {option}
                      </span>
                      {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                      {isWrongSelected && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                    </div>
                  );
                })}
              </div>
            )}

            {/* QUESTION TYPE 2: Tap To Match */}
            {currentQuestion.questionType === 'tap_to_match' && currentQuestion.matchingPairs && (
              <TapToMatchQuestion
                pairs={currentQuestion.matchingPairs}
                onComplete={handleMatchingComplete}
                disabled={isAnswerSubmitted}
              />
            )}

            {/* Submit Choice Button (for Single Choice / Fill Blank) */}
            {!isAnswerSubmitted && (currentQuestion.questionType === 'single_choice' || currentQuestion.questionType === 'fill_blank') && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleSubmitChoice}
                  disabled={selectedOption === null}
                  className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                    selectedOption !== null
                      ? 'bg-[#69705A] text-[#FFFCF7] hover:bg-[#585e4b] shadow-xs'
                      : 'bg-[#E8DDCE] text-[#302A25]/40 cursor-not-allowed'
                  }`}
                >
                  Xác nhận câu trả lời
                </button>
              </div>
            )}

            {/* RATIONALE & EXPLANATION FEEDBACK (Appears immediately after submitting) */}
            {isAnswerSubmitted && (
              <div className="mt-6 pt-6 border-t border-[#E8DDCE] space-y-4 animate-in fade-in duration-300">
                
                <div className={`p-4 rounded-xl border flex items-start space-x-3 ${
                  userAnswers[currentQuestion.id]?.isCorrect
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-900'
                    : 'bg-amber-50/70 border-amber-300 text-amber-950'
                }`}>
                  {userAnswers[currentQuestion.id]?.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 text-xs sm:text-sm">
                    <p className="font-bold">
                      {userAnswers[currentQuestion.id]?.isCorrect ? 'Chính xác!' : 'Chưa chính xác'}
                    </p>
                    <p className="leading-relaxed">
                      <strong>Căn cứ ngữ liệu:</strong> {currentQuestion.rationale}
                    </p>
                  </div>
                </div>

                {/* Cross-linking Action Buttons: View in Reader or Open Word Card */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center space-x-2">
                    {currentQuestion.relatedParagraphId && (
                      <button
                        onClick={() => onJumpToParagraph(currentQuestion.relatedParagraphId!)}
                        className="text-xs text-[#69705A] hover:text-[#302A25] font-semibold flex items-center space-x-1 underline underline-offset-2"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Xem lại trong bài đọc ({currentQuestion.relatedParagraphId})</span>
                      </button>
                    )}

                    {currentQuestion.relatedWordId && (
                      <button
                        onClick={() => {
                          const w = words.find(item => item.id === currentQuestion.relatedWordId);
                          if (w) onSelectWord(w);
                        }}
                        className="text-xs text-[#A66E53] hover:text-[#302A25] font-semibold flex items-center space-x-1 underline underline-offset-2"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Mở mục từ ({currentQuestion.relatedWordId})</span>
                      </button>
                    )}
                  </div>

                  {/* Next Question Button */}
                  <button
                    onClick={handleNext}
                    className="px-6 py-2.5 rounded-xl bg-[#302A25] text-[#FFFCF7] font-semibold text-xs flex items-center space-x-1.5 hover:bg-[#433b35] transition-colors ml-auto shadow-xs"
                  >
                    <span>{currentIndex + 1 === activeQuestions.length ? 'Hoàn thành' : 'Câu kế tiếp'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>

      ) : (
        <div className="p-12 text-center bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] text-sm text-[#302A25]/70">
          Không có câu hỏi nào thuộc phân loại này.
        </div>
      )}

    </div>
  );
};
