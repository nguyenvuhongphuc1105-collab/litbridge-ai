import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Send, Sparkles, Loader2, RotateCcw, Pencil, AlertCircle, Check } from 'lucide-react';
import { TaIntakeForm } from './TaIntakeForm';
import { TaDocumentPreview } from './TaDocumentPreview';
import { requestTeachingAssistant } from '../../services/teachingAssistantService';
import {
  EMPTY_INTAKE,
  TA_LIMITS,
  TA_MATERIAL_TYPES,
  TaDocument,
  TaIntake,
  TaTurn,
  countWords,
} from '../../types/teachingAssistant';

interface TaMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  questions?: string[];
  producedDocument?: boolean;
  isError?: boolean;
}

interface TaSession {
  stage: 'intake' | 'session';
  intake: TaIntake;
  messages: TaMessage[];
  document: TaDocument | null;
}

// Kept in localStorage so a teacher can switch tabs (e.g. to copy a passage) without losing work.
const STORAGE_KEY = 'litbridge_teaching_assistant_v1';
const INITIAL_SESSION: TaSession = { stage: 'intake', intake: EMPTY_INTAKE, messages: [], document: null };

const loadSession = (): TaSession => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && (saved.stage === 'intake' || saved.stage === 'session') && saved.intake) {
      return {
        stage: saved.stage,
        intake: { ...EMPTY_INTAKE, ...saved.intake },
        messages: Array.isArray(saved.messages) ? saved.messages : [],
        document: saved.document ?? null,
      };
    }
  } catch {
    /* ignore corrupt storage */
  }
  return INITIAL_SESSION;
};

