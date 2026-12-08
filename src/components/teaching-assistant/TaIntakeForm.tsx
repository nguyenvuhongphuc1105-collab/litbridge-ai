import React, { useMemo, useState } from 'react';
import { BookOpen, Plus, Sparkles, Wand2, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { WorkId, TextParagraph } from '../../types';
import { getWorkParagraphs, getWorkTitle, WORKS } from '../../data';
import { TA_LIMITS, TA_MATERIAL_TYPES, TaIntake, TaMaterialTypeId, countWords } from '../../types/teachingAssistant';

interface TaIntakeFormProps {
  value: TaIntake;
  onChange: (next: TaIntake) => void;
  onSubmit: () => void;
}

const WORK_OPTIONS: WorkId[] = WORKS.filter((work) => work.paragraphs.length > 0).map((work) => work.id);
const fmt = (n: number) => n.toLocaleString('vi-VN');

const composeParagraph = (p: TextParagraph): string => {
  const parts = [`[Nguyên tác${p.speaker ? ` – ${p.speaker}` : ''}]\n${p.enText.trim()}`];
  if (p.hasTranslation && p.viText.trim()) parts.push(`[Bản dịch]\n${p.viText.trim()}`);
  return parts.join('\n\n');
};

const paragraphLabel = (p: TextParagraph): string => {
  const preview = p.enText.replace(/\s+/g, ' ').trim().slice(0, 48);
  return `${p.id} · ${preview}… (${countWords(p.enText) + (p.hasTranslation ? countWords(p.viText) : 0)} từ)`;
};

/** The teacher's worked example: Hamlet's inner conflict, one worksheet, support adjusted per group. */
const buildExample = (): TaIntake => {
  const soliloquy = getWorkParagraphs('hamlet').find((p) => p.id === 'H-P05');
  return {
    passage: soliloquy ? composeParagraph(soliloquy) : '',
    source: `${getWorkTitle('hamlet')} – Hồi III, Cảnh 1 (đoạn H-P05)`,
    objective: 'Giúp học sinh phân tích mâu thuẫn nội tâm của Hamlet qua lời độc thoại "To be, or not to be".',
    materialTypes: ['worksheet'],
    audience: '',
    duration: '',
    differentiation: 'Điều chỉnh mức hỗ trợ cho từng nhóm học sinh.',
    notes: 'Phiếu gồm ba yêu cầu nối tiếp: xác định hai vế đối lập trong câu mở đầu, theo dõi mâu thuẫn phát triển qua lời độc thoại, chọn một câu thoại để bảo vệ nhận xét.',
  };
};

const inputClass =
  'w-full rounded-lg border border-[#E8DDCE] bg-[#FFFCF7] px-3 py-2 text-sm text-[#302A25] placeholder:text-[#302A25]/40 focus:outline-none focus:ring-2 focus:ring-[#69705A]/40 focus:border-[#69705A]';

const Field: React.FC<{ label: string; hint?: string; htmlFor: string; children: React.ReactNode }> = ({ label, hint, htmlFor, children }) => (
  <div className="space-y-1.5">
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-[#302A25]">
      {label}
    </label>
    {children}
    {hint && <p className="text-[11px] text-[#302A25]/60">{hint}</p>}
  </div>
);

export const TaIntakeForm: React.FC<TaIntakeFormProps> = ({ value, onChange, onSubmit }) => {
  const [pickerWork, setPickerWork] = useState<WorkId>('hamlet');
  const paragraphs = useMemo(() => getWorkParagraphs(pickerWork), [pickerWork]);
  const [pickerParagraphId, setPickerParagraphId] = useState<string>(paragraphs[0]?.id ?? '');

  const words = countWords(value.passage);
  const tooLong = words > TA_LIMITS.passageMaxWords || value.passage.length > TA_LIMITS.passageMaxChars;
  const isLong = !tooLong && words > TA_LIMITS.passageRecommendedWords;
  const canSubmit = words > 0 && !tooLong;

  const set = <K extends keyof TaIntake>(key: K, v: TaIntake[K]) => onChange({ ...value, [key]: v });

  const toggleType = (id: TaMaterialTypeId) =>
    set('materialTypes', value.materialTypes.includes(id) ? value.materialTypes.filter((t) => t !== id) : [...value.materialTypes, id]);

  const insertFromCorpus = () => {
    const p = paragraphs.find((x) => x.id === pickerParagraphId);
    if (!p) return;
    const title = getWorkTitle(pickerWork);
    const prefix = `${title} – đoạn `;
    let source = value.source;
    if (!source.trim()) source = `${prefix}${p.id}`;
    else if (source.startsWith(prefix) && !source.includes(p.id)) source = `${source}, ${p.id}`;
    onChange({
      ...value,
      passage: value.passage.trim() ? `${value.passage.trim()}\n\n${composeParagraph(p)}` : composeParagraph(p),
      source,
    });
  };

  const meterPct = Math.min(words / TA_LIMITS.passageMaxWords, 1) * 100;
  const recommendedPct = (TA_LIMITS.passageRecommendedWords / TA_LIMITS.passageMaxWords) * 100;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) onSubmit();
      }}
      className="bg-[#FFFCF7] p-5 sm:p-7 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-bold text-[#302A25]">Bước 1 · Ngữ liệu &amp; yêu cầu</h3>
          <p className="text-xs text-[#302A25]/70 mt-1 max-w-2xl leading-relaxed">
            Chỉ đoạn trích là bắt buộc. Điền càng đủ, trợ lí càng ít phải hỏi lại; thông tin nào còn thiếu, trợ lí sẽ hỏi thêm trước khi soạn.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange(buildExample())}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DDCE] px-3 py-2 text-xs font-semibold text-[#69705A] hover:bg-[#F7F3EB] transition-colors"
        >
          <Wand2 className="w-3.5 h-3.5" />
          Dùng ví dụ mẫu (Hamlet)
        </button>
      </div>

      {/* Passage */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <label htmlFor="ta-passage" className="block text-sm font-semibold text-[#302A25]">
            Đoạn trích <span className="text-[#A66E53]">*</span>
          </label>
          <span className="text-[11px] text-[#302A25]/60">Dán đoạn văn của bạn, hoặc chèn từ phòng đọc bên dưới.</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 rounded-xl bg-[#F7F3EB] border border-[#E8DDCE] p-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#69705A] sm:pl-1 shrink-0">
            <BookOpen className="w-4 h-4" />
            Chèn từ phòng đọc
          </div>
          <select
            aria-label="Chọn tác phẩm"
            value={pickerWork}
            onChange={(e) => {
              const w = e.target.value as WorkId;
              setPickerWork(w);
              setPickerParagraphId(getWorkParagraphs(w)[0]?.id ?? '');
            }}
            className={`${inputClass} sm:w-48 py-1.5`}
          >
            {WORK_OPTIONS.map((w) => (
              <option key={w} value={w}>
                {getWorkTitle(w)}
              </option>
            ))}
          </select>
          <select
            aria-label="Chọn đoạn"
            value={pickerParagraphId}
            onChange={(e) => setPickerParagraphId(e.target.value)}
            className={`${inputClass} flex-1 min-w-0 py-1.5`}
          >
            {paragraphs.map((p) => (
              <option key={p.id} value={p.id}>
                {paragraphLabel(p)}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={insertFromCorpus}
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#69705A] px-3 py-1.5 text-xs font-semibold text-[#FFFCF7] hover:bg-[#585e4b] transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Chèn
          </button>
        </div>

        <textarea
          id="ta-passage"
          value={value.passage}
          onChange={(e) => set('passage', e.target.value)}
          rows={9}
          placeholder="Dán đoạn trích (nguyên tác và/hoặc bản dịch) mà bạn muốn dùng cho tiết học…"
          aria-describedby="ta-passage-length"
          className={`${inputClass} font-serif text-[15px] leading-relaxed resize-y`}
        />

        {/* Length guidance for the free AI tier */}
        <div id="ta-passage-length" className="space-y-1.5">
          <div className="relative h-1.5 rounded-full bg-[#E8DDCE] overflow-hidden">
            <div
              className={`absolute inset-y-0 left-0 rounded-full transition-all ${tooLong ? 'bg-red-600' : isLong ? 'bg-amber-500' : 'bg-[#69705A]'}`}
              style={{ width: `${meterPct}%` }}
            />
            <div className="absolute inset-y-0 w-px bg-[#302A25]/40" style={{ left: `${recommendedPct}%` }} />
          </div>
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 text-[11px]">
            <span
              className={`inline-flex items-start gap-1 ${tooLong ? 'text-red-700 font-semibold' : isLong ? 'text-amber-700' : 'text-[#302A25]/70'}`}
            >
              {tooLong ? (
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-px" />
              ) : isLong ? (
                <Info className="w-3.5 h-3.5 shrink-0 mt-px" />
              ) : words > 0 ? (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-px text-[#69705A]" />
              ) : (
                <Info className="w-3.5 h-3.5 shrink-0 mt-px" />
              )}
              {tooLong
                ? `Đoạn trích quá dài. Vui lòng rút gọn xuống dưới ${fmt(TA_LIMITS.passageMaxWords)} từ.`
                : isLong
                  ? `Hơi dài: trợ lí dùng bản AI miễn phí nên có thể phản hồi chậm hoặc kém tập trung. Nên rút gọn còn khoảng ${fmt(TA_LIMITS.passageRecommendedWords)} từ.`
                  : `Khuyến nghị tối đa ${fmt(TA_LIMITS.passageRecommendedWords)} từ (khoảng nửa trang A4). Giới hạn: ${fmt(TA_LIMITS.passageMaxWords)} từ.`}
            </span>
            <span className={`font-mono shrink-0 ${tooLong ? 'text-red-700' : 'text-[#302A25]/60'}`}>
              {fmt(words)} / {fmt(TA_LIMITS.passageRecommendedWords)} từ
            </span>
          </div>
        </div>

        <Field label="Nguồn / tác phẩm" htmlFor="ta-source" hint="Tự điền khi chèn từ phòng đọc.">
          <input
            id="ta-source"
            value={value.source}
            onChange={(e) => set('source', e.target.value)}
            maxLength={TA_LIMITS.fieldMaxChars}
            placeholder="Ví dụ: Hamlet – Hồi III, Cảnh 1"
            className={inputClass}
          />
        </Field>
      </section>

      {/* Lesson requirements */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4 pt-5 border-t border-[#E8DDCE]">
        <div className="md:col-span-2">
          <Field label="Mục tiêu tiết học" htmlFor="ta-objective">
            <textarea
              id="ta-objective"
              value={value.objective}
              onChange={(e) => set('objective', e.target.value)}
              rows={2}
              maxLength={TA_LIMITS.fieldMaxChars}
              placeholder="Ví dụ: Giúp học sinh phân tích mâu thuẫn nội tâm của Hamlet qua lời độc thoại."
              className={`${inputClass} resize-y`}
            />
          </Field>
        </div>

        <div className="md:col-span-2 space-y-1.5">
          <p className="block text-sm font-semibold text-[#302A25]">Loại học liệu cần soạn</p>
          <div className="flex flex-wrap gap-2">
            {TA_MATERIAL_TYPES.map((t) => {
              const active = value.materialTypes.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleType(t.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-[#69705A] border-[#69705A] text-[#FFFCF7]'
                      : 'bg-[#FFFCF7] border-[#E8DDCE] text-[#302A25]/80 hover:bg-[#F7F3EB]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-[#302A25]/60">Có thể chọn nhiều loại.</p>
        </div>

        <Field label="Đối tượng học sinh" htmlFor="ta-audience">
          <input
            id="ta-audience"
            value={value.audience}
            onChange={(e) => set('audience', e.target.value)}
            maxLength={TA_LIMITS.fieldMaxChars}
            placeholder="Ví dụ: Lớp 11 chuyên Văn"
            className={inputClass}
          />
        </Field>

        <Field label="Thời lượng" htmlFor="ta-duration">
          <input
            id="ta-duration"
            value={value.duration}
            onChange={(e) => set('duration', e.target.value)}
            maxLength={TA_LIMITS.fieldMaxChars}
            placeholder="Ví dụ: 20 phút làm việc nhóm"
            className={inputClass}
          />
        </Field>

        <Field label="Phân hóa / nhóm học sinh" htmlFor="ta-differentiation">
          <input
            id="ta-differentiation"
            value={value.differentiation}
            onChange={(e) => set('differentiation', e.target.value)}
            maxLength={TA_LIMITS.fieldMaxChars}
            placeholder="Ví dụ: 3 nhóm – cần hỗ trợ, cơ bản, nâng cao"
            className={inputClass}
          />
        </Field>

        <Field label="Ghi chú thêm" htmlFor="ta-notes">
          <input
            id="ta-notes"
            value={value.notes}
            onChange={(e) => set('notes', e.target.value)}
            maxLength={TA_LIMITS.fieldMaxChars}
            placeholder="Ví dụ: 5 câu hỏi, có gợi ý đáp án"
            className={inputClass}
          />
        </Field>
      </section>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-5 border-t border-[#E8DDCE]">
        <p className="text-[11px] text-[#302A25]/60 max-w-xl leading-relaxed">
          Học liệu do AI gợi ý. Giáo viên rà soát dẫn chứng và điều chỉnh độ khó trước khi dùng trên lớp.
        </p>
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#69705A] px-5 py-2.5 text-sm font-semibold text-[#FFFCF7] shadow-xs hover:bg-[#585e4b] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          Bắt đầu soạn
        </button>
      </div>
    </form>
  );
};
