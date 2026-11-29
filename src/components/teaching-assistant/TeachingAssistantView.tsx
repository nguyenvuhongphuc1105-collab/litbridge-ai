import React from 'react';
import { GraduationCap } from 'lucide-react';

// Placeholder page for the upcoming Teaching Assistant feature (replaces the old "Hỏi AI" tab).
export const TeachingAssistantView: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#A66E53]">
          <GraduationCap className="w-4 h-4" />
          <span>Tính năng mới</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25]">
          Teaching Assistant
        </h2>
        <p className="text-xs sm:text-sm text-[#302A25]/80 max-w-3xl leading-relaxed">
          Tính năng đang được phát triển và sẽ sớm ra mắt.
        </p>
      </div>
    </div>
  );
};
