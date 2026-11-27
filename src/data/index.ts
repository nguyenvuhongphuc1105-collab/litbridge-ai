import { WorkId, WordItem, TextParagraph, WorkOverview, QuizQuestion, ReflectionPrompt, WordGroup } from '../types/index';
import { HAMLET_GROUPS, HAMLET_OVERVIEW, HAMLET_PARAGRAPHS, HAMLET_WORDS, HAMLET_QUIZ, HAMLET_REFLECTIONS } from './hamletData';
import { DREAM_GROUPS, DREAM_OVERVIEW, DREAM_PARAGRAPHS, DREAM_WORDS, DREAM_QUIZ, DREAM_REFLECTIONS } from './dreamData';
import { PI_GROUPS, PI_OVERVIEW, PI_PARAGRAPHS, PI_WORDS, PI_QUIZ, PI_REFLECTIONS } from './piData';

export const getWorkTitle = (workId: WorkId): string => {
  if (workId === 'hamlet') return 'Hamlet';
  if (workId === 'dream') return 'I Have a Dream';
  return 'Trên xuồng cứu nạn (Cuộc đời của Pi)';
};

export const getWorkOverview = (workId: WorkId): WorkOverview => {
  if (workId === 'hamlet') return HAMLET_OVERVIEW;
  if (workId === 'dream') return DREAM_OVERVIEW;
  return PI_OVERVIEW;
};

export const getWorkGroups = (workId: WorkId): WordGroup[] => {
  if (workId === 'hamlet') return HAMLET_GROUPS;
  if (workId === 'dream') return DREAM_GROUPS;
  return PI_GROUPS;
};

export const getWorkParagraphs = (workId: WorkId): TextParagraph[] => {
  if (workId === 'hamlet') return HAMLET_PARAGRAPHS;
  if (workId === 'dream') return DREAM_PARAGRAPHS;
  return PI_PARAGRAPHS;
};

export const getWorkWords = (workId: WorkId): WordItem[] => {
  if (workId === 'hamlet') return HAMLET_WORDS;
  if (workId === 'dream') return DREAM_WORDS;
  return PI_WORDS;
};

export const getWorkQuiz = (workId: WorkId): QuizQuestion[] => {
  if (workId === 'hamlet') return HAMLET_QUIZ;
  if (workId === 'dream') return DREAM_QUIZ;
  return PI_QUIZ;
};

export const getWorkReflections = (workId: WorkId): ReflectionPrompt[] => {
  if (workId === 'hamlet') return HAMLET_REFLECTIONS;
  if (workId === 'dream') return DREAM_REFLECTIONS;
  return PI_REFLECTIONS;
};

export const findWordById = (wordId: string): { word: WordItem; workId: WorkId } | null => {
  // Normalize ID (e.g. HAM-1, HAM-01, H-01, H-1, PI-1, D-01)
  const normId = wordId.trim().toUpperCase();
  const hamletWord = HAMLET_WORDS.find(w => {
    if (w.id === normId) return true;
    const num = w.id.replace(/\D/g, '');
    const searchNum = normId.replace(/\D/g, '');
    if ((normId.startsWith('HAM') || normId.startsWith('H-')) && num === searchNum) return true;
    return false;
  });
  if (hamletWord) return { word: hamletWord, workId: 'hamlet' };

  const piWord = PI_WORDS.find(w => {
    if (w.id === normId) return true;
    const num = w.id.replace(/\D/g, '');
    const searchNum = normId.replace(/\D/g, '');
    if ((normId.startsWith('PI') || normId.startsWith('P-')) && num === searchNum) return true;
    return false;
  });
  if (piWord) return { word: piWord, workId: 'pi' };

  const dreamWord = DREAM_WORDS.find(w => {
    if (w.id === normId) return true;
    const num = w.id.replace(/\D/g, '');
    const searchNum = normId.replace(/\D/g, '');
    if ((normId.startsWith('D') || normId.startsWith('DR')) && num === searchNum) return true;
    return false;
  });
  if (dreamWord) return { word: dreamWord, workId: 'dream' };

  return null;
};

export const findParagraphById = (paragraphId: string): { paragraph: TextParagraph; workId: WorkId } | null => {
  const norm = paragraphId.trim().toUpperCase().replace('_', '-');
  const numQ = norm.replace(/\D/g, '');

  let hPara = HAMLET_PARAGRAPHS.find(p => p.id === norm || (norm.startsWith('H') && p.id.replace(/\D/g, '') === numQ));
  if (!hPara && (norm.includes('P24') || norm.includes('24'))) {
    hPara = HAMLET_PARAGRAPHS.find(p => p.id === 'H-P05');
  }
  if (hPara) return { paragraph: hPara, workId: 'hamlet' };

  const piPara = PI_PARAGRAPHS.find(p => p.id === norm || (norm.startsWith('PI') && p.id.replace(/\D/g, '') === numQ));
  if (piPara) return { paragraph: piPara, workId: 'pi' };

  const dPara = DREAM_PARAGRAPHS.find(p => p.id === norm || ((norm.startsWith('D') || norm.startsWith('IHD')) && p.id.replace(/\D/g, '') === numQ));
  if (dPara) return { paragraph: dPara, workId: 'dream' };

  return null;
};

