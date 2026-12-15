import type { WordItem } from '../types';

export interface ViSpan {
  start: number;
  end: number;
  wordId: string;
}

const isLetter = (ch: string | undefined) => !!ch && /[\p{L}\p{N}]/u.test(ch);

/** Vietnamese renderings in a word's sgkTranslation: split alternatives, drop quotes and notes. */
export const sgkCandidates = (sgk: string): string[] => {
  const base = sgk
    .replace(/\([^)]*\)/g, ' ') // "(…)" notes
    .split(/\s*[;/]\s*|\s+hoặc\s+/i);
  const out = new Set<string>();
  for (const raw of base) {
    const t = raw
      .replace(/[“”"‘’]/g, '')
      .replace(/^[\s,.:;!?…–—-]+|[\s,.:;!?…–—-]+$/g, '')
      .trim();
    if (t.length >= 2 && !/^[—–-]+$/.test(t)) out.add(t);
  }
  // Longer renderings first, so a full phrase wins over a word inside it
  return [...out].sort((a, b) => b.length - a.length);
};

/**
 * Finds where the annotated English terms of a paragraph appear in its Vietnamese translation,
 * using each term's textbook rendering (sgkTranslation). Only exact, whole-word matches count:
 * a rendering that appears more than once and is a single word is ambiguous and skipped, so the
 * text is never bolded on a guess. Returned spans do not overlap.
 */
export const findViSpans = (viText: string, paraWords: WordItem[]): ViSpan[] => {
  // Callers pass the NFC-normalized text they render, so spans index into the same string
  const lower = viText.normalize('NFC').toLowerCase();
  const found: ViSpan[] = [];

  const overlaps = (s: number, e: number) => found.some((f) => s < f.end && e > f.start);

  // Longest renderings first across the whole paragraph, so a full phrase is never
  // blocked by a shorter term that sits inside it.
  const queue: { word: WordItem; needle: string }[] = [];
  for (const word of paraWords) {
    if (word.isSupplementaryTerm) continue;
    for (const cand of sgkCandidates(word.sgkTranslation || '')) {
      queue.push({ word, needle: cand.normalize('NFC').toLowerCase() });
    }
  }
  queue.sort((a, b) => b.needle.length - a.needle.length);

  const done = new Set<string>();
  for (const { word, needle } of queue) {
    if (done.has(word.id)) continue; // one rendering per term per paragraph
    const hits: number[] = [];
    let from = 0;
    while (from <= lower.length - needle.length) {
      const i = lower.indexOf(needle, from);
      if (i === -1) break;
      const before = lower[i - 1];
      const after = lower[i + needle.length];
      if (!isLetter(before) && !isLetter(after) && !overlaps(i, i + needle.length)) hits.push(i);
      from = i + 1;
    }
    if (hits.length === 0) continue;
    if (hits.length > 1 && !needle.includes(' ')) continue; // ambiguous single word
    found.push({ start: hits[0], end: hits[0] + needle.length, wordId: word.id });
    done.add(word.id);
  }
  return found.sort((a, b) => a.start - b.start);
};
