import React, { useState } from 'react';
import { Download, FileText, ShieldAlert, Lightbulb, Loader2, Users } from 'lucide-react';
import type { TaDocument, TaIntake, TaTable } from '../../types/teachingAssistant';
import { splitBold } from '../../utils/inlineText';

const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {splitBold(text).map((run, i) => (run.bold ? <strong key={i}>{run.text}</strong> : <React.Fragment key={i}>{run.text}</React.Fragment>))}
  </>
);

const PreviewTable: React.FC<{ table: TaTable }> = ({ table }) => (
  <div className="overflow-x-auto scrollbar-custom rounded-lg border border-[#E8DDCE]">
    <table className="w-full text-sm border-collapse">
      <thead className="bg-[#F7F3EB]">
        <tr>
          {table.headers.map((h, i) => (
            <th key={i} scope="col" className="text-left font-semibold text-[#302A25] px-3 py-2 border-b border-[#E8DDCE] align-top">
              <Rich text={h} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row, r) => (
          <tr key={r} className="even:bg-[#FFFCF7] odd:bg-white/60">
            {table.headers.map((_, c) => (
              <td key={c} className={`px-3 py-2 border-b border-[#E8DDCE] align-top whitespace-pre-line ${c === 0 ? 'font-semibold' : ''}`}>
                <Rich text={row[c] ?? ''} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

interface TaDocumentPreviewProps {
  document: TaDocument;
  intake: TaIntake;
}

export const TaDocumentPreview: React.FC<TaDocumentPreviewProps> = ({ document: doc, intake }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const handleDownload = async () => {
    setIsExporting(true);
    setExportError(null);
    try {
      // Loaded on demand so the Word library stays out of the main bundle.
      const { downloadTeachingDocx } = await import('../../utils/teachingDocx');
      await downloadTeachingDocx(doc, intake);
    } catch (err) {
      console.error('DOCX export failed:', err);
      setExportError('Chưa tạo được file Word. Bạn thử lại nhé.');
    } finally {
      setIsExporting(false);
    }
  };

  const meta = [
    { label: 'Mục tiêu', value: doc.objective },
    { label: 'Đối tượng', value: doc.audience },
    { label: 'Thời lượng', value: doc.duration },
  ].filter((m) => m.value);

  return (
    <article className="bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] shadow-xs overflow-hidden">
      <header className="paper-texture px-5 sm:px-7 pt-6 pb-5 border-b border-[#E8DDCE] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A66E53]">
            <FileText className="w-4 h-4" />
            Bước 3 · Học liệu đã soạn
          </span>
          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="inline-flex items-center gap-2 rounded-lg bg-[#69705A] px-4 py-2 text-sm font-semibold text-[#FFFCF7] shadow-xs hover:bg-[#585e4b] disabled:opacity-60 transition-colors"
          >
            {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Tải file Word (.docx)
          </button>
        </div>
        {exportError && <p className="text-xs text-red-700">{exportError}</p>}
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25] leading-tight">{doc.title}</h3>
        {doc.materialType && (
          <span className="inline-block rounded-full bg-[#E8DDCE] px-3 py-0.5 text-[11px] font-semibold text-[#302A25]">{doc.materialType}</span>
        )}
        {meta.length > 0 && (
          <dl className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            {meta.map((m) => (
              <React.Fragment key={m.label}>
                <dt className="font-semibold text-[#69705A]">{m.label}</dt>
                <dd className="text-[#302A25]/90">{m.value}</dd>
              </React.Fragment>
            ))}
          </dl>
        )}
      </header>

      <div className="px-5 sm:px-7 py-6 space-y-7 text-[#302A25]">
        {doc.overview && <p className="text-sm leading-relaxed text-[#302A25]/90 whitespace-pre-line"><Rich text={doc.overview} /></p>}

        <details className="group rounded-xl border border-[#E8DDCE] bg-[#F7F3EB]/60">
          <summary className="cursor-pointer select-none px-4 py-2.5 text-sm font-semibold text-[#69705A]">
            Đoạn trích{intake.source ? ` · ${intake.source}` : ''}
          </summary>
          <p className="px-4 pb-4 font-serif text-[15px] leading-relaxed whitespace-pre-line">{intake.passage}</p>
        </details>

        {doc.sections.map((section, i) => (
          <section key={i} className="space-y-3">
            <h4 className="font-serif text-lg font-bold text-[#302A25] border-l-4 border-[#A66E53] pl-3"><Rich text={section.heading} /></h4>
            {section.intro && <p className="text-sm leading-relaxed whitespace-pre-line"><Rich text={section.intro} /></p>}
            {section.items && (
              <ol className="list-decimal pl-6 space-y-2 text-sm leading-relaxed marker:font-semibold marker:text-[#69705A]">
                {section.items.map((item, j) => (
                  <li key={j} className="whitespace-pre-line pl-1"><Rich text={item} /></li>
                ))}
              </ol>
            )}
            {section.table && <PreviewTable table={section.table} />}
          </section>
        ))}

        {doc.differentiation && doc.differentiation.length > 0 && (
          <section className="space-y-3">
            <h4 className="font-serif text-lg font-bold text-[#302A25] border-l-4 border-[#3D5A80] pl-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#3D5A80]" />
              Phân hóa theo nhóm
            </h4>
            <PreviewTable table={{ headers: ['Nhóm', 'Mức hỗ trợ'], rows: doc.differentiation.map((d) => [d.group, d.support]) }} />
          </section>
        )}

        {doc.teacherNotes && doc.teacherNotes.length > 0 && (
          <aside className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 space-y-2">
            <p className="flex items-center gap-1.5 text-sm font-bold text-amber-900">
              <ShieldAlert className="w-4 h-4" />
              Giáo viên cần rà soát trước khi dùng
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-amber-950">
              {doc.teacherNotes.map((n, i) => (
                <li key={i}><Rich text={n} /></li>
              ))}
            </ul>
          </aside>
        )}

        {doc.assumptions && doc.assumptions.length > 0 && (
          <aside className="rounded-xl border border-[#E8DDCE] bg-[#F7F3EB] px-4 py-3 space-y-2">
            <p className="flex items-center gap-1.5 text-sm font-bold text-[#69705A]">
              <Lightbulb className="w-4 h-4" />
              Giả định của trợ lí (thông tin bạn chưa cung cấp)
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#302A25]/85">
              {doc.assumptions.map((a, i) => (
                <li key={i}><Rich text={a} /></li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </article>
  );
};
