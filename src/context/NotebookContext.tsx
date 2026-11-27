import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { WorkId, SavedWord, Bookmark, PersonalNote, QuizMistake } from '../types';

interface NotebookContextType {
  savedWords: SavedWord[];
  toggleSaveWord: (wordId: string, workId: WorkId) => void;
  isWordSaved: (wordId: string) => boolean;

  bookmarks: Bookmark[];
  toggleBookmark: (paragraphId: string, workId: WorkId, excerpt: string) => void;
  isBookmarked: (paragraphId: string) => boolean;

  notes: PersonalNote[];
  addNote: (workId: WorkId, content: string, paragraphId?: string, wordId?: string) => void;
  updateNote: (id: string, content: string) => void;
  deleteNote: (id: string) => void;

  quizMistakes: QuizMistake[];
  addQuizMistake: (mistake: QuizMistake) => void;
  removeQuizMistake: (questionId: string) => void;
  clearAllQuizMistakes: (workId?: WorkId) => void;
}

const NotebookContext = createContext<NotebookContextType | undefined>(undefined);

const STORAGE_KEYS = {
  WORDS: 'litbridge_saved_words_v1',
  BOOKMARKS: 'litbridge_bookmarks_v1',
  NOTES: 'litbridge_notes_v1',
  MISTAKES: 'litbridge_quiz_mistakes_v1'
};

export const NotebookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [savedWords, setSavedWords] = useState<SavedWord[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WORDS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const [notes, setNotes] = useState<PersonalNote[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.NOTES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const [quizMistakes, setQuizMistakes] = useState<QuizMistake[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MISTAKES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WORDS, JSON.stringify(savedWords));
    } catch (e) {
      console.error(e);
    }
  }, [savedWords]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    } catch (e) {
      console.error(e);
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
    } catch (e) {
      console.error(e);
    }
  }, [notes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.MISTAKES, JSON.stringify(quizMistakes));
    } catch (e) {
      console.error(e);
    }
  }, [quizMistakes]);

  const toggleSaveWord = (wordId: string, workId: WorkId) => {
    setSavedWords(prev => {
      const exists = prev.some(w => w.wordId === wordId);
      if (exists) {
        return prev.filter(w => w.wordId !== wordId);
      } else {
        return [...prev, { wordId, workId, savedAt: new Date().toISOString() }];
      }
    });
  };

  const isWordSaved = (wordId: string) => savedWords.some(w => w.wordId === wordId);

  const toggleBookmark = (paragraphId: string, workId: WorkId, excerpt: string) => {
    setBookmarks(prev => {
      const exists = prev.some(b => b.paragraphId === paragraphId);
      if (exists) {
        return prev.filter(b => b.paragraphId !== paragraphId);
      } else {
        return [...prev, { paragraphId, workId, excerpt, savedAt: new Date().toISOString() }];
      }
    });
  };

  const isBookmarked = (paragraphId: string) => bookmarks.some(b => b.paragraphId === paragraphId);

  const addNote = (workId: WorkId, content: string, paragraphId?: string, wordId?: string) => {
    if (!content.trim()) return;
    const newNote: PersonalNote = {
      id: 'note_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      workId,
      paragraphId,
      wordId,
      content: content.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const updateNote = (id: string, content: string) => {
    setNotes(prev => prev.map(note => note.id === id ? { ...note, content, updatedAt: new Date().toISOString() } : note));
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  const addQuizMistake = (mistake: QuizMistake) => {
    setQuizMistakes(prev => {
      const filtered = prev.filter(m => m.questionId !== mistake.questionId);
      return [mistake, ...filtered];
    });
  };

  const removeQuizMistake = (questionId: string) => {
    setQuizMistakes(prev => prev.filter(m => m.questionId !== questionId));
  };

  const clearAllQuizMistakes = (workId?: WorkId) => {
    if (workId) {
      setQuizMistakes(prev => prev.filter(m => m.workId !== workId));
    } else {
      setQuizMistakes([]);
    }
  };

  return (
    <NotebookContext.Provider
      value={{
        savedWords,
        toggleSaveWord,
        isWordSaved,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        notes,
        addNote,
        updateNote,
        deleteNote,
        quizMistakes,
        addQuizMistake,
        removeQuizMistake,
        clearAllQuizMistakes
      }}
    >
      {children}
    </NotebookContext.Provider>
  );
};

export const useNotebook = () => {
  const context = useContext(NotebookContext);
  if (!context) {
    throw new Error('useNotebook must be used within a NotebookProvider');
  }
  return context;
};
