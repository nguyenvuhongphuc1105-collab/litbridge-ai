// Phần giới thiệu tác giả – tác phẩm cho bốn tác phẩm cập nhật sau, theo cấu trúc của các tác phẩm đã hoàn thiện.
// BẢN SOẠN theo kiến thức chung và nội dung bảng từ / văn bản — cần giáo viên rà soát trước khi dùng chính thức.
// Chỉ trích dẫn lời công bố giải Nobel (bản dịch tiếng Việt); không gán lời nhận định nào khác cho người thật.
// Trí thông minh nhân tạo: tài liệu không nêu tác giả, nên không có phần giới thiệu tác giả.
import { AuthorIntroduction, WorkIntroduction, WorkOverview, WorkId } from '../types';

const DRAFT_NOTE = 'Phần giới thiệu là bản soạn tham khảo, đang chờ giáo viên rà soát.';

interface Draft {
  id: WorkId;
  subTitle: string;
  author: string;
  authorBio: string;
  authorIntro?: AuthorIntroduction;
  work: WorkIntroduction;
  historical: WorkOverview['historicalContextSections'];
  guide: string[];
  sources: string[];
}

const build = (d: Draft): WorkOverview => ({
  id: d.id,
  title: d.work.title,
  subTitle: d.subTitle,
  author: d.author,
  authorBio: d.authorBio,
  authorDetailedBio: d.authorIntro?.lifeDetails ?? d.authorBio,
  authorIntro: d.authorIntro,
  workIntro: d.work,
  genre: d.work.genre,
  excerptLocation: d.work.excerptLocation,
  historicalContext: d.historical.circumstances,
  historicalContextSections: d.historical,
  creationCircumstances: d.work.circumstances,
  mainContent: d.work.mainContent,
  outstandingValues: d.work.outstandingValues,
  difficultAllusions: [],
  authorReview: { generalReview: d.authorBio, notableQuotes: [] },
  effectiveReadingGuide: d.guide,
  readingFocus: d.guide,
  sources: [...d.sources, DRAFT_NOTE],
});

export const MUOI_OVERVIEW = build({
  id: 'muoi',
  subTitle: 'Một lịch sử thế giới nhìn qua hạt muối',
  author: 'Mark Kurlansky',
  authorBio: 'Nhà báo, nhà văn người Mỹ, nổi tiếng với những cuốn sách kể lịch sử thế giới qua một sự vật quen thuộc.',
  authorIntro: {
    name: 'Mark Kurlansky',
    years: 'sinh năm 1948',
    lifeDetails: 'Sinh năm 1948 tại Hartford, bang Connecticut (Mỹ). Ông từng làm phóng viên nước ngoài trước khi chuyên tâm viết sách phi hư cấu về lịch sử, ẩm thực và môi trường.',
    careerMilestones: [
      '1997: Công bố Cod: A Biography of the Fish That Changed the World, kể lịch sử qua loài cá tuyết.',
      '2002: Công bố Salt: A World History (Đời muối), cuốn sách có đoạn trích trong SGK.',
    ],
    literaryPosition: 'Kurlansky là một trong những cây bút tiêu biểu của dòng sách lịch sử đại chúng: chọn một vật nhỏ bé, quen thuộc làm sợi chỉ xuyên suốt nhiều nền văn minh.',
  },
  work: {
    title: 'Đời muối',
    genre: 'Văn bản thông tin',
    excerptLocation: 'Trích Salt: A World History (Lịch sử thế giới qua hạt muối)',
    circumstances: 'Cuốn sách Salt: A World History ra đời năm 2002, thuộc dòng sách lịch sử đại chúng, lần theo vai trò của muối qua các thời đại.',
    mainContent: 'Đoạn trích đi từ buổi đầu con người thuần hóa vật nuôi, chuyển sang đời sống dựa vào trồng trọt nên cần tìm muối; muối trở thành hàng hóa, nguồn thuế, đối tượng tranh chấp, thậm chí phương tiện trao đổi. Kết bài đặt câu hỏi về giá trị và sự bền vững của của cải.',
    outstandingValues: 'Lập luận rõ ràng, giàu dẫn chứng lịch sử, khoa học và kinh tế (Adam Smith); các phép liệt kê, so sánh tương đồng và đối lập giúp một chủ đề tưởng nhỏ bé trở nên hấp dẫn và đáng suy ngẫm.',
  },
  historical: {
    origins: 'Đoạn trích thuộc cuốn sách viết về lịch sử muối, công bố năm 2002.',
    circumstances: 'Viết cho bạn đọc phổ thông, nhằm cho thấy một thứ quen thuộc đã từng quý giá và chi phối lịch sử.',
    timeline: 'Nội dung trải từ sau thời kỳ băng hà đến thời hiện đại.',
    historicalImpactOnLiterature: 'Góc nhìn lịch sử giúp tác giả liên hệ sự lệ thuộc muối ngày trước với sự lệ thuộc dầu mỏ ngày nay.',
  },
  guide: [
    'Xác định mạch lập luận: mỗi phần của văn bản trả lời câu hỏi nào về muối?',
    'Đánh dấu các dẫn chứng (lịch sử, khoa học, kinh tế) và hỏi chúng phục vụ luận điểm gì.',
    'Đối chiếu thuật ngữ trong bảng từ với bản tiếng Anh để thấy sắc thái của từ đa nghĩa như spring, bed, vein.',
  ],
  sources: ['SGK Ngữ văn 12, tập hai', 'Mark Kurlansky, Salt: A World History (2002)'],
});

