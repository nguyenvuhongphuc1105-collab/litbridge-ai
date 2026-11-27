import { WordGroup, WorkOverview, QuizQuestion, ReflectionPrompt } from '../types/index';
export { PI_WORDS } from './piWords';
export { PI_PARAGRAPHS } from './piParagraphs';

export const PI_GROUPS: WordGroup[] = [
  {
    id: 1,
    name: 'Nhóm I: Thuật ngữ Lí luận Văn học (11 mục: 1 – 11)',
    description: 'Hệ thống hình ảnh gợi cảm giác (imagery), biểu tượng (symbol), nghịch lí (paradox), ẩn dụ, so sánh và điểm nhìn trần thuật ngôi thứ nhất.'
  },
  {
    id: 2,
    name: 'Nhóm II: Thể loại và Phương thức Nghệ thuật (6 mục: 12 – 17)',
    description: 'Nghệ thuật miêu tả thiên nhiên, liệt kê tu từ, tiểu thuyết phiêu lưu, hồi ức sinh tồn và chiêm nghiệm hiện sinh.'
  },
  {
    id: 3,
    name: 'Nhóm III: Từ ngữ Đặc thù của Văn bản Văn học (35 mục: 18 – 52)',
    description: 'Từ vựng giàu sức gợi về bầu trời, mây gió, biển cả (billowy, deluge, avalanches, sandpaper, cotton ball), thiết bị sinh tồn (solar stills) và cờ vua.'
  },
  {
    id: 4,
    name: 'Nhóm IV: Cảm xúc và Trạng thái Tinh thần (23 mục: 53 – 75)',
    description: 'Các cung bậc tâm lí cực đoan giữa đại dương: ám ảnh (harrowing), cô quạnh (solitude), kinh hãi (dread), điên cuồng, vô vọng, vô cảm (apathy) và hạnh phúc.'
  },
  {
    id: 5,
    name: 'Nhóm V: Bối cảnh Văn hóa và Lịch sử (4 mục: 76 – 79)',
    description: 'Các địa danh và biểu tượng văn hóa – tôn giáo: Biển Yên Bình (Sea of Tranquillity), cơn bão mặt trời, trận hồng thuỷ và đáy địa ngục.'
  },
  {
    id: 6,
    name: 'Nhóm VI: Thành ngữ, Tục ngữ, Lời ca và Dẫn ngữ (19 mục: 80 – 98)',
    description: 'Các cụm diễn đạt cố định và ẩn dụ đặc sắc: màn múa ba lê kì bí, ngạt thở vì không gian bao la, dao động con lắc, kì chung cục (end game).'
  },
  {
    id: 7,
    name: 'Nhóm VII: Từ đa nghĩa và Khó dịch (169 mục: 99 – 267)',
    description: 'Hệ thống từ ngữ gốc và đối chiếu bản dịch tiếng Việt của dịch giả Trịnh Lữ trong toàn bộ 7 đoạn trích Trên xuồng cứu nạn.'
  }
];

