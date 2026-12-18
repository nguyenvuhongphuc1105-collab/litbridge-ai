// Bài tập (quiz) và Không gian gợi mở (suy ngẫm) cho ba tác phẩm cập nhật sau,
// theo cấu trúc của Hamlet, I Have a Dream và Trên xuồng cứu nạn: 5 câu bài tập (3 nhóm năng lực,
// 3 dạng câu) và 2 đề suy ngẫm mỗi tác phẩm.
// Căn cứ: bảng từ vựng và chú giải của từng tác phẩm; riêng Trí thông minh nhân tạo có thêm văn bản song ngữ.
// Đời muối và Trở về chưa có văn bản song ngữ, nên câu hỏi chỉ dựa vào bảng từ và đề suy ngẫm không trích dẫn văn bản.
// Bản soạn — cần giáo viên rà soát trước khi dùng chính thức.
import { QuizQuestion, ReflectionPrompt } from '../types';

const CONTEXT = { category: 'context_meaning', categoryLabel: 'Hiểu từ trong ngữ cảnh' } as const;
const CONTRAST = { category: 'translation_contrast', categoryLabel: 'Đối chiếu Anh – Việt' } as const;
const LITERARY = { category: 'literary_analysis', categoryLabel: 'Phân tích văn học & hình tượng' } as const;

// ───────────────────────── Đời muối ─────────────────────────

export const MUOI_QUIZ: QuizQuestion[] = [
  {
    id: 'MQ-01',
    workId: 'muoi',
    ...LITERARY,
    questionType: 'single_choice',
    prompt: 'Thuật ngữ bổ trợ "analogy" (phép so sánh tương đồng) giúp người đọc nhận ra phép so sánh nào trong lập luận của Đời muối?',
    options: [
      'Hạt muối được ví như viên ngọc trong kho báu của một vị vua.',
      'Nỗi lo lệ thuộc muối Pháp được soi qua nỗi lo lệ thuộc dầu nhập khẩu ngày nay.',
      'Con sói hoang được so sánh với người lính canh gác biên giới.',
      'Mỏ muối dưới lòng đất được ví như một cung điện bằng pha lê.',
    ],
    correctAnswer: 1,
    rationale: 'Mục 3 (analogy) ghi: nỗi lo lệ thuộc muối Pháp được soi qua nỗi lo lệ thuộc dầu nhập khẩu. Mục 58 (dependence) cũng nối trường hợp nước Anh cần muối Pháp với nhu cầu dầu nhập ngày nay. Lưu ý: bản SGK ở đoạn 9 dùng “đầu tư nước ngoài”, khác “foreign oil” trong nguyên tác (xem MUOI-P09).',
    relatedWordId: 'MUOI-3',
  },
  {
    id: 'MQ-02',
    workId: 'muoi',
    ...CONTRAST,
    questionType: 'single_choice',
    prompt: 'Bảng từ nhận xét gì về cách bản Việt chuyển dịch từ "cattle"?',
    options: [
      'Bản Việt bỏ qua từ này vì tiếng Việt không có từ tương đương.',
      'Bản Việt giữ nguyên từ tiếng Anh trong ngoặc kép.',
      'Bản Việt dùng từ có nghĩa rộng hơn, trong khi đối tượng cụ thể là đàn bò đã thuần hóa.',
      'Bản Việt dịch thành "đàn ngựa hoang" cho phù hợp bối cảnh.',
    ],
    correctAnswer: 2,
    rationale: 'Mục 19 (cattle – gia súc thuộc họ bò): "Bản Việt dùng từ rộng hơn; đối tượng cụ thể là đàn bò đã thuần hóa."',
    relatedWordId: 'MUOI-19',
  },
  {
    id: 'MQ-03',
    workId: 'muoi',
    ...CONTEXT,
    questionType: 'tap_to_match',
    prompt: 'Hãy ghép các từ tiếng Anh trong Đời muối với nghĩa trong ngữ cảnh tương ứng:',
    matchingPairs: [
      { id: 'mm1', left: 'domesticate', right: 'biến loài hoang dã thành vật nuôi qua nhiều thế hệ' },
      { id: 'mm2', left: 'monopoly', right: 'quyền kiểm soát của nhà nước đối với ngành muối' },
      { id: 'mm3', left: 'stockpile', right: 'lái buôn gom muối để dành với số lượng lớn' },
      { id: 'mm4', left: 'mirage', right: 'nghĩa hình tượng: cuộc chạy theo của cải như chạy theo một ảo ảnh' },
    ],
    rationale: 'Căn cứ các mục 12 (domesticate), 45 (monopoly), 30 (stockpile) và 80 (mirage) trong bảng 82 mục từ của Đời muối.',
  },
  {
    id: 'MQ-04',
    workId: 'muoi',
    ...CONTEXT,
    questionType: 'fill_blank',
    prompt: 'Nhà nước đánh thuế muối để có kinh phí cho chiến tranh. Cụm từ tiếng Anh diễn tả việc "huy động tiền" này là ___.',
    options: ['fight over', 'raise money', 'point out', 'consist of'],
    correctAnswer: 1,
    rationale: 'Mục 63 (raise money – huy động tiền): nhà nước thu thuế muối để có kinh phí chiến tranh. Các cụm còn lại có nghĩa tranh giành (64), chỉ ra (62) và bao gồm (65).',
    relatedWordId: 'MUOI-63',
  },
  {
    id: 'MQ-05',
    workId: 'muoi',
    ...CONTRAST,
    questionType: 'single_choice',
    prompt: 'Từ đa nghĩa "bed" xuất hiện trong cụm "lake beds". Ở đây từ này cần được hiểu và dịch là gì?',
    options: ['chiếc giường', 'đáy, nền đáy của hồ', 'luống hoa ven hồ', 'lớp chăn đệm'],
    correctAnswer: 1,
    rationale: 'Mục 72 (bed – đáy) thuộc nhóm từ đa nghĩa và khó dịch: trong "lake beds", từ này chỉ nền đáy của hồ, nơi muối kết lại khi nước mất đi (xem thêm mục 26 crust).',
    relatedWordId: 'MUOI-72',
  },
];

