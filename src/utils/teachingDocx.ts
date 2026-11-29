import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  HeadingLevel,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import type { IParagraphOptions } from 'docx';
import type { TaDocument, TaIntake, TaTable } from '../types/teachingAssistant';
import { splitBold } from './inlineText';

// Vietnamese school documents conventionally use Times New Roman 13pt on A4.
const FONT = 'Times New Roman';
const INK = '302A25';
const OLIVE = '69705A';
const MUTED = '7A7266';
const BORDER = 'D8CEBE';

interface RunStyle {
  bold?: boolean;
  italics?: boolean;
  color?: string;
  size?: number;
}

/** Text → runs, keeping line breaks and "**bold**" spans. */
const runs = (text: string, style: RunStyle = {}): TextRun[] =>
  text.split('\n').flatMap((line, lineIndex) =>
    (splitBold(line).length ? splitBold(line) : [{ text: '', bold: false }]).map(
      (part, partIndex) =>
        new TextRun({
          text: part.text,
          bold: style.bold || part.bold,
          italics: style.italics,
          color: style.color,
          size: style.size,
          break: lineIndex > 0 && partIndex === 0 ? 1 : undefined,
        }),
    ),
  );

const para = (text: string, style: RunStyle = {}, options: Omit<IParagraphOptions, 'children'> = {}) =>
  new Paragraph({ ...options, children: runs(text, style) });

const heading = (text: string) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: runs(text) });

const labelled = (label: string, value: string) =>
  new Paragraph({
    spacing: { after: 60 },
    children: [new TextRun({ text: `${label}: `, bold: true, color: OLIVE }), ...runs(value)],
  });

const cellBorders = {
  top: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  left: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  right: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
};

const table = ({ headers, rows }: TaTable): Table =>
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: headers.map(
          (h) =>
            new TableCell({
              borders: cellBorders,
              shading: { type: ShadingType.CLEAR, fill: 'F2ECE2', color: 'auto' },
              margins: { top: 80, bottom: 80, left: 110, right: 110 },
              children: [para(h, { bold: true })],
            }),
        ),
      }),
      ...rows.map(
        (row) =>
          new TableRow({
            children: headers.map(
              (_, c) =>
                new TableCell({
                  borders: cellBorders,
                  margins: { top: 80, bottom: 80, left: 110, right: 110 },
                  children: [para(row[c] ?? '', { bold: c === 0 })],
                }),
            ),
          }),
      ),
    ],
  });

const numbered = (items: string[]) =>
  items.map(
    (item, i) =>
      new Paragraph({
        indent: { left: 425, hanging: 425 },
        spacing: { after: 100 },
        children: [new TextRun({ text: `${i + 1}.\t`, bold: true, color: OLIVE }), ...runs(item)],
        tabStops: [{ type: 'left', position: 425 }],
      }),
  );

const bullets = (items: string[]) =>
  items.map(
    (item) =>
      new Paragraph({
        indent: { left: 425, hanging: 283 },
        spacing: { after: 60 },
        children: [new TextRun({ text: '•\t' }), ...runs(item)],
        tabStops: [{ type: 'left', position: 425 }],
      }),
  );

const spacer = () => new Paragraph({ spacing: { after: 120 }, children: [] });

export function buildTeachingDocument(doc: TaDocument, intake: TaIntake): Document {
  const body: (Paragraph | Table)[] = [
    para('LITBRIDGE · Teaching Assistant', { color: MUTED, size: 20 }, { alignment: AlignmentType.CENTER, spacing: { after: 80 } }),
    new Paragraph({ heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER, children: runs(doc.title) }),
  ];
  if (doc.materialType) {
    body.push(para(doc.materialType, { italics: true, color: OLIVE }, { alignment: AlignmentType.CENTER, spacing: { after: 240 } }));
  }

  if (doc.objective) body.push(labelled('Mục tiêu', doc.objective));
  if (doc.audience) body.push(labelled('Đối tượng', doc.audience));
  if (doc.duration) body.push(labelled('Thời lượng', doc.duration));
  if (intake.source) body.push(labelled('Ngữ liệu', intake.source));
  if (doc.overview) body.push(spacer(), para(doc.overview));

  body.push(heading('Đoạn trích'));
  body.push(
    para(intake.passage, {}, {
      indent: { left: 340 },
      border: { left: { style: BorderStyle.SINGLE, size: 12, color: 'A66E53', space: 8 } },
    }),
  );

  for (const section of doc.sections) {
    body.push(heading(section.heading));
    if (section.intro) body.push(para(section.intro));
    if (section.items?.length) body.push(...numbered(section.items));
    if (section.table) body.push(table(section.table), spacer());
  }

  if (doc.differentiation?.length) {
    body.push(heading('Phân hóa theo nhóm'));
    body.push(table({ headers: ['Nhóm', 'Mức hỗ trợ'], rows: doc.differentiation.map((d) => [d.group, d.support]) }), spacer());
  }

  if (doc.teacherNotes?.length) {
    body.push(heading('Lưu ý cho giáo viên (rà soát trước khi dùng)'));
    body.push(...bullets(doc.teacherNotes));
  }

  if (doc.assumptions?.length) {
    body.push(heading('Giả định của trợ lí'));
    body.push(...bullets(doc.assumptions));
  }

  return new Document({
    creator: 'LITBRIDGE Teaching Assistant',
    title: doc.title,
    styles: {
      default: {
        document: {
          run: { font: FONT, size: 26, color: INK },
          paragraph: { spacing: { after: 120, line: 312 } },
        },
        title: {
          run: { font: FONT, size: 34, bold: true, color: INK },
          paragraph: { spacing: { after: 80 } },
        },
        heading2: {
          run: { font: FONT, size: 28, bold: true, color: OLIVE },
          paragraph: { spacing: { before: 280, after: 120 }, keepNext: true },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: { top: 1134, bottom: 1134, left: 1418, right: 1134 }, // 2 cm, left 2.5 cm
          },
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: 'Học liệu do AI gợi ý – giáo viên rà soát trước khi sử dụng · Trang ', size: 18, color: MUTED }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 18, color: MUTED }),
                ],
              }),
            ],
          }),
        },
        children: body,
      },
    ],
  });
}

const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .toLowerCase() || 'hoc-lieu';

export async function downloadTeachingDocx(doc: TaDocument, intake: TaIntake): Promise<void> {
  const blob = await Packer.toBlob(buildTeachingDocument(doc, intake));
  const url = URL.createObjectURL(blob);
  const link = window.document.createElement('a');
  link.href = url;
  link.download = `LITBRIDGE-${slugify(doc.title)}-${new Date().toISOString().slice(0, 10)}.docx`;
  window.document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