const newId = () => `ta-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

/** What the server sees of the visible thread: error bubbles are dropped, questions folded into the text. */
const toTurns = (messages: TaMessage[]): TaTurn[] =>
  messages
    .filter((m) => !m.isError)
    .map((m) => ({
      role: m.role,
      text: m.questions?.length ? `${m.text}\n${m.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}` : m.text,
    }));

const STEPS = ['Ngữ liệu & yêu cầu', 'Trợ lí hỏi thêm', 'Xem & tải file Word'];

export const TeachingAssistantView: React.FC = () => {
  const [session, setSession] = useState<TaSession>(loadSession);
  const [reply, setReply] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      /* storage full or disabled: the session still works in memory */
    }
  }, [session]);

  useEffect(() => {
    if (session.stage === 'session') threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [session.messages.length, isLoading, session.stage]);

  const { stage, intake, messages, document } = session;
  const visible = messages.filter((m) => !m.isError);
  const lastModel = [...visible].reverse().find((m) => m.role === 'model');
  const awaitingAnswers = Boolean(lastModel?.questions?.length) && !document;
  const lastIsError = messages[messages.length - 1]?.isError === true;
  const currentStep = stage === 'intake' ? 0 : document ? 2 : 1;

  const ask = async (history: TaMessage[], options: { forceGenerate?: boolean; previousDocument?: TaDocument | null } = {}) => {
    setIsLoading(true);
    try {
      const result = await requestTeachingAssistant({
        intake,
        messages: toTurns(history),
        previousDocument: options.previousDocument !== undefined ? options.previousDocument : session.document,
        forceGenerate: options.forceGenerate,
      });
      setSession((s) => {
        if (result.status === 'need_info') {
          return { ...s, messages: [...history, { id: newId(), role: 'model', text: result.message, questions: result.questions }] };
        }
        const text = result.message || 'Học liệu đã sẵn sàng. Bạn xem bên dưới, có thể yêu cầu chỉnh sửa hoặc tải file Word.';
        return { ...s, document: result.document, messages: [...history, { id: newId(), role: 'model', text, producedDocument: true }] };
      });
    } catch (err: any) {
      setSession((s) => ({
        ...s,
        messages: [...history, { id: newId(), role: 'model', text: err?.message || 'Trợ lí tạm thời chưa phản hồi.', isError: true }],
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const start = () => {
    setSession((s) => ({ ...s, stage: 'session', messages: [], document: null }));
    setReply('');
    void ask([], { previousDocument: null });
  };

  const sendReply = () => {
    const text = reply.trim();
    if (!text || isLoading) return;
    const history: TaMessage[] = [...messages.filter((m) => !m.isError), { id: newId(), role: 'user', text }];
    setSession((s) => ({ ...s, messages: history }));
    setReply('');
    void ask(history);
  };

  const generateNow = () => {
    if (isLoading) return;
    void ask(messages.filter((m) => !m.isError), { forceGenerate: true });
  };

  const retry = () => {
    if (isLoading) return;
    void ask(messages.filter((m) => !m.isError));
  };

  const backToIntake = () => setSession((s) => ({ ...s, stage: 'intake', messages: [], document: null }));
  const resetAll = () => {
    setSession(INITIAL_SESSION);
    setReply('');
  };

  const typeLabels = intake.materialTypes.map((id) => TA_MATERIAL_TYPES.find((t) => t.id === id)?.label).filter(Boolean);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-4">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#A66E53]">
          <GraduationCap className="w-4 h-4" />
          <span>Trợ lí soạn học liệu cho giáo viên</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25]">Teaching Assistant</h2>
        <p className="text-xs sm:text-sm text-[#302A25]/80 max-w-3xl leading-relaxed">
          Chọn hoặc dán một đoạn trích, nêu mục tiêu tiết học; trợ lí sẽ hỏi thêm khi cần rồi gợi ý câu hỏi thảo luận, phiếu học tập hoặc tiêu chí
          đánh giá. Kết quả tải về dưới dạng file Word để bạn rà soát và chỉnh sửa trước khi dùng trên lớp.
        </p>
        <ol className="flex flex-wrap gap-2 pt-1">
          {STEPS.map((label, i) => (
            <li
              key={label}
              aria-current={i === currentStep ? 'step' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border ${
                i === currentStep
                  ? 'bg-[#69705A] border-[#69705A] text-[#FFFCF7]'
                  : i < currentStep
                    ? 'bg-[#E8DDCE] border-[#E8DDCE] text-[#302A25]'
                    : 'bg-[#FFFCF7] border-[#E8DDCE] text-[#302A25]/60'
              }`}
            >
              {i < currentStep ? <Check className="w-3 h-3" /> : <span>{i + 1}.</span>}
              {label}
            </li>
          ))}
        </ol>
      </div>

      {stage === 'intake' ? (
        <TaIntakeForm value={intake} onChange={(next) => setSession((s) => ({ ...s, intake: next }))} onSubmit={start} />
      ) : (
        <>
          {/* Intake summary */}
          <div className="bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-4">
            <div className="flex-1 min-w-0 space-y-2">
              <p className="text-sm font-semibold text-[#302A25] truncate">{intake.source || 'Đoạn trích của giáo viên'}</p>
              <p className="text-xs text-[#302A25]/75 line-clamp-2">{intake.objective || 'Chưa nêu mục tiêu tiết học'}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#F7F3EB] border border-[#E8DDCE] px-2.5 py-0.5 text-[11px] text-[#302A25]/80">
                  {countWords(intake.passage).toLocaleString('vi-VN')} từ
                </span>
                {typeLabels.map((l) => (
                  <span key={l} className="rounded-full bg-[#E8DDCE] px-2.5 py-0.5 text-[11px] font-semibold text-[#302A25]">
                    {l}
                  </span>
                ))}
                {intake.audience && (
                  <span className="rounded-full bg-[#F7F3EB] border border-[#E8DDCE] px-2.5 py-0.5 text-[11px] text-[#302A25]/80">{intake.audience}</span>
                )}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={backToIntake}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DDCE] px-3 py-1.5 text-xs font-semibold text-[#302A25]/80 hover:bg-[#F7F3EB] disabled:opacity-50"
              >
                <Pencil className="w-3.5 h-3.5" />
                Sửa thông tin
              </button>
              <button
                onClick={resetAll}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DDCE] px-3 py-1.5 text-xs font-semibold text-[#302A25]/80 hover:bg-[#F7F3EB] disabled:opacity-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Soạn mới
              </button>
            </div>
          </div>

          {/* Conversation */}
          <section aria-label="Trao đổi với trợ lí" className="space-y-3" aria-live="polite">
            {messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#69705A] text-[#FFFCF7] px-4 py-2.5 text-sm whitespace-pre-line">{m.text}</div>
                </div>
              ) : (
                <div key={m.id} className="flex gap-2.5">
                  <div
                    className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center ${
                      m.isError ? 'bg-red-100 text-red-700' : 'bg-[#E8DDCE] text-[#69705A]'
                    }`}
                  >
                    {m.isError ? <AlertCircle className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />}
                  </div>
                  <div
                    className={`max-w-[85%] rounded-2xl rounded-tl-sm border px-4 py-3 text-sm space-y-2 ${
                      m.isError ? 'border-red-200 bg-red-50 text-red-800' : 'border-[#E8DDCE] bg-[#FFFCF7] text-[#302A25]'
                    }`}
                  >
                    {m.text && <p className="whitespace-pre-line">{m.text}</p>}
                    {m.questions && (
                      <ol className="list-decimal pl-5 space-y-1.5 marker:font-semibold marker:text-[#A66E53]">
                        {m.questions.map((q, i) => (
                          <li key={i}>{q}</li>
                        ))}
                      </ol>
                    )}
                    {m.isError && m === messages[messages.length - 1] && (
                      <button
                        onClick={retry}
                        disabled={isLoading}
                        className="inline-flex items-center gap-1 rounded-md border border-red-300 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Thử lại
                      </button>
                    )}
                  </div>
                </div>
              ),
            )}

            {isLoading && (
              <div className="flex gap-2.5">
                <div className="w-8 h-8 shrink-0 rounded-full bg-[#E8DDCE] text-[#69705A] flex items-center justify-center">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
                <div className="rounded-2xl rounded-tl-sm border border-[#E8DDCE] bg-[#FFFCF7] px-4 py-3 text-sm text-[#302A25]/80">
                  <p>{document ? 'Trợ lí đang chỉnh sửa học liệu…' : 'Trợ lí đang đọc đoạn trích và yêu cầu của bạn…'}</p>
                  <p className="text-[11px] text-[#302A25]/55 mt-1">Bản AI miễn phí có thể mất 20–60 giây.</p>
                </div>
              </div>
            )}
            <div ref={threadEndRef} />
          </section>

          {document && <TaDocumentPreview document={document} intake={intake} />}

          {/* Reply / revision box */}
          {(messages.length > 0 || isLoading) && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendReply();
              }}
              className="bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] shadow-xs p-3 sm:p-4 space-y-3"
            >
              <label htmlFor="ta-reply" className="block text-xs font-semibold text-[#69705A]">
                {document ? 'Yêu cầu chỉnh sửa học liệu' : awaitingAnswers ? 'Trả lời câu hỏi của trợ lí' : 'Nhắn cho trợ lí'}
              </label>
              <textarea
                id="ta-reply"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    sendReply();
                  }
                }}
                rows={2}
                maxLength={TA_LIMITS.messageMaxChars}
                disabled={isLoading}
                placeholder={
                  document
                    ? 'Ví dụ: giảm độ khó yêu cầu 2, thêm câu mở đầu gợi ý cho nhóm cần hỗ trợ…'
                    : 'Ví dụ: 1. Lớp 11 chuyên Văn  2. 20 phút  3. Làm theo nhóm 4 người'
                }
                className="w-full rounded-lg border border-[#E8DDCE] bg-white/70 px-3 py-2 text-sm text-[#302A25] placeholder:text-[#302A25]/40 focus:outline-none focus:ring-2 focus:ring-[#69705A]/40 resize-y disabled:opacity-60"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] text-[#302A25]/55">Enter để gửi · Shift + Enter để xuống dòng</p>
                <div className="flex flex-wrap gap-2">
                  {awaitingAnswers && !lastIsError && (
                    <button
                      type="button"
                      onClick={generateNow}
                      disabled={isLoading}
                      title="Trợ lí tự giả định phần thông tin còn thiếu"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DDCE] px-3 py-2 text-xs font-semibold text-[#69705A] hover:bg-[#F7F3EB] disabled:opacity-50"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Soạn luôn với thông tin hiện có
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={isLoading || !reply.trim()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#69705A] px-4 py-2 text-xs font-semibold text-[#FFFCF7] hover:bg-[#585e4b] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Gửi
                  </button>
                </div>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  );
};
