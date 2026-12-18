import {
  WorkId, WordItem, TextParagraph, WorkOverview, WorkBrief, QuizQuestion, ReflectionPrompt, WordGroup,
} from '../types/index';
import { HAMLET_GROUPS, HAMLET_OVERVIEW, HAMLET_PARAGRAPHS, HAMLET_WORDS, HAMLET_QUIZ, HAMLET_REFLECTIONS } from './hamletData';
import { DREAM_GROUPS, DREAM_OVERVIEW, DREAM_PARAGRAPHS, DREAM_WORDS, DREAM_QUIZ, DREAM_REFLECTIONS } from './dreamData';
import { PI_GROUPS, PI_OVERVIEW, PI_PARAGRAPHS, PI_WORDS, PI_QUIZ, PI_REFLECTIONS } from './piData';
import { MUOI_GROUPS, MUOI_PARAGRAPHS, MUOI_SOURCES, MUOI_WORDS } from './muoiData';
import { TROVE_GROUPS, TROVE_PARAGRAPHS, TROVE_SOURCES, TROVE_WORDS } from './troveData';
import { AI_GROUPS, AI_PARAGRAPHS, AI_SOURCES, AI_WORDS } from './aiData';
import { AI_OVERVIEW, MUOI_OVERVIEW, THO28_OVERVIEW, TROVE_OVERVIEW } from './newWorkOverviews';
import { CDCN_PARAGRAPHS } from './cdcnData';
import { AI_NOTES, MUOI_NOTES, withNotes } from './paragraphNotes';
import { THO28_GROUPS, THO28_PARAGRAPHS, THO28_WORDS } from './tho28Data';
import { AI_QUIZ, AI_REFLECTIONS, MUOI_QUIZ, MUOI_REFLECTIONS, TROVE_QUIZ, TROVE_REFLECTIONS, THO28_QUIZ, THO28_REFLECTIONS } from './newWorkActivities';

/** Everything the app needs to know about one work. Add a work by adding an entry to WORKS. */
export interface WorkEntry {
  id: WorkId;
  title: string; // full title used in headings, notes and AI prompts
  navLabel: string; // short label in the sidebar and footer
  navHint: string; // second line in the sidebar
  enLabel?: string; // heading of the English column when it is not simply "Nguyên tác tiếng Anh"
  viLabel?: string; // heading of the Vietnamese column when it is not the plain translation
  genreLabel: string; // genre pill on the home cards and the work page
  // Literal Tailwind classes (kept as full strings so Tailwind generates them)
  activeClass: string; // sidebar item when selected
  badgeClass: string; // genre pill on the work page
  textClass: string; // accent text colour
  // Full overview (original works) or short introduction (works imported from a .docx)
  overview?: WorkOverview;
  brief?: WorkBrief;
  groups: WordGroup[];
  paragraphs: TextParagraph[];
  words: WordItem[];
  quiz: QuizQuestion[];
  reflections: ReflectionPrompt[];
}

const VOCAB_DOC_NOTES = [
  'Các động từ và danh từ thường được đưa về dạng từ điển.',
  'Cột đối chiếu diễn đạt lại ý của bản SGK.',
  'Dấu — dành cho thuật ngữ bổ trợ dùng để đọc hiểu.',
];