export const MUOI_REFLECTIONS: ReflectionPrompt[] = [
  {
    id: 'MR-01',
    title: 'Từ hạt muối đến của cải và quyền lực',
    question: 'Bảng từ của Đời muối cho thấy muối gắn với thương mại (commerce), độc quyền nhà nước (monopoly), đế chế (empire) và cả cách mạng (revolution). Vì sao một thứ quen thuộc như muối lại có thể chi phối lịch sử kinh tế và chính trị đến vậy?',
    guidingHints: [
      'Xem các mục 44 commodity, 45 monopoly, 46 public works và 63 raise money: muối trở thành hàng hóa, nguồn thu thuế và động lực xây dựng hạ tầng như thế nào?',
      'Đối chiếu các mục 49 alliance, 50 empire, 51 revolution và 82 provoke: nhu cầu và tranh chấp về muối dẫn đến những hệ quả chính trị nào?',
      'Thuật ngữ bổ trợ "contrast" (mục 1) gợi ý một nghịch lí: muối có khắp nơi nhưng từng quý đến mức gây xung đột. Nghịch lí ấy nói gì về cách con người định giá một vật?',
    ],
    literaryEvidence: {
      analysisNote: 'Theo bảng từ, lập luận toàn bài dựa trên sự tương phản: muối có khắp nơi nhưng từng quý đến mức gây xung đột (mục 1 contrast).',
    },
  },
  {
    id: 'MR-02',
    title: 'Của cải: bền vững hay ảo ảnh?',
    question: 'Cuối bài, phạm vi chuyển từ cuộc tìm kiếm muối sang mưu cầu của cải và khép lại bằng hình ảnh "ảo ảnh" (mirage). Theo bạn, giá trị mà con người gán cho một vật có cố định không? Hãy liên hệ với một thứ được coi là quý giá trong đời sống hôm nay.',
    guidingHints: [
      'Xem các mục 74 ephemeral, 75 durable và 77 deem: giá trị trao đổi có thể biến động dù kim loại vẫn còn nguyên, và giá trị một vật phụ thuộc vào thời đại.',
      'Đối chiếu các mục 78 quest, 79 vain và 80 mirage: những từ này tạo sắc thái gì cho nhận xét về việc theo đuổi giàu sang?',
      'Mục 3 analogy và 58 dependence nối nỗi lo lệ thuộc muối Pháp với lệ thuộc dầu nhập ngày nay. Hãy tìm một ví dụ tương tự trong thời đại của bạn.',
      'Gợi ý bài làm: chọn một tài nguyên hoặc hàng hoá hiện nay, giải thích vì sao giá trị của nó biến đổi theo thời đại.',
    ],
    literaryEvidence: {
      analysisNote: 'Hình ảnh kết bài đặt câu hỏi về tính bền vững của của cải (mục 80 mirage); sắc thái phủ định đến từ nhận xét về việc theo đuổi giàu sang (mục 79 vain).',
    },
  },
];

// ───────────────────────── Trở về ─────────────────────────

