// The Express app with the API routes only.
// server.ts adds the frontend and listens locally; api/index.ts exports it as a Vercel Function.
import 'dotenv/config';
import express from 'express';
import { GoogleGenAI } from '@google/genai';
import { registerTeachingAssistantRoutes } from './teachingAssistant.js';

const app = express();

// Work names the chat assistant uses for context (keys match WorkId in src/types)
const WORK_LABELS: Record<string, string> = {
  hamlet: 'Hamlet (William Shakespeare - Hồi III Cảnh 1)',
  dream: 'I Have a Dream (Martin Luther King Jr. - 1963)',
  pi: 'Trên xuồng cứu nạn (Trích Cuộc đời của Pi - Yann Martel, bản dịch Trịnh Lữ)',
  muoi: 'Đời muối (Mark Kurlansky - Salt: A World History)',
  trove: 'Trở về (Ernest Hemingway - The Old Man and the Sea)',
  ai: 'Trí thông minh nhân tạo (văn bản đối chiếu Anh - Việt)',
  cdcn: 'Cộng đồng và cá thể (Albert Einstein - trích Thế giới như tôi thấy)',
  tho28: 'Bài thơ số 28 (Rabindranath Tagore - The Gardener, 28; bản dịch Đào Xuân Quý)',
};

// CORS middleware to support iframe and cross-origin preflight in AI Studio
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
});

app.use(express.json({ limit: '2mb' }));