export const WORKS: WorkEntry[] = [
  {
    id: 'hamlet',
    title: 'Hamlet',
    navLabel: 'Hamlet',
    genreLabel: 'Bi kịch',
    navHint: 'Shakespeare · Hồi 3, Cảnh 1',
    activeClass: 'bg-[#69705A] text-[#FFFCF7] font-semibold',
    badgeClass: 'bg-[#69705A]/15 text-[#69705A]',
    textClass: 'text-[#69705A]',
    overview: HAMLET_OVERVIEW,
    groups: HAMLET_GROUPS,
    paragraphs: HAMLET_PARAGRAPHS,
    words: HAMLET_WORDS,
    quiz: HAMLET_QUIZ,
    reflections: HAMLET_REFLECTIONS,
  },
  {
    id: 'dream',
    title: 'I Have a Dream',
    navLabel: 'I Have a Dream',
    genreLabel: 'Văn bản nghị luận – Diễn văn',
    navHint: 'Martin Luther King Jr. · 1963',
    activeClass: 'bg-[#A66E53] text-[#FFFCF7] font-semibold',
    badgeClass: 'bg-[#A66E53]/15 text-[#A66E53]',
    textClass: 'text-[#A66E53]',
    overview: DREAM_OVERVIEW,
    groups: DREAM_GROUPS,
    paragraphs: DREAM_PARAGRAPHS,
    words: DREAM_WORDS,
    quiz: DREAM_QUIZ,
    reflections: DREAM_REFLECTIONS,
  },
  {
    id: 'pi',
    title: 'Trên xuồng cứu nạn (Cuộc đời của Pi)',
    navLabel: 'Trên xuồng cứu nạn',
    genreLabel: 'Tiểu thuyết',
    navHint: 'Yann Martel · Cuộc đời của Pi',
    activeClass: 'bg-[#3D5A80] text-[#FFFCF7] font-semibold',
    badgeClass: 'bg-[#3D5A80]/15 text-[#3D5A80]',
    textClass: 'text-[#3D5A80]',
    overview: PI_OVERVIEW,
    groups: PI_GROUPS,
    paragraphs: PI_PARAGRAPHS,
    words: PI_WORDS,
    quiz: PI_QUIZ,
    reflections: PI_REFLECTIONS,
  },
  {
    id: 'muoi',
    title: 'Đời muối',
    navLabel: 'Đời muối',
    genreLabel: 'Văn bản thông tin',
    navHint: 'Mark Kurlansky · Salt: A World History',
    activeClass: 'bg-[#8C7A5B] text-[#FFFCF7] font-semibold',
    badgeClass: 'bg-[#8C7A5B]/15 text-[#8C7A5B]',
    textClass: 'text-[#8C7A5B]',
    overview: MUOI_OVERVIEW,
    brief: {
      title: 'Đời muối',
      author: 'Mark Kurlansky',
      textbook: 'Ngữ văn 12 · Tập hai · Kết nối tri thức với cuộc sống',
      originalWork: 'Salt: A World History',
      notes: VOCAB_DOC_NOTES,
      sources: MUOI_SOURCES,
    },
    groups: MUOI_GROUPS,
    enLabel: 'English – diễn giải (không phải nguyên văn)',
    viLabel: 'Tiếng Việt – diễn giải đối chiếu',
    paragraphs: withNotes(MUOI_PARAGRAPHS, MUOI_NOTES),
    words: MUOI_WORDS,
    quiz: MUOI_QUIZ,
    reflections: MUOI_REFLECTIONS,
  },
  {
    id: 'trove',
    title: 'Trở về',
    navLabel: 'Trở về',
    genreLabel: 'Tiểu thuyết ngắn',
    navHint: 'Ernest Hemingway · The Old Man and the Sea',
    activeClass: 'bg-[#2F6F73] text-[#FFFCF7] font-semibold',
    badgeClass: 'bg-[#2F6F73]/15 text-[#2F6F73]',
    textClass: 'text-[#2F6F73]',
    overview: TROVE_OVERVIEW,
    brief: {
      title: 'Trở về',
      author: 'Ernest Hemingway',
      textbook: 'Ngữ văn 12 · Tập hai · Kết nối tri thức với cuộc sống',
      originalWork: 'The Old Man and the Sea',
      notes: VOCAB_DOC_NOTES,
      sources: TROVE_SOURCES,
    },
    groups: TROVE_GROUPS,
    paragraphs: TROVE_PARAGRAPHS,
    words: TROVE_WORDS,
    quiz: TROVE_QUIZ,
    reflections: TROVE_REFLECTIONS,
  },
  {
    id: 'ai',
    title: 'Trí thông minh nhân tạo',
    navLabel: 'Trí thông minh nhân tạo',
    genreLabel: 'Văn bản thông tin',
    navHint: 'Văn bản đối chiếu Anh – Việt',
    activeClass: 'bg-[#5B5F97] text-[#FFFCF7] font-semibold',
    badgeClass: 'bg-[#5B5F97]/15 text-[#5B5F97]',
    textClass: 'text-[#5B5F97]',
    overview: AI_OVERVIEW,
    brief: {
      title: 'Trí thông minh nhân tạo',
      notes: [
        'Nghĩa và chú giải là diễn giải biên tập; cách dịch đối chiếu dựa trên bản tiếng Việt được cung cấp.',
        '17 thuật ngữ bổ trợ (dùng để phân tích văn bản, không trích trực tiếp) được ghi riêng.',
        'Dấu — biểu thị không có tương đương trực tiếp hoặc không áp dụng.',
      ],
      sources: AI_SOURCES,
    },
    groups: AI_GROUPS,
    paragraphs: withNotes(AI_PARAGRAPHS, AI_NOTES),
    words: AI_WORDS,
    quiz: AI_QUIZ,
    reflections: AI_REFLECTIONS,
  },
  {
    id: 'tho28',
    title: 'Bài thơ số 28',
    navLabel: 'Bài thơ số 28',
    navHint: 'Rabindranath Tagore · The Gardener, 28',
    genreLabel: 'Thơ',
    activeClass: 'bg-[#8E4A62] text-[#FFFCF7] font-semibold',
    badgeClass: 'bg-[#8E4A62]/15 text-[#8E4A62]',
    textClass: 'text-[#8E4A62]',
    overview: THO28_OVERVIEW,
    brief: {
      title: 'Bài thơ số 28',
      author: 'Rabindranath Tagore',
      textbook: 'Ngữ văn 12 · Tập một · Kết nối tri thức với cuộc sống',
      originalWork: 'The Gardener, 28',
      notes: [
        'Ngữ liệu tiếng Anh theo Thi Viện; bản dịch của Đào Xuân Quý theo SGK.',
        '4 thuật ngữ bổ trợ được ghi riêng; vị trí tính theo 11 đoạn tiếng Anh.',
        'Cột cách dịch dẫn bản dịch trong SGK; chỗ dịch gộp hoặc lược ý được giải thích ở cột chú giải.',
      ],
      sources: [{ label: 'SGK Ngữ văn 12, tập một, Kết nối tri thức với cuộc sống' }, { label: 'Thi Viện (nguyên tác tiếng Anh)' }],
    },
    groups: THO28_GROUPS,
    enLabel: 'Bản tiếng Anh do Tagore tự dịch từ tiếng Bengal',
    paragraphs: THO28_PARAGRAPHS,
    words: THO28_WORDS,
    quiz: THO28_QUIZ,
    reflections: THO28_REFLECTIONS,
  },
  {
    id: 'cdcn',
    title: 'Cộng đồng và cá thể',
    navLabel: 'Cộng đồng và cá thể',
    navHint: 'Albert Einstein · Thế giới như tôi thấy',
    genreLabel: 'Văn bản nghị luận',
    activeClass: 'bg-[#4A7C59] text-[#FFFCF7] font-semibold',
    badgeClass: 'bg-[#4A7C59]/15 text-[#4A7C59]',
    textClass: 'text-[#4A7C59]',
    brief: {
      title: 'Cộng đồng và cá thể',
      author: 'Albert Einstein (An-be Anh-xtanh)',
      originalWork: 'Thế giới như tôi thấy (The World As I See It)',
      notes: [
        'Ngữ liệu bổ sung: 8 cặp đoạn Anh – Việt; chưa có bảng từ vựng.',
        'Đã sửa các lỗi chép theo phản hồi của giáo viên (grow → grown, wuuld → would, spent → spirit, billed → killed, không hắn → không hẳn, thỏả → thoả, Tùỳ → Tuỳ). Văn bản vẫn cần được đối chiếu với bản in; các chỗ SGK lược bỏ bằng dấu […] cần đồng bộ.',
      ],
      sources: [{ label: 'SGK Ngữ văn (trích Thế giới như tôi thấy)' }],
    },
    groups: [],
    paragraphs: CDCN_PARAGRAPHS,
    words: [],
    quiz: [],
    reflections: [],
  },
];

