import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface AudioContextType {
  isPlaying: boolean;
  activeId: string | null; // e.g. "word-H-01" or "para-H-P01-en"
  playbackRate: number;
  setPlaybackRate: (rate: number) => void;
  speakText: (id: string, text: string, lang?: 'en-US' | 'vi-VN', customRate?: number) => void;
  stopAudio: () => void;
  audioError: string | null;
  clearAudioError: () => void;
  isSupported: boolean;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(0.9); // Default gentle reading speed
  const [audioError, setAudioError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
    }
  }, []);

  const stopAudio = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveId(null);
  }, []);

  const speakText = useCallback((id: string, text: string, lang: 'en-US' | 'vi-VN' = 'en-US', customRate?: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioError('Trình duyệt hiện tại không hỗ trợ Web Speech Synthesis.');
      return;
    }

    // Stop existing audio immediately to prevent overlapping sounds
    window.speechSynthesis.cancel();
    setAudioError(null);

    // Clean text: strip stage directions or extra brackets if needed
    const cleanText = text.replace(/\[.*?\]/g, '').trim();
    if (!cleanText) return;

    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = lang;
      utterance.rate = customRate !== undefined ? customRate : playbackRate;
      utterance.pitch = 1.0;

      // Try selecting an optimal voice
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        if (lang === 'en-US') {
          const enVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('en-US')));
          if (enVoice) utterance.voice = enVoice;
        } else if (lang === 'vi-VN') {
          const viVoice = voices.find(v => v.lang.startsWith('vi') || v.lang.includes('VN'));
          if (viVoice) utterance.voice = viVoice;
        }
      }

      utterance.onstart = () => {
        setIsPlaying(true);
        setActiveId(id);
      };

      utterance.onend = () => {
        setIsPlaying(false);
        setActiveId(null);
      };

      utterance.onerror = (e) => {
        console.warn('SpeechSynthesis error:', e);
        setIsPlaying(false);
        setActiveId(null);
        if (e.error !== 'interrupted' && e.error !== 'canceled') {
          setAudioError('Không thể phát âm thanh trên thiết bị này. Vui lòng kiểm tra quyền âm thanh.');
        }
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.error(err);
      setAudioError('Lỗi khởi tạo giọng đọc âm thanh.');
      setIsPlaying(false);
      setActiveId(null);
    }
  }, [playbackRate]);

  const clearAudioError = useCallback(() => setAudioError(null), []);

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        activeId,
        playbackRate,
        setPlaybackRate,
        speakText,
        stopAudio,
        audioError,
        clearAudioError,
        isSupported
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
