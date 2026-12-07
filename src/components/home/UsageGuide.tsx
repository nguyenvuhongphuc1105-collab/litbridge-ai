import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, BookOpen, Check, ChevronDown, Copy, GraduationCap, Lightbulb, MessageCircleQuestion, Sparkles, X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  AI_GUIDE, AI_PROMPTS, GUIDE_AUDIENCES, GUIDE_CARDS, GUIDE_INTRO, PRACTICE_GUIDE, PRACTICE_PROMPTS, READ_STEPS,
  type GuideAudience, type GuideId, type GuideStep,
} from '../../data/usageGuide';
import { useAiChat } from '../../context/AiChatContext';

interface UsageGuideProps {
  onStartReading: () => void;
  onOpenPracticeAssistant: () => void;
}

const CARD_STYLE: Record<GuideId, { icon: LucideIcon; accent: string; ring: string; soft: string }> = {
  read: { icon: BookOpen, accent: 'text-[#69705A]', ring: 'border-[#69705A]', soft: 'bg-[#69705A]/12' },
  ai: { icon: MessageCircleQuestion, accent: 'text-[#A66E53]', ring: 'border-[#A66E53]', soft: 'bg-[#A66E53]/12' },
  practice: { icon: GraduationCap, accent: 'text-[#3D5A80]', ring: 'border-[#3D5A80]', soft: 'bg-[#3D5A80]/12' },
};

const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers / non-secure contexts
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
};

const CopyButton: React.FC<{ text: string; compact?: boolean }> = ({ text, compact }) => {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const label = copied ? 'Đã sao chép' : 'Sao chép';
  return (
    <button
      type="button"
      onClick={async () => setCopied(await copyText(text))}
      aria-label={compact ? `${label}: ${text}` : undefined}
      title={compact ? label : undefined}
      className={
        compact
          ? 'shrink-0 p-1.5 rounded-md text-[#302A25]/50 hover:text-[#69705A] hover:bg-[#E8DDCE]/60 transition-colors cursor-pointer'
          : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8DDCE] bg-[#FFFCF7] text-sm font-semibold text-[#302A25] hover:bg-[#E8DDCE]/50 transition-colors cursor-pointer'
      }
    >
      {copied ? <Check className="w-4 h-4 text-[#69705A]" /> : <Copy className="w-4 h-4" />}
      {!compact && <span>{label}</span>}
      {compact && <span className="sr-only" aria-live="polite">{copied ? 'Đã sao chép' : ''}</span>}
    </button>
  );
};

