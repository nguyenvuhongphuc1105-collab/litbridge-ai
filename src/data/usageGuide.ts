// Nội dung "Hướng dẫn sử dụng LitBridge" trên trang chủ
// (theo tài liệu "LitBridge – Nội dung cần bổ sung, cập nhật", mục III và IV).

export type GuideId = 'read' | 'ai' | 'practice';
export type GuideAudience = 'van' | 'anh' | 'thpt' | 'giaovien';

export const GUIDE_AUDIENCES: { id: GuideAudience; label: string }[] = [
  { id: 'van', label: 'Học sinh chuyên Văn' },
  { id: 'anh', label: 'Học sinh chuyên Anh' },
  { id: 'thpt', label: 'Học sinh THPT' },
  { id: 'giaovien', label: 'Giáo viên Ngữ văn' },
];

export interface GuideStep {
  title: string;
  text?: string;
  bullets?: string[];
  after?: string; // đoạn ghi chú sau danh sách
}

export interface GuideCard {
  id: GuideId;
  label: string;
  title: string;
  summary: string;
  meta: string;
  heading: string;
}

export const GUIDE_INTRO = {
  kicker: 'Hướng dẫn sử dụng LitBridge',
  title: 'Bắt đầu hành trình cùng LitBridge',
  subtitle: 'Khám phá những cách học phù hợp với bạn.',
  tagline: 'Đọc sâu hơn, hiểu nhiều hơn, khám phá theo cách của riêng bạn.',
  closing: 'Một văn bản, nhiều cách khám phá. Một công cụ, nhiều mục tiêu học tập.',
};

export const GUIDE_CARDS: GuideCard[] = [
  {
    id: 'read',
    label: 'Hướng dẫn 01',
    title: 'Đọc & Khám phá',
    summary: 'Tìm hiểu tác phẩm, đối chiếu song ngữ và khai thác chú giải.',
    meta: '5 bước đọc hiệu quả',
    heading: '01. Đọc và khám phá tác phẩm',
  },
  {
    id: 'ai',
    label: 'Hướng dẫn 02',
    title: 'Hỏi đáp cùng AI',
    summary: 'Giải đáp thắc mắc, phân tích chuyên sâu và khám phá những góc nhìn mới.',
    meta: 'Hướng dẫn đặt câu hỏi',
    heading: '02. Khám phá tác phẩm cùng Trợ lý AI',
  },
  {
    id: 'practice',
    label: 'Hướng dẫn 03',
    title: 'Thực hành & Giảng dạy',
    summary: 'Tự tạo bài tập, phiếu học tập và hoạt động đọc hiểu theo nhu cầu.',
    meta: 'Dành cho học sinh và giáo viên',
    heading: '03. Học tập và giảng dạy cùng Trợ lý thực hành',
  },
];

// 01. Đọc và khám phá tác phẩm
export const READ_STEPS: GuideStep[] = [
  {
    title: 'Bước 1. Tìm hiểu trước khi đọc',
    text: 'Khám phá những thông tin về tác giả, hoàn cảnh sáng tác, đặc trưng thể loại và bối cảnh văn hóa – lịch sử trong mục Tổng quan tác phẩm.',
  },
  {
    title: 'Bước 2. Lựa chọn chế độ đọc',
    bullets: [
      'Song ngữ: Đọc và đối chiếu hai văn bản Anh – Việt.',
      'Tiếng Việt: Tập trung vào nội dung và mạch cảm xúc của tác phẩm.',
      'Tiếng Anh: Khám phá cách sử dụng ngôn ngữ trong văn bản tiếng Anh.',
    ],
    after: 'Bạn không nhất thiết phải hiểu toàn bộ văn bản tiếng Anh mới có thể tìm hiểu nguyên tác. Hãy bắt đầu từ bản dịch và lựa chọn những chi tiết khiến bạn tò mò.',
  },
  {
    title: 'Bước 3. Khai thác chú giải',
    text: 'Nhấn vào những từ ngữ được gạch chân để tìm hiểu nghĩa trong ngữ cảnh, cách dịch và những sắc thái ngôn ngữ đáng chú ý. Bạn cũng có thể nghe phát âm hoặc lưu mục từ vào sổ tay cá nhân.',
  },
  {
    title: 'Bước 4. Đối chiếu và suy ngẫm',
    text: 'Khi đặt hai văn bản cạnh nhau, hãy thử tự đặt câu hỏi:',
    bullets: [
      'Cách diễn đạt trong hai văn bản có gì khác nhau?',
      'Bản dịch đã giữ lại những sắc thái nào của nguyên tác?',
      'Việc đọc nguyên tác có đem đến cho bạn cách hiểu mới về tác phẩm không?',
      'Chi tiết này có ý nghĩa gì đối với việc phân tích tác phẩm?',
    ],
  },
  {
    title: 'Bước 5. Ghi lại những phát hiện của bạn',
    text: 'Lưu những từ ngữ, dẫn chứng, đoạn văn yêu thích và ghi lại suy nghĩ của mình trong sổ tay cá nhân. Đừng quên thực hiện các bài luyện tập để củng cố kiến thức sau khi đọc.',
  },
];