export const TROVE_QUIZ: QuizQuestion[] = [
  {
    id: 'TQ-01',
    workId: 'trove',
    ...LITERARY,
    questionType: 'single_choice',
    prompt: 'Ở đoạn kết, du khách khen vẻ đẹp của bộ xương nhưng hiểu nhầm nó thuộc loài nào. Bảng từ gọi tên nét nghệ thuật này là gì?',
    options: [
      'dialogue – đối thoại giữa hai ông cháu',
      'irony – sự trớ trêu: du khách khen dáng chiếc đuôi nhưng tưởng đó là cá mập',
      'repetition – phép lặp',
      'understatement – lối nói giảm',
    ],
    correctAnswer: 1,
    rationale: 'Mục 2 (irony) ghi: du khách khen vẻ đẹp của bộ xương nhưng hiểu nhầm nó thuộc loài nào. Mục 33 (shark) và 70 (garbage) bổ sung: lời giải thích về cá mập khiến khách hiểu lầm, và bộ xương bị nhìn như đồ bỏ đi.',
    relatedWordId: 'TROVE-2',
    relatedParagraphId: 'TROVE-P16',
  },
  {
    id: 'TQ-02',
    workId: 'trove',
    ...CONTRAST,
    questionType: 'single_choice',
    prompt: 'Ngư dân báo kết quả đo bộ xương cá là "18 feet". Khi chuyển sang đơn vị quen thuộc với người đọc Việt, con số này xấp xỉ bao nhiêu?',
    options: ['khoảng 1,8 m', 'khoảng 5,49 m', 'khoảng 18 m', 'khoảng 54,9 m'],
    correctAnswer: 1,
    rationale: 'Mục 48 (foot – đơn vị chiều dài): dạng số nhiều feet trong lời báo kết quả đo cá; 18 feet xấp xỉ 5,49 m.',
    relatedWordId: 'TROVE-48',
  },
  {
    id: 'TQ-03',
    workId: 'trove',
    ...CONTRAST,
    questionType: 'tap_to_match',
    prompt: 'Hãy ghép các từ chỉ con thuyền và công việc đi biển trong Trở về với nghĩa tiếng Việt tương ứng:',
    matchingPairs: [
      { id: 'tm1', left: 'skiff', right: 'thuyền nhỏ, nhẹ' },
      { id: 'tm2', left: 'mast', right: 'cột buồm' },
      { id: 'tm3', left: 'stern', right: 'đuôi tàu' },
      { id: 'tm4', left: 'furl', right: 'cuộn gọn (cánh buồm)' },
    ],
    rationale: 'Căn cứ các mục 9 (skiff), 10 (mast), 13 (stern) và 12 (furl) trong bảng 83 mục từ của Trở về.',
  },
  {
    id: 'TQ-04',
    workId: 'trove',
    ...CONTEXT,
    questionType: 'single_choice',
    prompt: 'Khi cậu bé hỏi ông đã phải chịu đựng đến mức nào, ông lão chỉ đáp "Plenty". Theo bảng từ, câu trả lời một từ ấy cho thấy điều gì?',
    options: [
      'Ông lão không nghe rõ câu hỏi nên trả lời qua loa.',
      'Ông lão muốn khoe số cá đã bắt được.',
      'Câu trả lời ngắn, tiết chế (lối nói giảm), hàm chứa nỗi đau sau chuyến đi.',
      'Ông lão giận cậu bé vì đã làm phiền giấc ngủ.',
    ],
    correctAnswer: 2,
    rationale: 'Mục 83 (plenty): câu trả lời chỉ một từ của ông gói lại mức độ đau đớn sau chuyến đi. Mục 7 (understatement): ông lão trả lời rất ngắn khi cậu bé hỏi về nỗi đau ông đã chịu. Đây là một cách phân tích hợp lí, không phải cách duy nhất.',
    relatedWordId: 'TROVE-83',
    relatedParagraphId: 'TROVE-P14',
  },
  {
    id: 'TQ-05',
    workId: 'trove',
    ...CONTEXT,
    questionType: 'fill_blank',
    prompt: 'Cậu bé nhắn ông phải chóng khỏe để còn đi câu và dạy cậu. Cụm từ tiếng Anh chỉ việc "bình phục" là ___.',
    options: ['lie down', 'sit up', 'get well', 'roll up'],
    correctAnswer: 2,
    rationale: 'Mục 53 (get well – bình phục): lời cậu nhắn ông phải chóng khỏe. Các cụm còn lại có nghĩa nằm xuống nghỉ (52), ngồi dậy (56) và xắn lên (55).',
    relatedWordId: 'TROVE-53',
    relatedParagraphId: 'TROVE-P14',
  },
];

