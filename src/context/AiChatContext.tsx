import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AiChatContextData, ChatMessage, askGeminiAi } from '../services/aiChatService';

interface AiChatContextType {
  isOpen: boolean;
  messages: ChatMessage[];
  currentContext: AiChatContextData | null;
  isLoading: boolean;
  lastFailedQuestion: string | null;
  inputDraft: string;
  setInputDraft: (text: string) => void;
  openChat: (context?: AiChatContextData, prefill?: string) => void;
  closeChat: () => void;
  clearChat: () => void;
  removeContext: () => void;
  sendMessage: (question: string) => Promise<void>;
  retryLastQuestion: () => Promise<void>;
}

const AiChatContext = createContext<AiChatContextType | undefined>(undefined);

const INITIAL_WELCOME: ChatMessage = {
  id: 'msg-welcome',
  role: 'model',
  text: 'Bạn muốn tìm hiểu điều gì về từ ngữ, bản dịch hoặc tác phẩm?',
  timestamp: Date.now()
};

export const AiChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME]);
  const [currentContext, setCurrentContext] = useState<AiChatContextData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);
  const [inputDraft, setInputDraft] = useState('');

  const openChat = useCallback((context?: AiChatContextData, prefill?: string) => {
    if (context) {
      setCurrentContext(context);
    }
    if (prefill) {
      setInputDraft(prefill);
    }
    setIsOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([
      {
        ...INITIAL_WELCOME,
        id: `msg-welcome-${Date.now()}`
      }
    ]);
    setLastFailedQuestion(null);
  }, []);

  const removeContext = useCallback(() => {
    setCurrentContext(null);
  }, []);

  const sendMessage = useCallback(async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now()
    };

    // Add user message to history
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);
    setLastFailedQuestion(null);

    try {
      // Send to server (only when user clicks send)
      const reply = await askGeminiAi(trimmed, messages, currentContext);
      
      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: reply,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, modelMsg]);
      setInputDraft('');
    } catch (err: any) {
      console.error('AI chat error:', err?.message || err);
      setLastFailedQuestion(trimmed);
      
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        text: err?.message || 'AI tạm thời chưa phản hồi. Bạn thử lại sau nhé',
        timestamp: Date.now(),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, messages, currentContext]);

  const retryLastQuestion = useCallback(async () => {
    if (!lastFailedQuestion || isLoading) return;
    const retryQuestion = lastFailedQuestion;
    
    // Remove the trailing error message if present
    setMessages(prev => {
      if (prev.length > 0 && prev[prev.length - 1].isError) {
        return prev.slice(0, -1);
      }
      return prev;
    });

    setIsLoading(true);
    setLastFailedQuestion(null);

    try {
      const reply = await askGeminiAi(retryQuestion, messages.filter(m => !m.isError), currentContext);
      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: reply,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (err: any) {
      console.error('Retry error:', err?.message || err);
      setLastFailedQuestion(retryQuestion);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        text: err?.message || 'AI tạm thời chưa phản hồi. Bạn thử lại sau nhé',
        timestamp: Date.now(),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [lastFailedQuestion, isLoading, messages, currentContext]);

  return (
    <AiChatContext.Provider
      value={{
        isOpen,
        messages,
        currentContext,
        isLoading,
        lastFailedQuestion,
        inputDraft,
        setInputDraft,
        openChat,
        closeChat,
        clearChat,
        removeContext,
        sendMessage,
        retryLastQuestion
      }}
    >
      {children}
    </AiChatContext.Provider>
  );
};

export const useAiChat = (): AiChatContextType => {
  const context = useContext(AiChatContext);
  if (!context) {
    throw new Error('useAiChat must be used within an AiChatProvider');
  }
  return context;
};