// 02. Khám phá tác phẩm cùng Trợ lý AI
export const AI_GUIDE = {
  intro: 'Trợ lý AI là công cụ đồng hành cùng bạn trong quá trình đọc, đối chiếu và phân tích tác phẩm. Bạn có thể đặt câu hỏi bất cứ khi nào gặp một chi tiết chưa hiểu rõ hoặc muốn khám phá thêm một góc nhìn mới.',
  topicsTitle: 'Bạn có thể hỏi AI về những gì?',
  topics: [
    {
      title: 'Tìm hiểu ngôn ngữ',
      questions: [
        'Từ này mang nghĩa gì trong ngữ cảnh tác phẩm?',
        'Cách sử dụng từ này có gì khác so với tiếng Anh hiện đại?',
      ],
    },
    {
      title: 'Đối chiếu dịch thuật',
      questions: [
        'Cách diễn đạt trong nguyên tác và bản dịch khác nhau như thế nào?',
        'Những sắc thái nào của nguyên tác chưa được thể hiện đầy đủ trong bản dịch?',
      ],
    },
    {
      title: 'Phân tích văn học',
      questions: [
        'Chi tiết này góp phần thể hiện tâm lí nhân vật như thế nào?',
        'Việc sử dụng hình ảnh hoặc biện pháp tu từ này có tác dụng gì?',
        'Có những cách lí giải nào khác về đoạn trích?',
      ],
    },
    {
      title: 'Mở rộng kiến thức',
      questions: [
        'Bối cảnh văn hóa – lịch sử ảnh hưởng như thế nào đến tác phẩm?',
        'Có thể liên hệ chi tiết này với những tác phẩm nào khác?',
      ],
    },
    {
      title: 'Trao đổi và phản biện',
      questions: [
        'Hãy nhận xét cách hiểu của tôi và chỉ ra những điểm cần bổ sung.',
        'Hãy đặt câu hỏi phản biện để tôi tự phát triển lập luận.',
        'Hãy gợi ý dẫn chứng thay vì viết sẵn bài phân tích.',
      ],
    },
  ],
  howTitle: 'Làm thế nào để đặt câu hỏi hiệu quả?',
  how: 'Hãy cung cấp cho AI tên tác phẩm, chi tiết cần tìm hiểu và mục đích của câu hỏi. Bạn càng nêu rõ vấn đề, câu trả lời càng có khả năng sát với nhu cầu của mình.',
  notesTitle: 'Một vài lưu ý khi sử dụng AI',
  notes: [
    'Hãy đọc văn bản và hình thành cách hiểu ban đầu trước khi hỏi AI.',
    'Yêu cầu AI giải thích dựa trên dẫn chứng cụ thể.',
    'Kiểm tra lại những thông tin, trích dẫn và nguồn tài liệu được cung cấp.',
    'Sử dụng câu trả lời như một nguồn tham khảo, không phải đáp án duy nhất.',
  ],
  motto: 'Hãy để AI mở rộng cách bạn suy nghĩ, thay vì suy nghĩ thay bạn.',
};

// Câu lệnh mẫu hỏi Trợ lý AI. Câu của học sinh chuyên Văn lấy từ tài liệu; ba câu còn lại là bản soạn thêm, chờ nhóm duyệt.
export const AI_PROMPTS: Record<GuideAudience, string> = {
  van: 'Em đang tìm hiểu nghệ thuật xây dựng lời độc thoại trong Hamlet. Hãy phân tích sự đối lập giữa suffer và take arms, đối chiếu với bản dịch trong SGK và gợi ý những câu hỏi để em tự lí giải tâm lí nhân vật.',
  anh: 'Em đang học diễn văn I Have a Dream. Hãy giải thích nghĩa của cụm “a bad check” trong ngữ cảnh bài diễn văn, so sánh với cách dịch trong SGK và cho em hai ví dụ dùng cụm từ này trong tiếng Anh hiện đại.',
  thpt: 'Em mới bắt đầu đọc nguyên tác tiếng Anh. Hãy giúp em đọc một đoạn trong Trên xuồng cứu nạn: tóm tắt ý chính bằng tiếng Việt, chọn ba từ tiếng Anh quan trọng nhất và giải thích vì sao chúng quan trọng.',
  giaovien: 'Tôi chuẩn bị dạy đoạn trích Trở về cho học sinh lớp 12. Hãy gợi ý ba câu hỏi thảo luận về hình ảnh bộ xương cá và giấc mơ về những con sư tử ở cuối truyện, kèm dẫn chứng từ nguyên tác và bản dịch.',
};

