export type WorkId = 'hamlet' | 'dream' | 'pi' | 'muoi' | 'trove' | 'ai' | 'tho28' | 'cdcn';

export interface WorkSource {
  label: string;
  url?: string;
}

/**
 * Short introduction for works imported from a vocabulary .docx, which has no author biography,
 * quiz or reflections yet. WorkView shows this instead of the full WorkOverview.
 */
export interface WorkBrief {
  title: string;
  author?: string;
  textbook?: string; // e.g. "Ngữ văn 12 · Tập hai · Kết nối tri thức với cuộc sống"
  originalWork?: string; // e.g. "Salt: A World History"
  notes: string[]; // conventions stated in the source document
  sources: WorkSource[];
}

export type WordGroup = {
  id: number;
  name: string;
  description: string;
};

export interface WordItem {
  id: string; // e.g. "H-01", "D-01"
  term: string; // The English word or phrase
  location: string; // e.g., "Dòng 1", "Đoạn 3", "Lời thoại Hamlet", "Thuật ngữ bổ trợ"
  wordType: string; // e.g., "noun", "verb phrase", "idiom", "literary term"
  basicMeaning: string; // Nghĩa từ điển cơ bản
  contextMeaning: string; // Nghĩa trong ngữ cảnh tác phẩm
  sgkTranslation: string; // Cách dịch trong SGK / bản dịch cung cấp
  literaryAnalysis: string; // Sắc thái biểu đạt, hình ảnh, giọng điệu, hiệu quả nghệ thuật, lưu ý dịch thuật
  ipa?: string; // Phiên âm quốc tế
  culturalNote?: string; // Chú giải bối cảnh lịch sử, văn hóa, triết học
  source?: string; // Nguồn dẫn chứng, tư liệu
  notesAndSources?: string; // Nguyên văn trường Chú giải và nguồn theo bảng chuẩn
  annotationLayers?: {
    type: 'van_hoc' | 'ngon_ngu' | 'lich_su_van_hoa' | 'gia_tri_phan_tich' | 'nguon' | 'khac';
    label: string;
    content: string;
  }[];
  groupId: number; // 1 to 7
  isSupplementaryTerm?: boolean; // true if it's an analytical term not literally in the script
  illustrationUrl?: string; // Optional image / visual metaphor
  illustrationCaption?: string;
  paragraphId?: string; // Reference to paragraph in text
}

export interface TextParagraph {
  id: string;
  speaker?: string; // e.g., "Hamlet" or "Martin Luther King Jr."
  stageDirection?: string; // e.g., "[To be, or not to be...]"
  enText: string;
  viText: string;
  hasTranslation: boolean; // if false, mark as "Chưa có bản dịch trong tài liệu cung cấp"
  translationNote?: string;
  wordIds: string[]; // List of word IDs present in this paragraph
}

export interface CriticalQuote {
  speaker: string;
  speakerRole: string;
  source: string;
  quoteVi: string;
  quoteEn?: string;
}

export interface DifficultAllusionTerm {
  term: string;
  explanation: string;
}

export interface HistoricalContextSections {
  origins: string; // Bối cảnh ra đời của tác phẩm
  circumstances: string; // Hoàn cảnh sáng tác (viết trong hoàn cảnh nào, vì sao viết, viết cho ai)
  timeline: string; // Bối cảnh thời gian (giai đoạn lịch sử, thời điểm cụ thể)
  historicalImpactOnLiterature: string; // Bối cảnh lịch sử tác động đến tư tưởng, nội dung và nghệ thuật của tác phẩm
}

export interface AuthorReviewData {
  generalReview: string; // Lời nhận xét về tác giả và tác phẩm
  notableQuotes: {
    speaker: string;
    speakerRole: string;
    source: string;
    quoteVi: string;
  }[];
}

export interface AuthorIntroduction {
  name: string;
  years: string;
  lifeDetails: string; // Chi tiết về cuộc đời
  careerMilestones: string[]; // Các dấu mốc sự nghiệp
  literaryPosition: string; // Vị trí văn học sử
  authorQuote?: {
    quoteVi: string;
    speaker: string;
    speakerRole: string;
    source: string;
  };
}