export const PI_OVERVIEW: WorkOverview = {
  id: 'pi',
  title: 'Trên xuồng cứu nạn',
  subTitle: 'Trích "Cuộc đời của Pi" (Life of Pi) — Yann Martel, bản dịch Trịnh Lữ',
  author: 'Yann Martel (sinh năm 1963)',
  authorBio: 'Nhà văn Canada đương đại nổi tiếng thế giới, chủ nhân Giải thưởng Man Booker 2002 với tiểu thuyết "Cuộc đời của Pi" (Life of Pi).',
  authorDetailedBio: 'Yann Martel sinh ngày 25 tháng 6 năm 1963 tại Salamanca (Tây Ban Nha) trong một gia đình ngoại giao Canada gốc Québec. Tuổi thơ của ông gắn liền với những chuyến di chuyển qua nhiều quốc gia và nền văn hóa như Costa Rica, Pháp, Mexico, Alaska và Canada, hình thành ở ông nhãn quan rộng mở về tôn giáo, thiên nhiên và phận người. Ông theo học ngành Triết học tại Đại học Trent (Ontario, Canada), từng làm nhiều công việc mưu sinh và dành thời gian dài du hành tại Ấn Độ trước khi toàn tâm cho sự nghiệp viết văn. Sau các tác phẩm đầu tay như "The Facts Behind the Helsinki Roccamatios" (1993) và "Self" (1996), tiểu thuyết "Life of Pi" (2001) đã đưa tên tuổi Yann Martel lên tầm vóc toàn cầu và giành Giải Man Booker năm 2002.',

  authorIntro: {
    name: 'Yann Martel',
    years: 'Sinh năm 1963',
    lifeDetails: 'Yann Martel sinh năm 1963 tại Salamanca, Tây Ban Nha, có cha là nhà ngoại giao và dịch giả người Canada gốc Pháp. Nhờ đặc thù công việc của gia đình, ông lớn lên qua nhiều vùng đất từ Trung Mỹ đến châu Âu và Bắc Mỹ, thông thạo cả tiếng Anh lẫn tiếng Pháp. Ông tốt nghiệp chuyên ngành Triết học tại Đại học Trent (Canada), rồi sang Ấn Độ nghiên cứu sâu về các truyền thống tôn giáo và đời sống loài vật — những trải nghiệm trực tiếp làm nên chất liệu triết học và sinh thái cho "Cuộc đời của Pi".',
    careerMilestones: [
      'Khởi đầu văn nghiệp với tập truyện ngắn "The Facts Behind the Helsinki Roccamatios" (1993) và tiểu thuyết đầu tay "Self" (1996), bước đầu định hình phong cách tự sự giàu tính triết luận.',
      'Xuất bản kiệt tác "Life of Pi" (2001): Vượt qua nhiều nhà xuất bản từ chối ban đầu để trở thành hiện tượng văn học quốc tế, dịch ra hơn 40 ngôn ngữ và bán hàng chục triệu bản toàn cầu.',
      'Đoạt Giải thưởng Man Booker danh giá năm 2002 cho "Life of Pi", khẳng định vị thế hàng đầu trong văn học Anh ngữ đương đại; tác phẩm sau đó được đạo diễn Lý An chuyển thể thành phim điện ảnh đoạt 4 giải Oscar (2012).',
      'Tiếp tục sáng tác các tiểu thuyết giàu suy tư biểu tượng như "Beatrice and Virgil" (2010) và "The High Mountains of Portugal" (2016).'
    ],
    literaryPosition: 'Yann Martel là một trong những gương mặt tiêu biểu nhất của tiểu thuyết Canada và văn học thế giới đầu thế kỷ 21. Văn chương của ông kết hợp độc đáo giữa truyền thống truyện ngụ ngôn triết học, tiểu thuyết phiêu lưu sinh tồn và tinh thần hiện sinh hiện đại, đặt con người đối diện với thiên nhiên khắc nghiệt để chất vấn ranh giới giữa lí trí, đức tin và sức mạnh kể chuyện.',
    authorQuote: {
      quoteVi: 'Theo nhận định của Margaret Atwood trên tờ The Sunday Times (2002), Yann Martel sở hữu một trí tưởng tượng táo bạo, kết hợp nhuần nhuyễn tri thức tự nhiên tỉ mỉ với chiều sâu suy tưởng triết học để tạo nên một thiên truyện vừa kì thú vừa giàu sức gợi nhân sinh.',
      speaker: 'Margaret Atwood',
      speakerRole: 'Tiểu thuyết gia, nhà phê bình văn học hàng đầu Canada',
      source: 'Tổng thuật nhận định trên The Sunday Times (2002)'
    }
  },

  workIntro: {
    title: 'Trên xuồng cứu nạn (Trích Life of Pi)',
    genre: 'Tiểu thuyết phiêu lưu – triết luận đương đại (Philosophical Adventure Fiction)',
    excerptLocation: 'Phần 2 (Thái Bình Dương), Chương 77–78 của tiểu thuyết "Cuộc đời của Pi", bản dịch Trịnh Lữ',
    circumstances: 'Tiểu thuyết "Cuộc đời của Pi" ra đời sau chuyến đi thực tế của Yann Martel tại Ấn Độ vào cuối thập niên 1990, khi ông tìm kiếm một câu chuyện đủ sức nâng đỡ cuộc sống con người bằng trí tưởng tượng và đức tin. Đoạn trích "Trên xuồng cứu nạn" nằm ở chặng giữa hành trình 227 ngày lênh đênh giữa Thái Bình Dương, sau vụ đắm tàu Tsimtsum khiến cậu thiếu niên Ấn Độ Piscine Molitor Patel (Pi) mất toàn bộ gia đình và phải sống sót trên chiếc xuồng cứu nạn nhỏ bé.',
    mainContent: 'Đoạn trích không tập trung vào kịch tính hành động bên ngoài mà đi sâu khắc họa không gian thiên nhiên và thế giới nội tâm của kẻ đắm tàu qua 7 phân đoạn liên hoàn:\n1. Khung cảnh bầu trời và biển cả biến ảo muôn hình vạn trạng qua chuỗi ẩn dụ, so sánh đa giác quan.\n2. "Hình học của kẻ đắm tàu": con người nhỏ bé bị giam cầm tại tâm điểm những vòng tròn đồng tâm xoay vần giữa mặt trời, mặt trăng và đường chân trời.\n3. Hàng loạt cặp đối nghịch tàn nhẫn của sinh tồn (sáng/tối, nóng/lạnh, mưa/nắng, no đủ/chết đói) và cặp đối nghịch nội tâm tệ hại nhất: buồn chán (boredom) và sợ hãi (terror).\n4. Kết lại bằng triết lí sống tối giản như "ván cờ vào kì chung cục": gạt bỏ mọi thứ phù phiếm để tìm thấy niềm hạnh phúc tột cùng chỉ từ một con cá chết nhỏ bé.',
    outstandingValues: '• Giá trị tư tưởng: Khắc họa khát vọng sống mãnh liệt, bản lĩnh thích nghi phi thường và sức mạnh tinh thần của con người khi rơi vào hoàn cảnh giới hạn tuyệt đối; đồng thời gợi suy tư sâu sắc về sự cô đơn hiện sinh và ý nghĩa của từng sự sống mong manh.\n• Giá trị nghệ thuật: Bút pháp miêu tả thiên nhiên giàu chất tạo hình và nhạc tính; kết cấu điệp ngữ song hành tạo nhịp điệu ám ảnh ("There were many skies...", "There were many seas..."); nghệ thuật đối lập nghịch lí đặc sắc ("ngạt thở vì không gian bao la"); và lối chuyển dịch tài hoa, giàu nhịp điệu tiếng Việt của dịch giả Trịnh Lữ.',
    workQuote: {
      quoteVi: 'Theo nhận định của Hội đồng Giám khảo Giải Man Booker (2002), "Life of Pi" là một tác phẩm táo bạo và đầy sức sống, chứng minh khả năng kì diệu của văn chương trong việc biến trải nghiệm sinh tồn khắc nghiệt thành câu chuyện giàu cảm hứng về đức tin và nhân tính.',
      speaker: 'Hội đồng Giám khảo Giải Man Booker',
      speakerRole: 'Giải thưởng văn học uy tín hàng đầu khối Anh ngữ',
      source: 'Thông cáo trao giải Man Booker Prize (2002)'
    }
  },

  genre: 'Tiểu thuyết phiêu lưu – triết luận đương đại (Philosophical Adventure Fiction)',
  excerptLocation: 'Phần 2 (Thái Bình Dương), bản dịch Trịnh Lữ',
  historicalContext: '',
  historicalContextSections: {
    origins: '',
    circumstances: '',
    timeline: '',
    historicalImpactOnLiterature: ''
  },
  creationCircumstances: 'Tiểu thuyết "Cuộc đời của Pi" (2001) được Yann Martel viết sau thời gian nghiên cứu tại Ấn Độ, kể hành trình 227 ngày sinh tồn của cậu thiếu niên Pi Patel trên Thái Bình Dương.',
  mainContent: 'Đoạn trích miêu tả bầu trời, biển cả, hình học cô độc của kẻ đắm tàu, chuỗi đối nghịch khắc nghiệt và triết lí sinh tồn tối giản như một ván cờ tàn.',
  outstandingValues: 'Kết hợp nhuần nhuyễn nghệ thuật miêu tả thiên nhiên đa giác quan, cấu trúc nghịch lí triết học và bản dịch giàu nhạc tính của dịch giả Trịnh Lữ.',
  difficultAllusions: [],
  authorReview: {
    generalReview: 'Yann Martel tạo dựng một văn bản giàu chất thơ và chiều sâu triết học về nghị lực sinh tồn của con người trước đại dương bao la.',
    notableQuotes: []
  },
  effectiveReadingGuide: [
    '1. Quan sát nhịp điệu điệp cấu trúc mở đầu: Theo dõi cách lặp lại "There were many skies..." / "The sky was..." và "There were many seas..." / "The sea..." để cảm nhận bức tranh thiên nhiên liên tục biến đổi quanh con người.',
    '2. Nhận diện nghệ thuật chuyển hóa giác quan trong các phép so sánh: Chú ý cách Pi mô tả âm thanh biển cả bằng hình ảnh thị giác và xúc giác đời thường (con hổ gầm, đồng xu lẻ trong túi quần, giấy nháp cọ trên mặt gỗ).',
    '3. Giải mã tầng nghĩa biểu tượng của "hình học" và "đối nghịch": Phân tích ẩn dụ "màn múa ba lê kì bí của các vòng tròn" (harrowing ballet of circles), "ngạt thở vì không gian bao la" (suffocation in open spaces) và "dao động con lắc" giữa buồn chán và sợ hãi.',
    '4. Đối chiếu bản dịch tài hoa của Trịnh Lữ với nguyên tác tiếng Anh: Lưu ý cách dịch giả chuyển ngữ các hình ảnh như "billowy" ("nở rộng"), "cotton ball" ("cục bông"), "harrowing" ("kì bí"), "end game in chess" ("ván cờ đang vào kì chung cục") để thấy sự linh hoạt của ngôn ngữ văn chương.',
    '5. Suy ngẫm về triết lí sống ở đoạn kết: Từ hình ảnh "đáy địa ngục" nhưng vẫn mỉm cười vì "dưới chân ta vẫn có được một con cá chết bé tí xíu", rút ra bài học về thái độ trân trọng sự sống trong nghịch cảnh.'
  ],
  readingFocus: [
    'Điệp cấu trúc liệt kê bầu trời và biển cả trong 2 đoạn đầu.',
    'Ẩn dụ "hình học kẻ đắm tàu" và "dao động con lắc" giữa buồn chán và sợ hãi.',
    'Đối chiếu bản dịch Trịnh Lữ với nguyên tác Yann Martel ở 267 mục từ.'
  ],
  sources: [
    'Yann Martel, Life of Pi (Knopf Canada / Harcourt, 2001).',
    'Yann Martel, Cuộc đời của Pi — Bản dịch tiếng Việt của Trịnh Lữ (NXB Văn học / Nhã Nam), đoạn trích "Trên xuồng cứu nạn" trong SGK Ngữ văn 11.',
    'Cambridge Dictionary (dictionary.cambridge.org) cho phần tra cứu nghĩa từ vựng cơ bản.'
  ]
};