export const TROVE_OVERVIEW = build({
  id: 'trove',
  subTitle: 'Người đánh cá già trở về sau chuyến biển',
  author: 'Ernest Hemingway',
  authorBio: 'Nhà văn Mỹ đoạt giải Nobel Văn học năm 1954, bậc thầy của lối kể cô đọng.',
  authorIntro: {
    name: 'Ernest Hemingway',
    years: '1899 – 1961',
    lifeDetails: 'Sinh tại Oak Park, bang Illinois (Mỹ). Ông từng làm báo, tham gia Thế chiến I với vai trò lái xe cứu thương ở Ý và bị thương, sau đó sống nhiều năm ở Paris, rồi nhiều năm ở Cuba, nơi biển và nghề đánh cá gắn bó với ông.',
    careerMilestones: [
      '1926: The Sun Also Rises (Mặt trời vẫn mọc).',
      '1929: A Farewell to Arms (Giã từ vũ khí).',
      '1940: For Whom the Bell Tolls (Chuông nguyện hồn ai).',
      '1952: The Old Man and the Sea (Ông già và biển cả); đoạt giải Pulitzer năm 1953.',
      '1954: Giải Nobel Văn học.',
    ],
    literaryPosition: 'Hemingway có ảnh hưởng lớn đến văn xuôi hiện đại với nguyên lí "tảng băng trôi": câu chữ giản dị, phần lớn ý nghĩa nằm dưới bề mặt.',
    authorQuote: {
      quoteVi: 'Vì sự bậc thầy của ông trong nghệ thuật kể chuyện, mới nhất được thể hiện trong Ông già và biển cả, và vì ảnh hưởng của ông đối với văn phong đương đại.',
      speaker: 'Viện Hàn lâm Thụy Điển',
      speakerRole: 'lời công bố giải Nobel Văn học 1954',
      source: 'NobelPrize.org (bản dịch tiếng Việt)',
    },
  },
  work: {
    title: 'Trở về',
    genre: 'Tiểu thuyết ngắn',
    excerptLocation: 'Trích phần cuối Ông già và biển cả (The Old Man and the Sea, 1952)',
    circumstances: 'Ông già và biển cả được viết khi Hemingway sống ở Cuba và công bố năm 1952, kể về cuộc vật lộn của ông lão Santiago với con cá kiếm khổng lồ sau nhiều ngày không câu được gì.',
    mainContent: 'Ông lão trở về bến trong đêm, mang theo bộ xương con cá đã bị cá mập rỉa. Cậu bé Manolin chăm sóc ông; du khách hiểu lầm bộ xương; cuối đoạn ông chìm vào giấc ngủ và mơ về những con sư tử.',
    outstandingValues: 'Vẻ đẹp của con người không chịu khuất phục; tình thương giữa hai thế hệ; lối kể tiết chế, đối thoại ngắn, những hình ảnh giàu tính biểu tượng như bộ xương và giấc mơ sư tử.',
  },
  historical: {
    origins: 'Phần cuối tiểu thuyết Ông già và biển cả.',
    circumstances: 'Được viết ở Cuba, công bố năm 1952, góp phần đưa Hemingway đến giải Pulitzer và Nobel.',
    timeline: 'Ra đời sau Thế chiến II, giai đoạn cuối sự nghiệp của Hemingway.',
    historicalImpactOnLiterature: 'Đề tài nhỏ bé, đời thường được nâng thành câu chuyện phổ quát về nghị lực con người.',
  },
  guide: [
    'Chú ý những gì nhân vật không nói ra: câu trả lời rất ngắn thường chứa nhiều cảm xúc.',
    'Theo dõi hình ảnh bộ xương, biển và giấc mơ sư tử để đọc tầng nghĩa biểu tượng.',
    'So sánh cách nhìn của ông lão, cậu bé, ngư dân và du khách.',
  ],
  sources: ['SGK Ngữ văn 12, tập hai', 'Ernest Hemingway, The Old Man and the Sea (1952)'],
});