export const TROVE_REFLECTIONS: ReflectionPrompt[] = [
  {
    id: 'TR-01',
    title: 'Thua cuộc hay không bị đánh bại?',
    question: 'Ông lão thừa nhận mình đã thua, còn Manolin phân biệt con cá với điều xảy ra sau đó. Theo bạn, sau chuyến biển ông lão thất bại hay chiến thắng? Bộ xương cá còn lại mang ý nghĩa gì?',
    guidingHints: [
      'Xem mục 63 beat và 81 afterwards: sự chú ý chuyển từ con cá sang điều xảy ra sau khi bắt được cá.',
      'Đối chiếu các mục 22 skeleton, 14 backbone, 29 tail và 48 foot: ngư dân đo bộ xương và nhận ra kích thước khác thường của con cá (18 feet, khoảng 5,49 m).',
      'Mục 6 repetition: lời nhắc lại chuyện bị đánh bại cho thấy ông lão vẫn bị ám ảnh. Điều đó nói gì về tâm trạng của ông?',
      'Hãy phân biệt mất mát vật chất với sức mạnh tinh thần. Dẫn chứng gợi ý ở đoạn TROVE-P14: ông lão nói mình bị đánh bại, còn Manolin phân biệt con cá với chuyện xảy ra sau đó.',
    ],
    literaryEvidence: {
      en: '“They beat me, Manolin,” he said. “They truly beat me.” “He didn’t beat you. Not the fish.” “No. Truly. It was afterwards.”',
      vi: '“Chúng đã đánh bại ông, Ma-nô-lin (Manolin) ạ”, lão nói. “Chúng thật sự đánh bại ông.” “Nó không đánh bại được ông. Không phải là con cá ấy.” “Không. Thật đấy. Là lúc sau đó ấy.”',
      analysisNote: 'Bộ xương vừa là bằng chứng về kích thước thật của con cá (mục 14, 22), vừa là dấu vết của những gì ông lão đã mất sau chuyến đi. Lời Manolin tách con cá khỏi điều xảy ra sau đó.',
    },
  },
  {
    id: 'TR-02',
    title: 'Giấc mơ sư tử giữa những cái nhìn hời hợt',
    question: 'Đoạn trích khép lại bằng hai hình ảnh đặt cạnh nhau: du khách nhìn bộ xương ở bến cảng và hiểu nhầm nó thuộc loài nào, còn ông lão chìm vào giấc ngủ, mơ về những con sư tử. Hai hình ảnh này gợi cho bạn suy nghĩ gì về giá trị thật của con người và những nỗ lực không ai nhìn thấy?',
    guidingHints: [
      'Xem các mục 2 irony, 33 shark và 70 garbage: vì sao vẻ ngoài của bộ xương khiến người ngoài cuộc hiểu sai giá trị của nó?',
      'Các mục 1 symbolism, 4 motif và 82 dream: hình ảnh sư tử trở đi trở lại gợi lại sức sống nào của ông lão?',
      'Chú ý tình cảm của Manolin qua các mục 34 cry, 40 disturb, 42 quietly và 53 get well: giữa những người không hiểu, ai là người thật sự hiểu ông?',
      'Đừng khẳng định du khách cố ý coi thường ông lão; hãy dựa vào đoạn đối thoại về cái đuôi (TROVE-P16) và câu kết (TROVE-P17).',
    ],
    literaryEvidence: {
      en: '“I didn’t know sharks had such handsome, beautifully formed tails.” … The old man was dreaming about the lions.',
      vi: '“Tôi không biết là cá mập lại có bộ đuôi phom dáng đẹp đẽ như vậy.” … Lão đang mơ về những con sư tử.',
      analysisNote: 'Theo bảng từ, giấc mơ sư tử ở đoạn kết gợi lại sức sống của ông lão (mục 1), đặt cạnh cái nhìn của du khách về bộ xương (mục 70).',
    },
  },
];

// ───────────────────────── Trí thông minh nhân tạo ─────────────────────────