/** Parts a work does not have yet, for "đang được bổ sung" notes. */
export const getMissingParts = (work: WorkEntry): string[] => [
  ...(work.overview ? [] : ['phần giới thiệu tác giả – tác phẩm']),
  ...(work.paragraphs.length > 0 ? [] : ['văn bản đọc song ngữ']),
  ...(work.quiz.length > 0 ? [] : ['bài tập']),
  ...(work.reflections.length > 0 ? [] : ['phần gợi mở']),
];

const WORKS_BY_ID = new Map(WORKS.map((work) => [work.id, work]));

export const getWork = (workId: WorkId): WorkEntry => WORKS_BY_ID.get(workId) ?? WORKS[0];

export const getWorkTitle = (workId: WorkId): string => getWork(workId).title;
export const getWorkOverview = (workId: WorkId): WorkOverview | undefined => getWork(workId).overview;
export const getWorkGroups = (workId: WorkId): WordGroup[] => getWork(workId).groups;
export const getWorkParagraphs = (workId: WorkId): TextParagraph[] => getWork(workId).paragraphs;
export const getWorkWords = (workId: WorkId): WordItem[] => getWork(workId).words;
export const getWorkQuiz = (workId: WorkId): QuizQuestion[] => getWork(workId).quiz;
export const getWorkReflections = (workId: WorkId): ReflectionPrompt[] => getWork(workId).reflections;