export const AI_OVERVIEW = build({
  id: 'ai',
  subTitle: 'Máy móc có thể suy nghĩ như con người không?',
  author: 'Chưa nêu trong tài liệu',
  authorBio: 'Tài liệu cung cấp không nêu tên tác giả của văn bản.',
  work: {
    title: 'Trí thông minh nhân tạo',
    genre: 'Văn bản thông tin',
    excerptLocation: 'Văn bản đối chiếu Anh – Việt, 8 đoạn',
    circumstances: 'Văn bản điểm lại sự ra đời của thuật ngữ "trí thông minh nhân tạo" (John McCarthy, 1956) và những dự báo về tương lai của AI. Mốc thời gian trong bài cho thấy bài được viết sau năm 2008.',
    mainContent: 'Văn bản phân biệt AI mạnh và AI yếu, đặt các ý kiến trái chiều của chuyên gia cạnh nhau, nói đến trí tuệ tập thể trên Internet, rồi nêu hai câu hỏi lớn về bản chất bộ não và việc làm của con người trong tương lai.',
    outstandingValues: 'Trình bày mạch lạc, số liệu và ý kiến chuyên gia làm căn cứ, câu hỏi tu từ gợi người đọc suy nghĩ; giọng kết vừa hài hước vừa cảnh báo.',
  },
  historical: {
    origins: 'Văn bản thông tin về trí tuệ nhân tạo.',
    circumstances: 'Thời điểm và nguồn công bố cụ thể chưa được nêu trong tài liệu.',
    timeline: 'Nhắc các mốc 1956, 2008 và các dự báo đến 2029, 2040.',
    historicalImpactOnLiterature: 'Sự phát triển nhanh của công nghệ đặt ra những câu hỏi đạo đức và xã hội mà văn bản đề cập.',
  },
  guide: [
    'Phân biệt sự kiện đã xảy ra, ý kiến chuyên gia và dự báo.',
    'Theo dõi cấu trúc: định nghĩa, phân loại, các quan điểm trái chiều, hai câu hỏi lớn.',
    'So sánh cách bản Việt chuyển các hình ảnh như rabbit hole, buggy, temporary packages.',
  ],
  sources: ['Văn bản đối chiếu Anh – Việt do giáo viên cung cấp'],
});