export const AI_QUIZ: QuizQuestion[] = [
  {
    id: 'AQ-01',
    workId: 'ai',
    ...LITERARY,
    questionType: 'single_choice',
    prompt: 'Câu kết "Welcome to the future. It\'s metallic and uses lots of batteries. Hopefully, it\'s not angry and it won\'t work out a way to enslave the human race." tạo nên giọng điệu nào?',
    options: [
      'Hoàn toàn bi quan, khẳng định máy móc chắc chắn sẽ nô dịch loài người.',
      'Vừa hài hước vừa cảnh báo: viễn cảnh công nghệ được kéo về những vật dụng quen thuộc như pin, kèm một lời lo ngại mang tính giả định.',
      'Trang trọng, ca ngợi tuyệt đối sức mạnh của máy móc.',
      'Trung tính, chỉ liệt kê đặc điểm kĩ thuật của máy móc.',
    ],
    correctAnswer: 1,
    rationale: 'Mục 206 (welcome to): lời kết dẫn người đọc vào viễn cảnh tương lai bằng giọng điệu vừa hài hước vừa cảnh báo. Mục 50 (battery): chi tiết pin kéo viễn cảnh trừu tượng về vật dụng quen thuộc. Mục 155 (enslave): câu kết mang tính giả định; lời lo ngại là một giả định, không phải dự báo chắc chắn.',
    relatedWordId: 'AI-155',
    relatedParagraphId: 'AI-P08',
  },
  {
    id: 'AQ-02',
    workId: 'ai',
    ...CONTRAST,
    questionType: 'single_choice',
    prompt: '"Before we descend down this rabbit hole…" ở đoạn 3 được bản Việt chuyển thành "Trước khi tìm hiểu kĩ hơn về việc này…". Nhận xét nào đúng?',
    options: [
      'Bản Việt giữ nguyên hình ảnh "hang thỏ" của nguyên tác.',
      'Bản Việt dịch sai ý của câu.',
      'Bản Việt diễn giải trực tiếp nghĩa "đi sâu vào vấn đề phức tạp", không giữ hình ảnh hang thỏ gợi liên tưởng đến Alice.',
      'Câu này không có trong bản Việt.',
    ],
    correctAnswer: 2,
    rationale: 'Mục 113 (descend down this rabbit hole – đi sâu vào vấn đề phức tạp): rabbit hole gợi liên tưởng Alice; bản Việt diễn giải trực tiếp thành "tìm hiểu kĩ hơn về việc này".',
    relatedWordId: 'AI-113',
    relatedParagraphId: 'AI-P03',
  },
  {
    id: 'AQ-03',
    workId: 'ai',
    ...CONTRAST,
    questionType: 'tap_to_match',
    prompt: 'Hãy ghép các thuật ngữ trong nguyên tác với cách dịch trong bản tiếng Việt (SGK):',
    matchingPairs: [
      { id: 'am1', left: 'strong AI', right: 'AI mạnh' },
      { id: 'am2', left: 'collective intelligence', right: 'trí thông minh tổng hợp' },
      { id: 'am3', left: 'brute force', right: 'mang tính thủ công' },
      { id: 'am4', left: 'temporary packages', right: '"phần xác" tạm thời' },
    ],
    rationale: 'Căn cứ các mục 28, 40, 148 và 153. Cách dịch trong SGK khác với thuật ngữ chuyên môn: "collective intelligence" = trí tuệ tập thể; "brute force" = sức mạnh tính toán trực tiếp / vét cạn tuỳ ngữ cảnh, không đồng nghĩa với làm thủ công.',
  },
  {
    id: 'AQ-04',
    workId: 'ai',
    ...CONTEXT,
    questionType: 'single_choice',
    prompt: 'Ở đoạn 3, "Weak AI" là trí thông minh "intended to supplement rather than exceed human intelligence". Cặp từ supplement – exceed cho biết điều gì?',
    options: [
      'AI yếu bổ trợ cho trí tuệ con người chứ không vượt lên trên trí tuệ ấy.',
      'AI yếu xử lí nhanh hơn nhưng kém chính xác hơn con người.',
      'AI yếu là phiên bản bị lỗi của AI mạnh.',
      'AI yếu chỉ được dùng trong lĩnh vực quân sự.',
    ],
    correctAnswer: 0,
    rationale: 'Mục 133 (supplement): bổ trợ cho cái đã có, không phải thay thế. Mục 134 (exceed): vượt một mức chuẩn, đối lập với supplement trong câu. Mục 29 (weak AI) lưu ý: weak nói về phạm vi năng lực, không nhất thiết nói về tốc độ hay chất lượng. Đây là cách phân loại theo văn bản, không phải định nghĩa duy nhất về AI hiện nay.',
    relatedWordId: 'AI-133',
    relatedParagraphId: 'AI-P03',
  },
  {
    id: 'AQ-05',
    workId: 'ai',
    ...CONTEXT,
    questionType: 'fill_blank',
    prompt: 'Điền từ còn thiếu vào câu mở đầu: "In 1956, an American computer scientist named John McCarthy ___ the term \'Artificial Intelligence\' (AI)."',
    options: ['coined', 'envisaged', 'emulated', 'exceeded'],
    correctAnswer: 0,
    rationale: 'Mục 111 (coin a term – đặt ra thuật ngữ): coin ở đây là sáng tạo cách gọi mới, không phải đúc tiền. Bản Việt: "đã đặt ra thuật ngữ trí thông minh nhân tạo". Chú thích lịch sử: cụm từ xuất hiện trong đề xuất Dartmouth năm 1955, còn hội thảo diễn ra năm 1956; bản trích giữ mốc năm của văn bản.',
    relatedWordId: 'AI-111',
    relatedParagraphId: 'AI-P01',
  },
];