/** Sample prompts grouped by audience, each copyable (and, for the AI chat, sendable straight to it). */
const PromptTabs: React.FC<{
  idPrefix: string;
  prompts: Record<GuideAudience, string>;
  onAsk?: (prompt: string) => void;
}> = ({ idPrefix, prompts, onAsk }) => {
  const [audience, setAudience] = useState<GuideAudience>('van');
  const prompt = prompts[audience];

  return (
    <div className="rounded-2xl border border-[#E8DDCE] bg-[#F7F3EB]/60 p-4 sm:p-5 space-y-3">
      <p className="font-serif font-bold text-lg text-[#302A25] flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-[#A66E53]" />
        Câu lệnh mẫu theo đối tượng
      </p>
      <div role="tablist" aria-label="Chọn đối tượng" className="flex flex-wrap gap-2">
        {GUIDE_AUDIENCES.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${a.id}`}
            aria-selected={audience === a.id}
            aria-controls={`${idPrefix}-panel`}
            onClick={() => setAudience(a.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
              audience === a.id
                ? 'bg-[#69705A] text-[#FFFCF7]'
                : 'bg-[#FFFCF7] border border-[#E8DDCE] text-[#302A25]/80 hover:bg-[#E8DDCE]/50'
            }`}
          >
            {a.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${idPrefix}-panel`} aria-labelledby={`${idPrefix}-tab-${audience}`} className="space-y-3">
        <blockquote className="font-serif text-base sm:text-lg text-[#302A25] leading-relaxed bg-[#FFFCF7] border-l-4 border-[#A66E53] rounded-r-xl px-4 py-3">
          “{prompt}”
        </blockquote>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={prompt} />
          {onAsk && (
            <button
              type="button"
              onClick={() => onAsk(prompt)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#A66E53] text-[#FFFCF7] text-sm font-semibold hover:bg-[#8f5d45] transition-colors cursor-pointer"
            >
              <MessageCircleQuestion className="w-4 h-4" />
              <span>Hỏi AI với câu này</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="list-disc pl-5 space-y-1.5 text-base text-[#302A25]/90 leading-relaxed marker:text-[#A66E53]">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const StepList: React.FC<{ steps: GuideStep[] }> = ({ steps }) => (
  <ol className="space-y-4">
    {steps.map((step, i) => (
      <li key={step.title} className="flex gap-3 sm:gap-4">
        <span className="w-8 h-8 shrink-0 rounded-full bg-[#69705A] text-[#FFFCF7] text-sm font-bold flex items-center justify-center mt-0.5">
          {i + 1}
        </span>
        <div className="space-y-2 min-w-0">
          <h4 className="font-serif font-bold text-lg sm:text-xl text-[#302A25]">{step.title}</h4>
          {step.text && <p className="text-base text-[#302A25]/90 leading-relaxed">{step.text}</p>}
          {step.bullets && <Bullets items={step.bullets} />}
          {step.after && (
            <p className="text-base text-[#302A25]/80 leading-relaxed italic flex gap-2">
              <Lightbulb className="w-4 h-4 text-[#A66E53] shrink-0 mt-1" />
              <span>{step.after}</span>
            </p>
          )}
        </div>
      </li>
    ))}
  </ol>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h4 className="font-serif font-bold text-xl sm:text-2xl text-[#302A25]">{children}</h4>
);

const ReadPanel: React.FC<{ onStartReading: () => void }> = ({ onStartReading }) => (
  <div className="space-y-6">
    <StepList steps={READ_STEPS.map((s) => ({ ...s, title: s.title.replace(/^Bước \d+\. /, '') }))} />
    <button
      type="button"
      onClick={onStartReading}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#69705A] text-[#FFFCF7] text-base font-semibold hover:bg-[#585e4b] transition-colors cursor-pointer"
    >
      <span>Bắt đầu đọc</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  </div>
);

const AiPanel: React.FC = () => {
  const { openChat } = useAiChat();
  const ask = (prompt: string) => openChat(undefined, prompt);

  return (
    <div className="space-y-7">
      <p className="text-base sm:text-lg text-[#302A25]/90 leading-relaxed">{AI_GUIDE.intro}</p>

      <div className="space-y-3">
        <SectionTitle>{AI_GUIDE.topicsTitle}</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {AI_GUIDE.topics.map((topic) => (
            <div key={topic.title} className="rounded-xl border border-[#E8DDCE] bg-[#FFFCF7] p-4 space-y-2">
              <p className="font-bold text-base text-[#A66E53]">{topic.title}</p>
              <ul className="space-y-1">
                {topic.questions.map((q) => (
                  <li key={q} className="flex items-start gap-1 text-base text-[#302A25]/90 leading-relaxed">
                    <span className="flex-1 min-w-0 pt-1">{q}</span>
                    <CopyButton text={q} compact />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <SectionTitle>{AI_GUIDE.howTitle}</SectionTitle>
        <p className="text-base text-[#302A25]/90 leading-relaxed">{AI_GUIDE.how}</p>
        <PromptTabs idPrefix="guide-ai" prompts={AI_PROMPTS} onAsk={ask} />
      </div>

      <div className="space-y-3">
        <SectionTitle>{AI_GUIDE.notesTitle}</SectionTitle>
        <Bullets items={AI_GUIDE.notes} />
        <p className="font-serif italic text-lg sm:text-xl text-[#69705A] border-l-4 border-[#69705A] pl-4">
          {AI_GUIDE.motto}
        </p>
      </div>
    </div>
  );
};

const PracticePanel: React.FC<{ onOpenPracticeAssistant: () => void }> = ({ onOpenPracticeAssistant }) => (
  <div className="space-y-7">
    <p className="text-base sm:text-lg text-[#302A25]/90 leading-relaxed">{PRACTICE_GUIDE.intro}</p>

    <div className="space-y-4">
      <SectionTitle>{PRACTICE_GUIDE.stepsTitle}</SectionTitle>
      <StepList steps={PRACTICE_GUIDE.steps.map((s) => ({ ...s, title: s.title.replace(/^Bước \d+\. /, '') }))} />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[PRACTICE_GUIDE.students, PRACTICE_GUIDE.teachers].map((group) => (
        <div key={group.title} className="rounded-2xl border border-[#E8DDCE] bg-[#FFFCF7] p-4 sm:p-5 space-y-3">
          <p className="font-serif font-bold text-lg sm:text-xl text-[#3D5A80]">{group.title}</p>
          <p className="text-base text-[#302A25]/90 leading-relaxed">{group.lead}</p>
          <Bullets items={group.items} />
        </div>
      ))}
    </div>

    <PromptTabs idPrefix="guide-practice" prompts={PRACTICE_PROMPTS} />

    <p className="text-base text-[#302A25]/80 leading-relaxed italic flex gap-2">
      <Lightbulb className="w-4 h-4 text-[#A66E53] shrink-0 mt-1" />
      <span>{PRACTICE_GUIDE.teachers.note}</span>
    </p>

    <button
      type="button"
      onClick={onOpenPracticeAssistant}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3D5A80] text-[#FFFCF7] text-base font-semibold hover:bg-[#324b6b] transition-colors cursor-pointer"
    >
      <span>Mở Trợ lý thực hành</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  </div>
);

/** "Bắt đầu hành trình cùng LitBridge": three cards; clicking one opens its guide below. */
export const UsageGuide: React.FC<UsageGuideProps> = ({ onStartReading, onOpenPracticeAssistant }) => {
  const [openId, setOpenId] = useState<GuideId | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const openCard = GUIDE_CARDS.find((c) => c.id === openId);

  useEffect(() => {
    if (!openId || !panelRef.current) return;
    // On small screens the panel opens below all three cards; bring it into view
    const rect = panelRef.current.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.6) {
      panelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [openId]);

  return (
    <section aria-labelledby="usage-guide-title" className="space-y-6">
      <div className="space-y-1.5 border-b border-[#E8DDCE] pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A66E53]">{GUIDE_INTRO.kicker}</span>
        <h2 id="usage-guide-title" className="font-serif text-3xl sm:text-4xl font-bold text-[#302A25]">
          {GUIDE_INTRO.title}
        </h2>
        <p className="text-base sm:text-lg text-[#302A25]/80">{GUIDE_INTRO.subtitle}</p>
        <p className="font-serif italic text-base sm:text-lg text-[#69705A]">{GUIDE_INTRO.tagline}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {GUIDE_CARDS.map((card) => {
          const style = CARD_STYLE[card.id];
          const Icon = style.icon;
          const isOpen = openId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              aria-expanded={isOpen}
              aria-controls="usage-guide-panel"
              onClick={() => setOpenId(isOpen ? null : card.id)}
              className={`group text-left rounded-2xl border-2 bg-[#FFFCF7] p-5 sm:p-6 shadow-xs hover:shadow-md transition-all flex flex-col gap-3 cursor-pointer ${
                isOpen ? `${style.ring} shadow-md` : 'border-[#E8DDCE] hover:border-[#69705A]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-bold uppercase tracking-wider ${style.accent}`}>{card.label}</span>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${style.soft} ${style.accent}`}>
                  <Icon className="w-5 h-5" />
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#302A25]">{card.title}</h3>
              <p className="text-base text-[#302A25]/80 leading-relaxed flex-1">{card.summary}</p>
              <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${style.accent}`}>
                {card.meta}
                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </span>
            </button>
          );
        })}
      </div>

      <div
        ref={panelRef}
        id="usage-guide-panel"
        role="region"
        aria-label={openCard?.heading ?? 'Hướng dẫn sử dụng'}
        hidden={!openCard}
        className="scroll-mt-24"
      >
        {openCard && (
          <div className={`rounded-3xl border-2 ${CARD_STYLE[openCard.id].ring} bg-[#FFFCF7] p-5 sm:p-8 shadow-xs space-y-6`}>
            <div className="flex items-start justify-between gap-3 border-b border-[#E8DDCE] pb-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25]">{openCard.heading}</h3>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-semibold text-[#302A25]/70 hover:bg-[#E8DDCE]/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Thu gọn</span>
              </button>
            </div>
            {openCard.id === 'read' && <ReadPanel onStartReading={onStartReading} />}
            {openCard.id === 'ai' && <AiPanel />}
            {openCard.id === 'practice' && <PracticePanel onOpenPracticeAssistant={onOpenPracticeAssistant} />}
          </div>
        )}
      </div>

      <p className="text-center font-serif italic text-lg sm:text-xl text-[#69705A]">{GUIDE_INTRO.closing}</p>
    </section>
  );
};
