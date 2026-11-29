// Shared between the browser UI and server.ts (/api/teaching-assistant).
// Keep this file free of browser- or Node-only imports.

/** Passage length guidance. The free Gemini tier is slower and less focused on long inputs. */
export const TA_LIMITS = {
  /** Shown to teachers as the recommended maximum. */
  passageRecommendedWords: 400,
  /** Hard limit, enforced in the UI and on the server. */
  passageMaxWords: 1200,
  passageMaxChars: 12000,
  fieldMaxChars: 600,
  messageMaxChars: 1500,
  maxMessages: 12,
  /** After this many rounds of follow-up questions the assistant must produce the material. */
  maxFollowUpRounds: 2,
} as const;

export const TA_MATERIAL_TYPES = [
  { id: 'discussion', label: 'Câu hỏi thảo luận' },
  { id: 'worksheet', label: 'Phiếu học tập' },
  { id: 'rubric', label: 'Tiêu chí đánh giá' },
] as const;

export type TaMaterialTypeId = (typeof TA_MATERIAL_TYPES)[number]['id'];

/** What the teacher fills in before the conversation starts (the "pre-prompt"). */
export interface TaIntake {
  passage: string;
  source: string;
  objective: string;
  materialTypes: TaMaterialTypeId[];
  audience: string;
  duration: string;
  differentiation: string;
  notes: string;
}

export interface TaTurn {
  role: 'user' | 'model';
  text: string;
}

export interface TaTable {
  headers: string[];
  rows: string[][];
}

export interface TaSection {
  heading: string;
  intro?: string;
  items?: string[];
  table?: TaTable;
}

export interface TaDifferentiation {
  group: string;
  support: string;
}

/** The finished teaching material, rendered in the preview and exported to .docx. */
export interface TaDocument {
  title: string;
  materialType?: string;
  objective: string;
  audience?: string;
  duration?: string;
  overview?: string;
  sections: TaSection[];
  differentiation?: TaDifferentiation[];
  teacherNotes?: string[];
  assumptions?: string[];
}

export interface TaRequest {
  intake: TaIntake;
  messages: TaTurn[];
  previousDocument?: TaDocument | null;
  forceGenerate?: boolean;
}

export type TaResponse =
  | { status: 'need_info'; message: string; questions: string[]; model?: string }
  | { status: 'ready'; message: string; document: TaDocument; model?: string };

export const countWords = (text: string): number => (text.trim().match(/\S+/g) || []).length;

export const EMPTY_INTAKE: TaIntake = {
  passage: '',
  source: '',
  objective: '',
  materialTypes: [],
  audience: '',
  duration: '',
  differentiation: '',
  notes: '',
};