export const findWordById = (wordId: string): { word: WordItem; workId: WorkId } | null => {
  // Exact ids first (covers every work), then the loose forms older notes may contain (HAM-1, H-01, PI-1, D-01)
  const normId = wordId.trim().toUpperCase();
  for (const work of WORKS) {
    const exact = work.words.find((w) => w.id.toUpperCase() === normId);
    if (exact) return { word: exact, workId: work.id };
  }

  const searchNum = normId.replace(/\D/g, '');
  const sameNumber = (w: WordItem) => w.id.replace(/\D/g, '') === searchNum;

  if (normId.startsWith('HAM') || normId.startsWith('H-')) {
    const word = HAMLET_WORDS.find(sameNumber);
    if (word) return { word, workId: 'hamlet' };
  }
  if (normId.startsWith('PI') || normId.startsWith('P-')) {
    const word = PI_WORDS.find(sameNumber);
    if (word) return { word, workId: 'pi' };
  }
  if (normId.startsWith('D')) {
    const word = DREAM_WORDS.find(sameNumber);
    if (word) return { word, workId: 'dream' };
  }
  return null;
};

export const findParagraphById = (paragraphId: string): { paragraph: TextParagraph; workId: WorkId } | null => {
  const norm = paragraphId.trim().toUpperCase().replace('_', '-');
  for (const work of WORKS) {
    const exact = work.paragraphs.find((p) => p.id.toUpperCase() === norm);
    if (exact) return { paragraph: exact, workId: work.id };
  }

  // Loose forms from older notes and AI citations
  const numQ = norm.replace(/\D/g, '');
  let hPara = norm.startsWith('H') ? HAMLET_PARAGRAPHS.find((p) => p.id.replace(/\D/g, '') === numQ) : undefined;
  if (!hPara && (norm.includes('P24') || norm.includes('24'))) {
    hPara = HAMLET_PARAGRAPHS.find((p) => p.id === 'H-P05');
  }
  if (hPara) return { paragraph: hPara, workId: 'hamlet' };

  const piPara = norm.startsWith('PI') ? PI_PARAGRAPHS.find((p) => p.id.replace(/\D/g, '') === numQ) : undefined;
  if (piPara) return { paragraph: piPara, workId: 'pi' };

  const dPara = norm.startsWith('D') || norm.startsWith('IHD')
    ? DREAM_PARAGRAPHS.find((p) => p.id.replace(/\D/g, '') === numQ)
    : undefined;
  if (dPara) return { paragraph: dPara, workId: 'dream' };

  return null;
};