export const AI_REFLECTIONS: ReflectionPrompt[] = [
  {
    id: 'AR-01',
    title: 'Não người: một cỗ máy hay "nhiều hơn thế"?',
    question: 'Đoạn 7 đặt câu hỏi: não người về cơ bản chỉ là một cỗ máy, hay còn chứa đựng nhiều thứ hơn thế? Theo bạn, điều gì làm nên phần "nhiều hơn thế" ở con người, và vì sao câu hỏi này quan trọng khi bàn về tương lai của AI?',
    guidingHints: [
      'Đối chiếu "a bunch of wiring" với cách dịch "đống dây đợ" (mục 44): hình ảnh não như hệ thống mạch điện gợi cách nhìn nào về con người?',
      'Chú ý cấu trúc giả định "If the human brain is simply a collection of atoms…" và cụm "on the cusp of" (mục 127): tác giả khẳng định hay chỉ nêu một khả năng?',
      'Liên hệ ý kiến của Bill Calvin ở đoạn 4: não người "buggy" (mục 142) và máy có thể thừa hưởng cả "foibles and emotional inadequacies" (mục 86, 87).',
      'Hãy phân biệt câu hỏi triết học (não người là gì?) với một kết luận khoa học đã được chứng minh: văn bản chỉ đặt vấn đề.',
    ],
    literaryEvidence: {
      en: 'Nevertheless, two big questions remain. First, is the human brain essentially just a machine with a bunch of wiring and some chemistry and electricity thrown in, or is there much more to it than that?',
      vi: 'Tuy nhiên, vẫn còn đó hai câu hỏi lớn. Thứ nhất, liệu não người về cơ bản chỉ là một cỗ máy với đống dây đợ và vài chất hoá học cũng như điện năng được thêm vào, hay còn chứa đựng nhiều thứ hơn thế?',
      analysisNote: 'Câu hỏi được đặt dưới dạng lựa chọn mở: văn bản không đưa đáp án mà để người đọc tự cân nhắc bản chất của con người.',
    },
  },
  {
    id: 'AR-02',
    title: 'Con người và AI: đối thủ, công cụ hay cộng sự?',
    question: 'Văn bản vừa nêu câu hỏi về những người làm công việc mà máy móc sẽ đảm nhiệm, vừa khép lại bằng một lời "hi vọng" nửa đùa nửa lo. Bạn nhìn nhận mối quan hệ giữa con người và AI như thế nào: đối thủ, công cụ hay cộng sự?',
    guidingHints: [
      'Đối chiếu "rival" với cách dịch "đấu lại" ở đoạn 2 (mục 141): bản Việt tăng sắc thái đối đầu ra sao?',
      'Nhớ lại cách phân loại "strong AI" – "weak AI" và cặp từ supplement – exceed ở đoạn 3 (mục 28, 29, 133, 134).',
      'Đoạn 5 nói về "collective intelligence" (mục 40): AI có thể hình thành từ sự đóng góp của nhiều người thay vì đối đầu với con người không?',
      'Câu kết mang tính giả định (mục 155 enslave): đó là lời tiên đoán hay lời cảnh báo?',
      'Gợi ý bài làm: nêu một tình huống học tập thực tế và điều kiện để dùng AI một cách có trách nhiệm.',
    ],
    literaryEvidence: {
      en: "Welcome to the future. It's metallic and uses lots of batteries. Hopefully, it's not angry and it won't work out a way to enslave the human race.",
      vi: 'Chào mừng đến với thế giới tương lai. Một thế giới chỉ toàn kim loại và sử dụng rất nhiều pin. Hi vọng rằng máy móc sẽ không giận dữ và không tìm ra cách nô dịch loài người.',
      analysisNote: 'Giọng kết vừa hài hước vừa lo ngại kéo viễn cảnh trừu tượng về những vật dụng quen thuộc, để lại câu hỏi mở về quyền tự chủ của con người.',
    },
  },
];