export const PI_QUIZ: QuizQuestion[] = [
  {
    id: 'PQ-01',
    workId: 'pi',
    category: 'literary_analysis',
    categoryLabel: 'Phân tích văn học & hình tượng',
    questionType: 'single_choice',
    prompt: 'Trong đoạn 3, hình ảnh "a harrowing ballet of circles" (được dịch là "một màn múa ba lê kì bí của các vòng tròn") biểu đạt điều gì về thân phận của Pi?',
    options: [
      'Niềm say mê nghệ thuật múa cổ điển mà Pi học được từ nhỏ.',
      'Sự tương phản giữa chuyển động tuần hoàn có vẻ đẹp trật tự của thiên nhiên với cảm giác bị giam hãm, cô độc và bất lực của kẻ đắm tàu ở tâm vòng tròn.',
      'Kỹ thuật điều khiển xuồng cứu nạn chạy theo vòng tròn để tránh bão.',
      'Một trò chơi tập thể giúp Pi xua tan cơn buồn ngủ ban đêm.'
    ],
    correctAnswer: 1,
    rationale: 'Mục 90 ("harrowing ballet of circles") và mục 53 ("harrowing") chỉ rõ: hình ảnh vũ điệu ba lê kết hợp chuyển động phối hợp đẹp mắt với trạng thái bị vây hãm, căng thẳng kéo dài giữa đường chân trời và quỹ đạo mặt trời, mặt trăng.',
    relatedWordId: 'PI-90',
    relatedParagraphId: 'PI-P03'
  },
  {
    id: 'PQ-02',
    workId: 'pi',
    category: 'translation_contrast',
    categoryLabel: 'Đối chiếu Anh – Việt',
    questionType: 'single_choice',
    prompt: 'Trong đoạn 2, âm thanh "The sea clinked like small change in a pocket" và "The sea hissed like sandpaper working on wood" được bản dịch tiếng Việt chuyển tải bằng những hình ảnh nào?',
    options: [
      'Tiếng chuông nhà thờ và tiếng sóng vỗ bờ cát.',
      'Tiếng kêu lanh canh như một đồng xu lẻ trong túi quần và tiếng rít lên như giấy nháp cọ trên mặt gỗ.',
      'Tiếng sấm rền vang và tiếng mưa rơi trên mái tôn.',
      'Tiếng thở dài của gió và tiếng chim hải âu kêu.'
    ],
    correctAnswer: 1,
    rationale: 'Theo các mục 113 ("small change" → "đồng xu lẻ") và mục 37 ("sandpaper" → "giấy nháp"), bản dịch đã cụ thể hóa âm thanh đa dạng của biển bằng những vật dụng quen thuộc trong đời sống.',
    relatedWordId: 'PI-37',
    relatedParagraphId: 'PI-P02'
  },
  {
    id: 'PQ-03',
    workId: 'pi',
    category: 'context_meaning',
    categoryLabel: 'Hiểu từ trong ngữ cảnh',
    questionType: 'single_choice',
    prompt: 'Nghịch lí "suffocation in open spaces" (ngạt thở vì không gian bao la) ở đoạn 4 nhấn mạnh điều gì?',
    options: [
      'Không khí trên biển thiếu oxy do nhiệt độ quá cao.',
      'Không gian biển cả mênh mông không đồng nghĩa với tự do, mà lại trở thành áp lực vây bủa tinh thần khiến con người thấy ngột ngạt.',
      'Chiếc xuồng quá chật chội khiến Pi không thể cử động.',
      'Pi bị say sóng nặng mỗi khi biển nổi gió nhẹ.'
    ],
    correctAnswer: 1,
    rationale: 'Mục 93 giải thích: "suffocation in open spaces" đặt hai ý niệm đối lập cạnh nhau để cho thấy không gian đại dương mở rộng vô tận lại tạo cảm giác bị vây hãm tinh thần.',
    relatedWordId: 'PI-93',
    relatedParagraphId: 'PI-P04'
  },
  {
    id: 'PQ-04',
    workId: 'pi',
    category: 'translation_contrast',
    categoryLabel: 'Đối chiếu Anh – Việt',
    questionType: 'tap_to_match',
    prompt: 'Hãy ghép chính xác các từ/cụm từ tiếng Anh trong đoạn trích "Trên xuồng cứu nạn" với cách dịch tương ứng trong văn bản tiếng Việt:',
    matchingPairs: [
      { id: 'pm1', left: 'cotton ball', right: 'cục bông' },
      { id: 'pm2', left: 'solar stills', right: 'máy cất nước' },
      { id: 'pm3', left: 'pendulum swing', right: 'quả lắc đồng hồ' },
      { id: 'pm4', left: 'end game', right: 'kì chung cục' }
    ],
    rationale: 'Căn cứ các mục 52, 42, 86 và 89 trong bảng 267 mục từ của văn bản Trên xuồng cứu nạn.',
    relatedParagraphId: 'PI-P07'
  },
  {
    id: 'PQ-05',
    workId: 'pi',
    category: 'context_meaning',
    categoryLabel: 'Hiểu từ trong ngữ cảnh',
    questionType: 'fill_blank',
    prompt: 'Ở đoạn 7, cuộc sống trên chiếc xuồng cứu nạn được ví với "an end game in chess" — tức là giai đoạn nào trong bản dịch tiếng Việt?',
    options: ['ván cờ vừa khai cuộc', 'ván cờ đang vào kì chung cục', 'ván cờ bế tắc bất phân thắng bại', 'ván cờ đầy quân lực'],
    correctAnswer: 1,
    rationale: 'Mục 89 xác định: "end game" (nghĩa cơ bản: giai đoạn cuối ván cờ) được dịch là "kì chung cục" — nơi chỉ còn vài quân, mọi tính toán tối giản nhưng rủi ro lại ở mức cao nhất.',
    relatedWordId: 'PI-89',
    relatedParagraphId: 'PI-P07'
  }
];