export const THO28_OVERVIEW = build({
  id: 'tho28',
  subTitle: 'The Gardener, 28 – trái tim không ai hiểu trọn',
  author: 'Rabindranath Tagore',
  authorBio: 'Đại thi hào Ấn Độ, người châu Á đầu tiên đoạt giải Nobel Văn học (1913).',
  authorIntro: {
    name: 'Rabindranath Tagore',
    years: '1861 – 1941',
    lifeDetails: 'Sinh ngày 7/5/1861 tại Calcutta, vùng Bengal (Ấn Độ). Ông là nhà thơ, nhà văn, nhạc sĩ, họa sĩ và nhà giáo dục; sáng lập trường học ở Santiniketan, sau phát triển thành Đại học Visva-Bharati.',
    careerMilestones: [
      '1910: Gitanjali (Thơ Dâng) bằng tiếng Bengal.',
      '1913: Giải Nobel Văn học; The Gardener (Người làm vườn) được công bố bằng tiếng Anh.',
      '1915: Được phong tước hiệp sĩ; năm 1919 ông từ bỏ tước hiệu để phản đối vụ thảm sát Jallianwala Bagh.',
    ],
    literaryPosition: 'Tagore có vị trí đặc biệt trong văn học Ấn Độ và thế giới; hai bài quốc ca của Ấn Độ và Bangladesh đều do ông sáng tác.',
    authorQuote: {
      quoteVi: 'Vì những vần thơ vô cùng nhạy cảm, tươi mới và đẹp đẽ, qua đó, bằng tài nghệ điêu luyện, ông đã làm cho tư tưởng thơ ca của mình, được diễn đạt bằng tiếng Anh do chính ông viết, trở thành một phần của văn học phương Tây.',
      speaker: 'Viện Hàn lâm Thụy Điển',
      speakerRole: 'lời công bố giải Nobel Văn học 1913',
      source: 'NobelPrize.org (bản dịch tiếng Việt)',
    },
  },
  work: {
    title: 'Bài thơ số 28',
    genre: 'Thơ',
    excerptLocation: 'Bài số 28, tập The Gardener (Người làm vườn)',
    circumstances: 'Thuộc tập thơ tình The Gardener, do chính Tagore chuyển từ tiếng Bengal sang tiếng Anh và công bố năm 1913. Bản tiếng Việt trong SGK là của Đào Xuân Quý.',
    mainContent: 'Nhân vật trữ tình đáp lại ánh mắt băn khoăn của người yêu: anh đã bộc lộ trọn đời mình, nhưng trái tim và tình yêu không giống viên ngọc hay đoá hoa để có thể trao đi trọn vẹn; chúng vô biên, gần gũi mà không bao giờ hiểu hết được.',
    outstandingValues: 'Triết lí sâu sắc về tình yêu và khát vọng thấu hiểu; cấu trúc giả định "nếu… chỉ là…" lặp lại rồi phủ định; hình ảnh trăng – biển, ngọc – hoa và vương quốc – nữ hoàng giàu sức gợi.',
  },
  historical: {
    origins: 'Bài thơ trong tập The Gardener.',
    circumstances: 'Công bố bằng tiếng Anh năm 1913, cùng thời điểm Tagore được trao giải Nobel.',
    timeline: 'Đầu thế kỉ XX.',
    historicalImpactOnLiterature: 'Bản tiếng Anh giúp thơ Tagore đến với độc giả phương Tây và thế giới.',
  },
  guide: [
    'Theo dõi chuỗi "If it were…" và xem mỗi lần bài thơ phủ định điều gì.',
    'Đối chiếu "life", "heart", "love": ý thơ đi từ cụ thể đến vô biên như thế nào?',
    'Đọc hai câu cuối để thấy quan hệ giữa sự gần gũi và giới hạn của việc hiểu nhau.',
  ],
  sources: ['SGK Ngữ văn 12, tập một (bản dịch Đào Xuân Quý)', 'Rabindranath Tagore, The Gardener (1913)'],
});