// ───────────────────────── Bài thơ số 28 (Tagore) ─────────────────────────

export const THO28_QUIZ: QuizQuestion[] = [
  {
    id: 'TH-01',
    workId: 'tho28',
    ...LITERARY,
    questionType: 'single_choice',
    prompt: 'Thuật ngữ bổ trợ "paradox" (nghịch lí) giúp nhận ra điều gì ở đoạn 2 của bài thơ?',
    options: [
      'Nhân vật trữ tình giấu kín tâm tư nên người yêu không hiểu.',
      'Dù anh đã bộc lộ hết, người yêu vẫn không thể hiểu trọn con người anh.',
      'Người yêu cố tình không muốn tìm hiểu nhân vật trữ tình.',
      'Cuộc đời anh quá đơn giản nên không có gì để hiểu.',
    ],
    correctAnswer: 1,
    rationale: 'Mục 1 (paradox): dù đã bộc lộ hết, người yêu vẫn không thể hiểu trọn con người anh. Mục 38 (That is why / "Chính vì thế mà"): lời kết đoạn 2 khẳng định một quan hệ nhân quả đầy bất ngờ, biến điều tưởng là lí do để hiểu nhau thành lí do của sự khó hiểu.',
    relatedWordId: 'T28-1',
    relatedParagraphId: 'T28-P02',
  },
  {
    id: 'TH-02',
    workId: 'tho28',
    ...CONTRAST,
    questionType: 'single_choice',
    prompt: 'Câu kết dịch "can never wholly know it" thành "chẳng bao giờ em biết trọn nó đâu". Từ "trọn" (wholly) cho biết lời thơ phủ định điều gì?',
    options: [
      'Mọi sự thấu hiểu giữa hai người đều không thể có.',
      'Chỉ việc hiểu hết, hiểu trọn vẹn trái tim anh; hai người vẫn có thể hiểu nhau từng phần.',
      'Việc người yêu không muốn biết trái tim anh.',
      'Việc trái tim anh đã thay đổi theo thời gian.',
    ],
    correctAnswer: 1,
    rationale: 'Mục 105 (wholly – trọn): bỏ chữ "trọn" đi, lời thơ dễ biến thành phủ nhận mọi thấu hiểu; giữ nó lại, câu thơ thừa nhận hai người vẫn có thể hiểu nhau từng phần. Mục 101 (never wholly know it) cũng nói "trọn" là điểm mấu chốt.',
    relatedWordId: 'T28-105',
    relatedParagraphId: 'T28-P11',
  },
  {
    id: 'TH-03',
    workId: 'tho28',
    ...CONTRAST,
    questionType: 'tap_to_match',
    prompt: 'Hãy ghép các cụm từ trong nguyên tác với cách dịch của Đào Xuân Quý trong SGK:',
    matchingPairs: [
      { id: 'tm1', left: 'the moon', right: 'trăng kia' },
      { id: 'tm2', left: 'a gem', right: 'viên ngọc' },
      { id: 'tm3', left: 'limpid tears', right: 'lệ trong' },
      { id: 'tm4', left: 'questioning eyes', right: 'Đôi mắt băn khoăn' },
    ],
    rationale: 'Căn cứ các mục 5 (the moon – trăng kia), 7 (a gem – viên ngọc), 18 (limpid tears – lệ trong) và 19 (questioning eyes – Đôi mắt băn khoăn) trong bảng 105 mục từ của Bài thơ số 28.',
    relatedParagraphId: 'T28-P01',
  },
  {
    id: 'TH-04',
    workId: 'tho28',
    ...CONTEXT,
    questionType: 'single_choice',
    prompt: 'Tiếng gọi "my beloved" ở cuối câu tiếng Anh được bản dịch xử lí như thế nào, và có tác dụng gì?',
    options: [
      'Bỏ hẳn vì tiếng Việt không có từ tương đương.',
      'Giữ nguyên ở cuối câu để nhấn mạnh sự trìu mến.',
      'Chuyển lên đầu câu thành "Nhưng em ơi", nhịp gọi báo hiệu anh sắp nói điều quan trọng.',
      'Dịch thành "người yêu dấu của anh" ở giữa câu.',
    ],
    correctAnswer: 2,
    rationale: 'Mục 22 (my beloved – em ơi): cả hai lần, tiếng gọi cuối câu chuyển lên đầu câu tiếng Việt; nhịp "Nhưng em ơi" báo hiệu anh sắp nói điều quan trọng. Mục 46 (But it is – Nhưng em ơi) cho thấy "nhưng" là từ chuyển ý mở cả hai bước chuyển (đoạn 5 và đoạn 9), không phải nghĩa của "my beloved".',
    relatedWordId: 'T28-22',
    relatedParagraphId: 'T28-P05',
  },
  {
    id: 'TH-05',
    workId: 'tho28',
    ...CONTEXT,
    questionType: 'fill_blank',
    prompt: 'Hoàn thành câu dịch "Its pleasure and pain are boundless": "Nỗi vui sướng, khổ đau của nó là ___."',
    options: ['vô biên', 'trường cửu', 'u ẩn', 'nhẹ nhõm'],
    correctAnswer: 0,
    rationale: 'Mục 97 (boundless – vô biên): "vô biên" vọng lại "biên giới" ở đoạn nói về vương quốc, như một lời đáp muộn cho câu hỏi về bến bờ. "Trường cửu" (mục 98, endless) dịch vế sau; "u ẩn" (mục 96) dịch inmost; "nhẹ nhõm" (mục 93) dịch easy.',
    relatedWordId: 'T28-97',
    relatedParagraphId: 'T28-P10',
  },
];