// 03. Học tập và giảng dạy cùng Trợ lý thực hành
export const PRACTICE_GUIDE = {
  intro: 'Không phải ai cũng có cùng mục tiêu khi đọc một tác phẩm. Trợ lý thực hành giúp bạn xây dựng những bài tập và hoạt động học tập phù hợp với nhu cầu của mình.',
  stepsTitle: 'Cách tạo bài tập',
  steps: [
    { title: 'Bước 1. Chọn ngữ liệu', text: 'Lựa chọn tác phẩm, đoạn trích hoặc cung cấp văn bản mà bạn muốn khai thác.' },
    { title: 'Bước 2. Xác định mục tiêu', text: 'Bạn muốn luyện tập từ vựng, đối chiếu dịch thuật, phân tích văn học, củng cố kiến thức hay chuẩn bị bài giảng?' },
    { title: 'Bước 3. Đưa ra yêu cầu', text: 'Nêu rõ đối tượng sử dụng, dạng bài tập, số lượng câu hỏi, mức độ khó và những nội dung cần tập trung.' },
    { title: 'Bước 4. Kiểm tra và sử dụng', text: 'Đọc lại bài tập được tạo, điều chỉnh những nội dung chưa phù hợp và bắt đầu luyện tập hoặc sử dụng trong giảng dạy.' },
  ] as GuideStep[],
  students: {
    title: 'Dành cho học sinh',
    lead: 'Bạn có thể tự tạo bài tập phù hợp với mục tiêu học tập của mình:',
    items: [
      'Ôn tập từ vựng và thuật ngữ văn học.',
      'Luyện đọc hiểu và đối chiếu Anh – Việt.',
      'Phân tích các chi tiết nghệ thuật.',
      'Luyện viết đoạn văn nghị luận.',
      'Tự kiểm tra kiến thức sau khi đọc.',
      'Luyện tập tư duy phản biện.',
    ],
  },
  teachers: {
    title: 'Dành cho giáo viên Ngữ văn',
    lead: 'Thầy cô có thể sử dụng Trợ lý thực hành để tham khảo và xây dựng học liệu phục vụ quá trình giảng dạy:',
    items: [
      'Thiết kế hệ thống câu hỏi đọc hiểu.',
      'Xây dựng phiếu học tập.',
      'Gợi ý hoạt động khởi động, khám phá và vận dụng.',
      'Thiết kế nhiệm vụ đối chiếu nguyên tác – bản dịch.',
      'Xây dựng câu hỏi thảo luận và phản biện.',
      'Phân hóa nhiệm vụ theo năng lực học sinh.',
      'Gợi ý đáp án và tiêu chí đánh giá.',
      'Tham khảo ý tưởng tổ chức bài giảng.',
    ],
    note: 'Thầy cô nên kiểm tra và điều chỉnh học liệu do AI tạo ra dựa trên mục tiêu bài học, yêu cầu cần đạt của chương trình và đặc điểm của từng lớp.',
  },
};

// Câu lệnh mẫu cho Trợ lý thực hành. Câu của học sinh chuyên Văn, chuyên Anh và giáo viên lấy từ tài liệu; câu của học sinh THPT là bản soạn thêm, chờ nhóm duyệt.
export const PRACTICE_PROMPTS: Record<GuideAudience, string> = {
  van: 'Tạo 5 câu hỏi tự luận về nghệ thuật xây dựng lời độc thoại trong Hamlet, tập trung vào đối chiếu nguyên tác và bản dịch. Các câu hỏi cần yêu cầu sử dụng dẫn chứng và có gợi ý trả lời.',
  anh: 'Tạo 10 câu hỏi về từ vựng trong ngữ cảnh và sự khác biệt về sắc thái biểu đạt giữa hai văn bản Anh – Việt.',
  thpt: 'Tạo 5 câu hỏi trắc nghiệm giúp em tự kiểm tra sau khi đọc đoạn trích Trí thông minh nhân tạo. Mỗi câu có bốn phương án, đáp án đúng và lời giải thích ngắn bằng tiếng Việt.',
  giaovien: 'Thiết kế một hoạt động đọc hiểu trong 15 phút dành cho học sinh chuyên Văn lớp 11 khi học đoạn trích Hamlet. Tập trung vào sự khác biệt giữa nguyên tác và bản dịch, bao gồm mục tiêu, nhiệm vụ nhóm, câu hỏi thảo luận và gợi ý đánh giá sản phẩm của học sinh.',
};
