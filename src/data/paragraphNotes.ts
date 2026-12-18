// Ghi chú hiển thị dưới từng đoạn trong phần Đọc song ngữ, theo phản hồi rà soát của giáo viên.
// Không sửa văn bản SGK: chỉ chú thích.
import { TextParagraph } from '../types';

export const withNotes = (paragraphs: TextParagraph[], notes: Record<string, string>): TextParagraph[] =>
  paragraphs.map((p) => (notes[p.id] ? { ...p, translationNote: notes[p.id] } : p));

export const MUOI_NOTES: Record<string, string> = {
  'MUOI-P01': 'Đây là bản diễn giải đối chiếu (không phải bản chép nguyên văn). Phạm vi: nguyên tác tr. 10–13; SGK Ngữ văn 12, tập hai, tr. 75–77.',
  'MUOI-P09': 'Ở đoạn 9 trong ảnh SGK dùng “đầu tư nước ngoài”, khác với “foreign oil” trong nguyên tác.',
};

export const AI_NOTES: Record<string, string> = {
  'AI-P01': 'Chú thích lịch sử: cụm “artificial intelligence” xuất hiện trong đề xuất Dartmouth năm 1955, còn hội thảo diễn ra năm 1956. Bản trích giữ nguyên mốc năm của văn bản.',
  'AI-P07': '“Dây đợ” là cách dịch trong SGK, được giữ nguyên; trong ngữ cảnh có nghĩa là dây dẫn, hệ thống dây điện.',
};
