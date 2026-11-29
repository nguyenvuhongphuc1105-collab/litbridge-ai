import type { TaRequest, TaResponse } from '../types/teachingAssistant';

// Generating a full worksheet on the free tier can take a while, so allow longer than the chat (35 s).
const REQUEST_TIMEOUT_MS = 120_000;

export async function requestTeachingAssistant(payload: TaRequest): Promise<TaResponse> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch('/api/teaching-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    // Read as text first: proxies can answer with an HTML error page.
    const rawText = await response.text();
    let data: any = null;
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      data = null;
    }

    if (!response.ok) {
      throw new Error(data?.error || `Trợ lí chưa phản hồi (mã ${response.status}). Bạn thử lại sau nhé.`);
    }
    if (data?.status !== 'need_info' && data?.status !== 'ready') {
      throw new Error('Trợ lí trả về kết quả chưa hợp lệ. Bạn thử lại nhé.');
    }
    return data as TaResponse;
  } catch (err: any) {
    if (err?.name === 'AbortError') {
      throw new Error('Trợ lí phản hồi quá lâu. Bạn thử lại, hoặc rút ngắn đoạn trích nhé.');
    }
    if (err instanceof TypeError) {
      throw new Error('Không kết nối được tới máy chủ. Vui lòng kiểm tra đường truyền rồi thử lại.');
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}
