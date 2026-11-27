import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { MatchingPair } from '../../types';

interface TapToMatchQuestionProps {
  pairs: MatchingPair[];
  onComplete: (isCorrect: boolean, userMatches: Record<string, string>) => void;
  disabled?: boolean;
}

export const TapToMatchQuestion: React.FC<TapToMatchQuestionProps> = ({
  pairs,
  onComplete,
  disabled = false
}) => {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({}); // leftId -> rightId
  const [submitted, setSubmitted] = useState(false);

  // Shuffle right options so they don't appear directly across from the answer
  const [shuffledRights] = useState(() => {
    return [...pairs].sort(() => Math.random() - 0.5);
  });

  const handleLeftClick = (id: string) => {
    if (submitted || disabled) return;
    if (selectedLeft === id) {
      setSelectedLeft(null);
    } else {
      setSelectedLeft(id);
    }
  };

  const handleRightClick = (id: string) => {
    if (submitted || disabled || !selectedLeft) return;

    // Connect selectedLeft with this right item
    setMatches(prev => ({
      ...prev,
      [selectedLeft]: id
    }));
    setSelectedLeft(null);
  };

  const handleRemoveMatch = (leftId: string) => {
    if (submitted || disabled) return;
    setMatches(prev => {
      const next = { ...prev };
      delete next[leftId];
      return next;
    });
  };

  const checkResults = () => {
    setSubmitted(true);
    let allCorrect = true;
    for (const pair of pairs) {
      if (matches[pair.id] !== pair.id) {
        allCorrect = false;
        break;
      }
    }
    onComplete(allCorrect, matches);
  };

  const handleReset = () => {
    setMatches({});
    setSelectedLeft(null);
    setSubmitted(false);
  };

  const isMatchedRight = (rightId: string) => {
    return Object.values(matches).includes(rightId);
  };

  const allPaired = Object.keys(matches).length === pairs.length;

  return (
    <div className="space-y-4">
      <div className="p-3 bg-[#F7F3EB] rounded-lg text-xs text-[#302A25]/80 flex items-center justify-between">
        <span>
          💡 <strong>Cách làm:</strong> Bấm chọn 1 mục ở cột trái, sau đó bấm vào mục tương ứng ở cột phải để ghép cặp.
        </span>
        {!submitted && Object.keys(matches).length > 0 && (
          <button
            onClick={handleReset}
            className="text-xs text-[#69705A] hover:underline flex items-center space-x-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Ghép lại</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Left Column: English terms */}
        <div className="space-y-2.5">
          <span className="text-[11px] uppercase font-bold text-[#69705A] tracking-wider block">
            Cột A: Từ / Cụm từ tiếng Anh
          </span>
          {pairs.map(pair => {
            const isSelected = selectedLeft === pair.id;
            const matchedRightId = matches[pair.id];
            const isCorrect = submitted && matchedRightId === pair.id;
            const isIncorrect = submitted && matchedRightId && matchedRightId !== pair.id;

            return (
              <div
                key={pair.id}
                onClick={() => handleLeftClick(pair.id)}
                className={`p-3 rounded-xl border text-sm font-serif font-medium cursor-pointer transition-all flex items-center justify-between ${
                  isSelected
                    ? 'border-[#69705A] bg-[#69705A]/15 ring-2 ring-[#69705A]/20'
                    : matchedRightId
                    ? isCorrect
                      ? 'border-emerald-500 bg-emerald-50/50 text-emerald-900'
                      : isIncorrect
                      ? 'border-rose-400 bg-rose-50/50 text-rose-900'
                      : 'border-[#69705A] bg-[#F7F3EB]'
                    : 'border-[#E8DDCE] bg-[#FFFCF7] hover:border-[#69705A]/40'
                }`}
              >
                <span>{pair.left}</span>
                {matchedRightId && !submitted && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveMatch(pair.id);
                    }}
                    className="text-[10px] text-red-500 hover:underline px-1.5 py-0.5 rounded bg-white border border-[#E8DDCE]"
                  >
                    Hủy ghép
                  </button>
                )}
                {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                {isIncorrect && <XCircle className="w-4 h-4 text-rose-600" />}
              </div>
            );
          })}
        </div>

        {/* Right Column: Context Meaning / Translation */}
        <div className="space-y-2.5">
          <span className="text-[11px] uppercase font-bold text-[#A66E53] tracking-wider block">
            Cột B: Nghĩa trong ngữ cảnh / Bản dịch
          </span>
          {shuffledRights.map(pair => {
            const paired = isMatchedRight(pair.id);
            return (
              <div
                key={pair.id}
                onClick={() => handleRightClick(pair.id)}
                className={`p-3 rounded-xl border text-xs sm:text-sm transition-all ${
                  paired
                    ? 'border-dashed border-[#69705A]/60 bg-[#E8DDCE]/30 opacity-70 cursor-default'
                    : selectedLeft
                    ? 'border-[#A66E53] bg-[#FFFCF7] hover:bg-[#A66E53]/10 cursor-pointer shadow-xs animate-pulse'
                    : 'border-[#E8DDCE] bg-[#FFFCF7] opacity-90 cursor-not-allowed'
                }`}
              >
                <p className="font-serif leading-snug">{pair.right}</p>
              </div>
            );
          })}
        </div>

      </div>

      {/* Submit Button for Matching */}
      {!submitted && (
        <div className="flex justify-end pt-2">
          <button
            onClick={checkResults}
            disabled={!allPaired}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
              allPaired
                ? 'bg-[#69705A] text-[#FFFCF7] hover:bg-[#585e4b] shadow-xs'
                : 'bg-[#E8DDCE] text-[#302A25]/40 cursor-not-allowed'
            }`}
          >
            {allPaired ? 'Xác nhận kết quả ghép' : `Hãy ghép đủ ${pairs.length} cặp (${Object.keys(matches).length}/${pairs.length})`}
          </button>
        </div>
      )}
    </div>
  );
};