// Initialize GoogleGenAI server-side with User-Agent header as required
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API endpoint for LITBRIDGE AI Academic Assistant
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { message, history = [], context } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Vui lòng cung cấp nội dung câu hỏi.' });
    }

    // Build context description if provided
    let contextDescription = '';
    if (context) {
      const parts: string[] = [];
      if (context.workId) {
        const workLabel = WORK_LABELS[context.workId as string] ?? String(context.workId);
        parts.push(`Tác phẩm: ${workLabel}`);
      }
      if (context.term) {
        parts.push(`Mục từ đang xem: "${context.term}"`);
      }
      if (context.location) {
        parts.push(`Vị trí: ${context.location}`);
      }
      if (context.basicMeaning) {
        parts.push(`Nghĩa cơ bản: ${context.basicMeaning}`);
      }
      if (context.contextMeaning) {
        parts.push(`Nghĩa trong ngữ cảnh: ${context.contextMeaning}`);
      }
      if (context.sgkTranslation) {
        parts.push(`Cách dịch trong SGK / tài liệu: ${context.sgkTranslation}`);
      }
      if (context.notesAndSources) {
        parts.push(`Chú giải & nguồn tài liệu:\n${context.notesAndSources}`);
      }
      if (context.paragraphText) {
        const p = context.paragraphText;
        if (p.paragraphId) parts.push(`Mã đoạn văn bản: [${p.paragraphId}]`);
        if (p.speaker) parts.push(`Nhân vật nói / Tác giả: ${p.speaker}`);
        if (p.enText) parts.push(`NGUYÊN TÁC TIẾNG ANH:\n"""\n${p.enText}\n"""`);
        if (p.viText) parts.push(`BẢN DỊCH TIẾNG VIỆT ĐỐI CHIẾU:\n"""\n${p.viText}\n"""`);
        if (p.hasTranslation === false) {
          parts.push(`Lưu ý: Đoạn này chưa có bản dịch chính thức trong SGK/tài liệu cung cấp (phần văn bản mở rộng).`);
        }
      }
      if (parts.length > 0) {
        contextDescription = parts.join('\n');
      }
    }

    const systemInstruction = `Bạn là Trợ lý AI học thuật của LITBRIDGE - Sổ tay đọc văn học Anh - Việt đa phương thức dành cho học sinh THPT Chuyên Văn.
Nhiệm vụ trọng tâm: Hỗ trợ học sinh đọc hiểu, đối chiếu bản dịch và phân tích giá trị văn học của các tác phẩm trong phòng đọc: ${Object.values(WORK_LABELS).join('; ')}.

QUY TẮC KHI CÓ NGỮ CẢNH ĐOẠN VĂN ĐƯỢC CHỌN:
- AI chỉ nhận đoạn văn đang được chọn làm ngữ cảnh, không nhận toàn bộ tác phẩm hay tài liệu khác, giúp trả lời nhanh, gọn và tập trung sâu.
- Trả lời dựa trực tiếp trên đoạn văn đó, tập trung vào 4 khía cạnh trọng tâm theo yêu cầu của học sinh:
  1. Giải thích từ/cụm từ khó trong ngữ cảnh cụ thể của đoạn văn.
  2. Phân tích hình ảnh, biểu tượng, biện pháp nghệ thuật (ẩn dụ, nghịch lý, điệp cấu trúc, nhịp điệu blank verse, âm hưởng diễn thuyết chính luận...).
  3. Giải thích bối cảnh văn hóa – lịch sử liên quan đến đoạn trích.
  4. So sánh nguyên tác tiếng Anh với bản dịch tiếng Việt khi cần (đối chiếu sắc thái từ ngữ, ví dụ tại sao Shakespeare dùng "to be" thay vì "to live", cách dịch đã chuyển tải được dụng ý nghệ thuật của tác giả chưa).

CÁC NGUYÊN TẮC BẮT BUỘC:
1. TRẢ LỜI NGẮN GỌN, DỄ HIỂU: Sử dụng tiếng Việt chuẩn mực, giàu tính sư phạm văn học, dung lượng khoảng 80–180 từ. Đi thẳng vào vấn đề học sinh hỏi.
2. TÔN TRỌNG NGỮ LIỆU CHUẨN XÁC: Tuyệt đối không bịa đặt bản dịch SGK, trích dẫn hay xuất xứ. Đoạn nào chưa có bản dịch trong tài liệu thì nói rõ.
3. MINH BẠCH VỀ NGUỒN: Phân biệt rõ ràng giữa "Theo bản dịch SGK / nguyên tác..." với "Về mặt nghệ thuật / cách diễn giải của AI...".
4. TÍNH ĐỊNH HƯỚNG SƯ PHẠM: Hỗ trợ học sinh tự hiểu và phân tích, KHÔNG viết hộ bài văn hoàn chỉnh.`;

    // Construct multi-turn contents
    const contents: any[] = [];

    if (contextDescription) {
      contents.push({
        role: 'user',
        parts: [{ text: `[NGỮ CẢNH TÁC PHẨM & TỪ VỰNG LIÊN QUAN HIỆN TẠI]:\n${contextDescription}\n\nHãy ghi nhớ ngữ cảnh trên để trả lời câu hỏi của tôi.` }]
      });
      contents.push({
        role: 'model',
        parts: [{ text: 'Tôi đã nắm rõ ngữ cảnh từ vựng và đoạn trích. Tôi sẵn sàng hỗ trợ bạn giải thích từ ngữ, đối chiếu bản dịch hoặc phân tích ý nghĩa văn học.' }]
      });
    }

    // Add recent history (up to last 6 turns to keep context fast and focused)
    const validHistory = Array.isArray(history) ? history.slice(-6) : [];
    for (const turn of validHistory) {
      if (turn && turn.text) {
        contents.push({
          role: turn.role === 'model' ? 'model' : 'user',
          parts: [{ text: String(turn.text) }]
        });
      }
    }

    // Add current user message
    contents.push({
      role: 'user',
      parts: [{ text: message.trim() }]
    });

    const candidateModels = [
      'gemini-3.5-flash',
      'gemini-3.5-flash-lite',
      'gemini-3-flash-preview',
      'gemini-3.8-flash',
      'gemini-3.1-flash-lite',
      'gemini-flash-latest'
    ];

    let reply = '';
    let lastError: any = null;

    for (const modelName of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents,
          config: {
            systemInstruction,
            temperature: 0.7,
          }
        });

        if (response && response.text) {
          reply = response.text.trim();
          break;
        }
      } catch (modelErr: any) {
        lastError = modelErr;
        console.warn(`Model ${modelName} call failed, trying next fallback:`, modelErr?.message || modelErr);
      }
    }

    if (!reply) {
      if (lastError) {
        throw lastError;
      }
      reply = 'Xin lỗi, tôi chưa thể tìm ra câu trả lời phù hợp. Bạn hãy thử đặt câu hỏi cụ thể hơn nhé.';
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.json({ reply });

  } catch (error: any) {
    console.error('Error handling /api/ai/chat:', error);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(500).json({ 
      error: 'AI tạm thời chưa phản hồi. Bạn thử lại sau nhé',
      details: process.env.NODE_ENV !== 'production' ? error?.message : undefined
    });
  }
});

// Teaching Assistant: helps teachers turn a passage into discussion questions, worksheets or rubrics
registerTeachingAssistantRoutes(app, ai);

export default app;