export const PI_REFLECTIONS: ReflectionPrompt[] = [
  {
    id: 'PR-01',
    title: 'Thế giới của những Đối nghịch và Dao động Tâm lí Con lắc',
    question: 'Trong các đoạn 4 và 5, nhân vật Pi phải đối mặt với hàng loạt cặp đối nghịch khắc nghiệt (ánh sáng/bóng tối, nóng/lạnh, mưa/nắng) và đặc biệt là cặp đối nghịch "boredom" (buồn chán) – "terror" (sợ hãi). Vì sao ngay trong nỗi sợ hãi tột độ, con người vẫn cảm thấy buồn chán, và trong cơn buồn chán lại ẩn chứa nỗi hãi hùng?',
    guidingHints: [
      'Phân tích hình ảnh ẩn dụ "your life is a pendulum swing from one to the other" (cuộc đời như quả lắc đồng hồ chuyển dịch liên tục).',
      'Liên hệ tình trạng "apathy close to a coma" (tâm trạng vô tình gần với bất tỉnh nhân sự) với nhu cầu kích thích tinh thần để không đánh mất ý thức.',
      'Lí giải vì sao nghịch lí "in the grip of terror... you yet feel boredom, a deep weariness with it all" cho thấy giới hạn chịu đựng của tâm lí con người.'
    ],
    literaryEvidence: {
      en: 'Yet even these two opposites do not remain distinct. In your boredom there are elements of terror: you break down into tears; you are filled with dread; you scream; you deliberately hurt yourself. And in the grip of terror—the worst storm—you yet feel boredom, a deep weariness with it all.',
      vi: 'Nhưng ngay cả hai đối nghịch này cũng không tách biệt với nhau. Trong cơn buồn chán cũng vẫn có những yếu tố hãi hùng; ta bật khóc, ta tràn đầy sợ hãi, ta kêu thét, ta cố tình hành hạ bản thân cho đau đớn. Và trong gọng kìm của tình trạng hãi hùng - ví dụ như trong một cơn bão - ta vẫn cảm thấy buồn chán, một nỗi niềm mỏi mệt sâu thẳm về tất cả mọi chuyện.',
      analysisNote: 'Hai cực cảm xúc tưởng chừng loại trừ nhau lại thẩm thấu vào nhau khi con người bị cô lập kéo dài.'
    }
  },
  {
    id: 'PR-02',
    title: 'Triết lí Sinh tồn "Ván cờ Kì chung cục" và Hạnh phúc Giữa Đáy Địa ngục',
    question: 'Ở đoạn kết (PI-P07), tác giả so sánh cuộc sống trên xuồng cứu nạn với "an end game in chess, a game with few pieces". Hình ảnh một người "ở tận đáy địa ngục" vẫn đứng khoanh tay mỉm cười vì "dưới chân ta vẫn có được một con cá chết bé tí xíu" gợi cho bạn suy nghĩ gì về giá trị của sự sống và khả năng thích nghi của con người?',
    guidingHints: [
      'Đối chiếu các mục từ "end game" (PI-89), "arduous" (PI-202), "expendable" (PI-205) và "bottom of hell" (PI-79).',
      'Nhận ra sự đảo ngược thang giá trị: trong hoàn cảnh sinh tồn tối giản, những thứ bình thường từng bị xem nhẹ lại trở thành phép màu quý giá nhất.',
      'Liên hệ thực tiễn: cách con người giữ lấy tia hi vọng và niềm vui nhỏ bé để vượt qua nghịch cảnh.'
    ],
    literaryEvidence: {
      en: "You reach a point where you're at the bottom of hell, yet you have your arms crossed and a smile on your face, and you feel you're the luckiest person on earth. Why? Because at your feet you have a tiny dead fish.",
      vi: 'Ta như rơi xuống tận đáy địa ngục, nhưng vẫn đứng khoanh tay với một nụ cười trên môi, và cảm thấy ta là người may mắn nhất trên thế gian này. Vì sao? Vì dưới chân ta vẫn có được một con cá chết bé tí xíu.',
      analysisNote: 'Sự tương phản cực độ giữa "đáy địa ngục" và "nụ cười" khẳng định sức mạnh tái định nghĩa hạnh phúc để sinh tồn.'
    }
  }
];