export interface WorkIntroduction {
  title: string;
  genre: string;
  excerptLocation: string;
  circumstances: string; // Hoàn cảnh sáng tác
  mainContent: string; // Nội dung chính ngắn gọn
  outstandingValues: string; // Giá trị tư tưởng & nghệ thuật nổi bật
  workQuote?: {
    quoteVi: string;
    speaker: string;
    speakerRole: string;
    source: string;
  };
}

export interface WorkOverview {
  id: WorkId;
  title: string;
  subTitle: string;
  author: string;
  authorBio: string;
  authorDetailedBio: string;
  authorIntro?: AuthorIntroduction; // Phần giới thiệu tác giả gộp chuẩn (bỏ trống khi không rõ tác giả)
  workIntro: WorkIntroduction; // Phần giới thiệu tác phẩm gộp chuẩn
  genre: string;
  excerptLocation: string;
  historicalContext: string; // Bản tổng hợp mạch bối cảnh lịch sử
  historicalContextSections: HistoricalContextSections; // 4 mục chi tiết theo yêu cầu
  creationCircumstances: string;
  mainContent: string;
  outstandingValues: string;
  difficultAllusions: DifficultAllusionTerm[];
  authorReview: AuthorReviewData; // Nhận xét về tác giả & tác phẩm tiếng Việt ngắn gọn kèm nhận định
  criticalQuotes?: CriticalQuote[];
  effectiveReadingGuide: string[]; // Hướng dẫn đọc hiệu quả (thay cho readingFocus)
  readingFocus: string[]; // Giữ để tương thích
  sources: string[];
}

export interface MindMapBranch {
  id: string;
  title: string;
  color: string;
  description: string;
  literarySignificance: string;
  quoteEvidence: {
    en: string;
    vi: string;
    paragraphId?: string;
  };
  relatedWordIds: string[];
}

export interface MindMapData {
  centralTopic: string;
  description: string;
  branches: MindMapBranch[];
}

export type QuizCategory = 'context_meaning' | 'translation_contrast' | 'literary_analysis';

export type QuestionType = 'single_choice' | 'tap_to_match' | 'fill_blank';

export interface MatchingPair {
  id: string;
  left: string; // e.g. English term
  right: string; // e.g. Context meaning or SGK translation
}

export interface QuizQuestion {
  id: string;
  workId: WorkId;
  category: QuizCategory;
  categoryLabel: string;
  questionType: QuestionType;
  prompt: string;
  options?: string[]; // for single_choice or fill_blank
  correctAnswer?: string | number; // index or string answer
  matchingPairs?: MatchingPair[]; // for tap_to_match
  rationale: string; // Giải thích có căn cứ ngữ liệu
  relatedWordId?: string;
  relatedParagraphId?: string;
}

export interface ReflectionPrompt {
  id: string;
  title: string;
  question: string;
  guidingHints: string[];
  literaryEvidence: {
    // Quotes from the text; works without bilingual text yet leave them out and rely on the note
    en?: string;
    vi?: string;
    analysisNote: string;
  };
}

export interface PersonalNote {
  id: string;
  workId: WorkId;
  paragraphId?: string;
  wordId?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface SavedWord {
  wordId: string;
  workId: WorkId;
  savedAt: string;
}

export interface Bookmark {
  paragraphId: string;
  workId: WorkId;
  excerpt: string;
  savedAt: string;
}

export interface QuizMistake {
  questionId: string;
  workId: WorkId;
  userAnswer: string;
  correctAnswer: string;
  missedAt: string;
  wordId?: string;
}

export interface ChatCitation {
  type: 'word' | 'paragraph';
  id: string;
  title: string;
  workId: WorkId;
  source?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: number;
  workId?: WorkId;
  paragraphId?: string;
  wordId?: string;
  citations?: ChatCitation[];
  error?: boolean;
}