export const THO28_REFLECTIONS: ReflectionPrompt[] = [
  {
    id: 'TR-01',
    title: 'Bộc lộ hết lòng mình, vì sao vẫn chưa được hiểu hết?',
    question: 'Nhân vật trữ tình khẳng định đã phơi bày cuộc đời "từ đầu đến cuối", không giấu một điều gì, vậy mà người yêu vẫn "không biết gì tất cả về anh". Theo bạn, điều gì ngăn cách việc nói hết với việc được hiểu hết trong tình yêu?',
    guidingHints: [
      'Đối chiếu mục 1 (paradox) và mục 38 (That is why – "Chính vì thế mà"): nguyên văn khẳng định một quan hệ nhân quả đầy bất ngờ.',
      'Xem mục 32 (bared my life – "để cuộc đời anh trần trụi") và mục 33 (nothing hidden or held back): sự chân thành ở đây gợi cả vẻ đẹp lẫn cảm giác dễ bị tổn thương.',
      'Liên hệ câu kết (mục 101, 105): bài thơ chỉ phủ định việc hiểu "trọn", chứ không phủ định mọi sự thấu hiểu.',
      'Hãy phân biệt không hiểu hết với không hiểu gì, và tôn trọng khoảng riêng tư trong tình yêu.',
    ],
    literaryEvidence: {
      en: 'I have bared my life before your eyes from end to end, with nothing hidden or held back. That is why you know me not.',
      vi: 'Anh đã để cuộc đời anh trần trụi dưới mắt em, Anh không giấu em một điều gì Chính vì thế mà em không biết gì tất cả về anh.',
      analysisNote: 'Lời thơ đặt sự bộc lộ trọn vẹn cạnh sự không hiểu, tạo nghịch lí mở ra chủ đề của cả bài: lòng người vô biên hơn mọi lời nói.',
    },
  },
  {
    id: 'TR-02',
    title: 'Ngọc, hoa và trái tim: vì sao tình yêu không thể trao đi như một món quà?',
    question: 'Nhân vật trữ tình có thể đập viên ngọc để xâu thành chuỗi, hay hái đoá hoa cài lên tóc em, nhưng trái tim thì "nào ai biết chiều sâu và bến bờ". Sự chuyển từ những vật có thể trao tặng sang một trái tim vô biên cho bạn suy nghĩ gì về tình yêu?',
    guidingHints: [
      'So sánh mục 7–9 (a gem, a hundred pieces, a chain) và mục 11–13 (a flower, its stem, your hair): hai cách trao tặng khác nhau (đập – xâu; hái – đặt).',
      'Xem mục 14–17 (a heart, shores, bottom): hình ảnh biển ở đầu bài trở lại khi nói về trái tim.',
      'Đọc mục 97–98 (boundless, endless – "vô biên", "trường cửu"): vô biên về không gian, trường cửu về thời gian.',
      'Đối chiếu cấu trúc giả định "If it were only…" với hình ảnh trái tim vô biên; chấp nhận nhiều cách cảm nhận hợp lí, không áp một cách hiểu duy nhất.',
    ],
    literaryEvidence: {
      en: 'But it is a heart, my beloved. Where are its shores and its bottom?',
      vi: 'Nhưng em ơi, đời anh là một trái tim Nào ai biết chiều sâu và bến bờ của nó.',
      analysisNote: 'Hình ảnh biển, bờ và đáy nối đôi mắt "dò biển" ở đầu bài với trái tim ở đoạn 5: điều em muốn thấu hiểu rộng và sâu như đại dương.',
    },
  },
];
