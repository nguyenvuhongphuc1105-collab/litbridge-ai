import { WorkId } from '../types';

export interface AiChatContextData {
  workId?: WorkId;
  term?: string;
  location?: string;
  basicMeaning?: string;
  contextMeaning?: string;
  sgkTranslation?: string;
  notesAndSources?: string;
  paragraphText?: {
    paragraphId?: string;
    speaker?: string;
    enText?: string;
    viText?: string;
    hasTranslation?: boolean;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

/**
 * Safely calls the server-side AI chat endpoint with timeout, CORS safety,
 * robust JSON parsing to prevent Safari's "The string did not match the expected pattern" error,
 * and automatic single-retry on transient network failures.
 */
export async function askGeminiAi(
  message: string,
  history: ChatMessage[] = [],
  context?: AiChatContextData | null,
  retryCount = 1
): Promise<string> {
  const formattedHistory = history
    .filter(m => !m.isError)
    .map(m => ({
      role: m.role,
      text: m.text
    }));

  let endpoint = '/api/ai/chat';
  if (
    typeof window !== 'undefined' && 
    window.location?.origin && 
    window.location.origin !== 'null' && 
    window.location.origin.startsWith('http')
  ) {
    endpoint = `${window.location.origin}/api/ai/chat`;
  }

  const bodyPayload = JSON.stringify({
    message,
    history: formattedHistory,
    context: context || undefined
  });

  const executeRequest = async (): Promise<string> => {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 35000) : null;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: bodyPayload,
        signal: controller ? controller.signal : undefined
      });

      if (timeoutId) clearTimeout(timeoutId);

      // Read response as text first to prevent JSON parse exceptions on non-JSON/HTML error pages
      const rawText = await response.text();
      let parsedData: any = null;

      if (rawText && rawText.trim()) {
        try {
          parsedData = JSON.parse(rawText);
        } catch {
          // Response is not valid JSON (e.g. HTML 502/504 error page from reverse proxy)
          console.warn('AI endpoint returned non-JSON response:', rawText.slice(0, 120));
        }
      }

      if (!response.ok) {
        const errorMsg = parsedData?.error || `Yêu cầu AI chưa hoàn tất (${response.status}). Bạn thử lại sau nhé.`;
        throw new Error(errorMsg);
      }

      if (!parsedData || typeof parsedData.reply !== 'string') {
        throw new Error('AI tạm thời chưa có câu trả lời. Bạn thử đặt câu hỏi khác nhé.');
      }

      return parsedData.reply;
    } catch (err: any) {
      if (timeoutId) clearTimeout(timeoutId);
      throw err;
    }
  };

  try {
    return await executeRequest();
  } catch (err: any) {
    // If transient error (e.g. Load failed, network drop, abort) and retry attempts remain, wait and retry once
    const isNetworkOrAbort = err?.name === 'AbortError' || 
                             err?.message?.includes('Load failed') || 
                             err?.message?.includes('Failed to fetch') ||
                             err?.message?.includes('NetworkError');

    if (retryCount > 0 && isNetworkOrAbort) {
      console.warn('Transient AI network failure, attempting automatic retry in 800ms...');
      await new Promise(res => setTimeout(res, 800));
      return askGeminiAi(message, history, context, retryCount - 1);
    }

    const cleanMessage = err?.message?.includes('Load failed') || err?.message?.includes('Failed to fetch')
      ? 'Không thể kết nối đến máy chủ AI. Vui lòng kiểm tra đường truyền hoặc thử lại sau ít giây.'
      : (err?.message || 'AI tạm thời chưa phản hồi. Bạn thử lại sau nhé');

    throw new Error(cleanMessage);
  }
}
