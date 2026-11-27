import { WordGroup, WordItem, TextParagraph, WorkOverview, MindMapData, QuizQuestion, ReflectionPrompt } from '../types/index';
import { HAMLET_WORDS } from './hamletWords';

export { HAMLET_WORDS };

export const HAMLET_GROUPS: WordGroup[] = [
  {
    id: 1,
    name: '1. THUẬT NGỮ LÍ LUẬN VĂN HỌC',
    description: '10 thuật ngữ thi pháp bi kịch bổ trợ: bi kịch, nhân vật trung tâm, xung đột, mô-típ, biểu tượng, mỉa mai kịch tính và chủ đề.'
  },
  {
    id: 2,
    name: '2. THỂ LOẠI VÀ PHƯƠNG THỨC NGHỆ THUẬT',
    description: '7 mục chỉ dẫn sân khấu (Enter, Exit, Exeunt, Aside, Re-enter), người diễn (players) và nghịch lí (paradox) trong phương thức biểu hiện kịch.'
  },
  {
    id: 3,
    name: '3. TỪ NGỮ ĐẶC THÙ CỦA VĂN BẢN VĂN HỌC',
    description: '51 mục hình tượng nghệ thuật: chiến trận, biển khổ, roi vọt thời thế, cõi chết, công cụ giải thoát (bodkin), gánh nặng (fardels), hình mẫu lí tưởng.'
  },
  {
    id: 4,
    name: '4. CẢM XÚC VÀ TRẠNG THÁI TINH THẦN',
    description: '47 mục tâm trạng: chịu đựng (suffer), điên loạn nguy hiểm, ngập ngừng (pause), tai họa (calamity), bối rối ý chí (puzzles the will), quyết tâm và suy nghĩ.'
  },
  {
    id: 5,
    name: '5. VĂN HÓA VÀ LỊCH SỬ',
    description: '33 mục bối cảnh: triều đình (court), vận mệnh (Fortune), lời cầu nguyện (orisons), đức hạnh (honesty), nhan sắc (beauty), tu viện (nunnery).'
  },
  {
    id: 6,
    name: '6. THÀNH NGỮ LỜI DẪN VÀ CỤM CẦN HIỂU TOÀN BỘ',
    description: '38 cụm thành ngữ then chốt: there\'s the rub, mortal coil, no traveller returns, make cowards of us all, rich gifts wax poor...'
  },
  {
    id: 7,
    name: '7. TỪ ĐA NGHĨA VÀ KHÓ DỊCH',
    description: '114 mục từ then chốt và khó chuyển ngữ: To be, or not to be, question, nobler, consummation, quietus, enterprises, moment, indifferent honest...'
  }
];

export const HAMLET_OVERVIEW: WorkOverview = {
  id: 'hamlet',
  title: 'Hamlet',
  subTitle: 'Độc thoại "Sống hay không sống" & Đối thoại Ophelia (Hồi III, Cảnh 1)',
  author: 'William Shakespeare (1564 – 1616)',
  authorBio: 'Đại thi hào người Anh thời Phục Hưng, bậc thầy của kịch nghệ nhân văn phương Tây với khả năng mổ xẻ chiều sâu tâm lý và bi kịch thời đại.',
  authorDetailedBio: 'William Shakespeare (1564 – 1616) sinh tại thị trấn Stratford-upon-Avon, nước Anh. Ông là nhà thơ, nhà viết kịch và diễn viên vĩ đại nhất của văn học Anh ngữ, được tôn vinh là "Thi hào của xứ Avon" (The Bard of Avon). Sự nghiệp đồ sộ của ông gồm 39 vở kịch, 154 bài Sonnet và 2 trường ca mẫu mực. Cuộc đời và sáng tác của Shakespeare chia làm 4 chặng rõ rệt: thời kỳ đầu (1590–1594) với kịch lịch sử và hài kịch trẻ trung giàu chất thơ; thời kỳ thứ hai (1595–1600) với đỉnh cao hài kịch lãng mạn và kịch lịch sử thuần thục; thời kỳ thứ ba (1601–1608) – thời kỳ hoàng kim của các kiệt tác bi kịch bất hủ (Hamlet, Othello, King Lear, Macbeth) phơi bày sự sụp đổ của lý tưởng nhân văn trước thực tại đen tối; thời kỳ cuối (1609–1613) với kịch truyền kỳ (Romance) hướng đến sự hòa giải và dung thứ cao thượng.',
  
  // PHẦN GIỚI THIỆU TÁC GIẢ (Gộp đầy đủ: Cuộc đời chi tiết, Dấu mốc sự nghiệp, Vị trí văn học sử, Một câu nhận định tiêu biểu)
  authorIntro: {
    name: 'William Shakespeare',
    years: '1564 – 1616',
    lifeDetails: 'William Shakespeare sinh ra tại thị trấn Stratford-upon-Avon (Warwickshire, nước Anh) trong một gia đình thương gia khá giả, thân phụ là John Shakespeare (thợ làm găng tay và từng giữ chức Thị trưởng Stratford) và thân mẫu là Mary Arden (dòng dõi quý tộc nông thôn). Ông theo học tại Trường Văn phạm King\'s New School, tích lũy vốn học vấn uyên thâm về văn phạm Latin, thuật hùng biện cổ điển La Mã và văn học kinh điển phương Tây (Ovid, Seneca, Plautus). Năm 1582 (18 tuổi), ông kết hôn với Anne Hathaway và có ba người con (Susanna cùng cặp sinh đôi Hamnet và Judith). Cuối thập niên 1580, Shakespeare rời quê hương lên thủ đô London lập nghiệp – mở ra thời kỳ vàng son phi thường trong lịch sử kịch nghệ Anh quốc và thế giới.',
    careerMilestones: [
      'Giai đoạn khởi đầu (1589 – 1594): Gia nhập các đoàn kịch London với tư cách diễn viên kiêm soạn giả; khẳng định tài năng qua các vở kịch lịch sử đầu tay (Henry VI, Richard III) và hài kịch dí dỏm "Hài kịch của những sự nhầm lẫn" (The Comedy of Errors).',
      'Giai đoạn thăng hoa & Nhà hát Quả Cầu (1594 – 1600): Trở thành cổ đông sáng lập đoàn kịch danh giá Lord Chamberlain’s Men (sau này là King’s Men); sáng tác các kiệt tác hài kịch lãng mạn bất hủ (Giấc mộng đêm hè, Người lái buôn thành Venice, Mười hai đêm) và bi kịch tình yêu vĩ đại "Romeo và Juliet".',
      'Giai đoạn hoàng kim của các đại bi kịch triết học (1601 – 1608): Đạt đỉnh cao chói lọi của văn học nhân loại với bộ tứ đại bi kịch: Hamlet (1601), Othello (1604), Vua Lear (1606) và Macbeth (1606) – mổ xẻ cuộc khủng hoảng của lý tưởng nhân văn Phục Hưng trước hiện thực phong kiến đen tối.',
      'Giai đoạn kịch truyền kỳ & Hòa giải (1608 – 1613): Viết các vở kịch lãng mạn huyền thoại giàu triết lý vị tha và sự cứu chuộc (Truyện cổ mùa đông, Giông tố - The Tempest) trước khi trở về an hưởng tuổi già thanh thản tại quê nhà Stratford.'
    ],
    literaryPosition: 'William Shakespeare được toàn nhân loại tôn vinh là Đại thi hào vĩ đại nhất của văn học Anh ngữ và Nhà viết kịch kiệt xuất nhất mọi thời đại ("Thi hào xứ Avon" - The Bard of Avon). Ông là đỉnh cao rực rỡ của phong trào Phục Hưng phương Tây, người đã cách mạng hóa ngôn ngữ tiếng Anh bằng việc bổ sung hơn 1.700 từ vựng và thành ngữ mới. Tác phẩm của ông được dịch ra mọi ngôn ngữ văn minh và được dàn dựng liên tục trên khắp các sân khấu toàn cầu suốt hơn 4 thế kỷ qua.',
    authorQuote: {
      speaker: 'Ben Jonson',
      speakerRole: 'Nhà viết kịch cùng thời và đối thủ văn học lớn của Shakespeare',
      source: 'Bài thơ tưởng niệm khắc trên Tuyển tập kịch First Folio (1623)',
      quoteVi: 'Shakespeare không thuộc về một thời đại, mà thuộc về mọi thời đại!'
    }
  },

  // PHẦN GIỚI THIỆU TÁC PHẨM (Gộp đầy đủ: Hoàn cảnh sáng tác, Nội dung chính ngắn gọn, Giá trị tư tưởng & nghệ thuật nổi bật)
  workIntro: {
    title: 'Hamlet (Bi kịch chàng Hamlet, Hoàng tử Đan Mạch)',
    genre: 'Bi kịch Phục Hưng (Renaissance Tragedy) — Kịch thơ ngũ âm không vần (Blank Verse)',
    excerptLocation: 'Hồi III, Cảnh 1 — Một gian phòng trong lâu đài Elsinore, Đan Mạch',
    circumstances: 'Vở kịch được sáng tác vào khoảng năm 1599 – 1601, thời điểm giao thời đầy biến động của xã hội Anh cuối triều đại Nữ hoàng Elizabeth I. Về nguồn gốc văn học, tác giả kế thừa cốt truyện từ biên niên sử Bắc Âu thế kỷ 12 của Saxo Grammaticus (Gesta Danorum – hoàng tử Amleth mưu trí giả điên báo thù người chú sát phụ đoạt ngôi) qua bản dịch của Belleforest và vở kịch tiền thân "Ur-Hamlet" thất lạc. Về hoàn cảnh cá nhân, cái chết của người con trai duy nhất Hamnet (năm 1596, khi mới 11 tuổi) cùng sự ra đi của thân phụ John Shakespeare (năm 1601) đã để lại nỗi u uất sâu sắc, thôi thúc Shakespeare viết nên kiệt tác triết học về sự hữu hạn của đời người và món nợ danh dự giữa người sống với người chết cho đoàn kịch Lord Chamberlain’s Men công diễn tại nhà hát Quả Cầu (Globe Theatre).',
    mainContent: 'Vở bi kịch kể về Hoàng tử Đan Mạch Hamlet nhận lệnh từ hồn ma vua cha báo thù người chú Claudius đã hạ độc cướp ngôi và cưới Hoàng hậu. Hamlet giả điên để dò xét sự thật, dùng vở kịch "Cái bẫy chuột" (The Mousetrap) để thử lòng vua chú. Vở kịch kết thúc bằng sự sụp đổ của toàn bộ triều đình nhưng nhân phẩm và chân lý của người anh hùng nhân văn đã được khẳng định. Trọng tâm đoạn trích Hồi III, Cảnh 1 khắc họa màn độc thoại nội tâm kinh điển "To be, or not to be" (Sống hay không sống) khi Hamlet giằng xé giữa nhẫn nhục chịu đựng hay đứng lên tiêu diệt tội ác, cùng màn đối thoại giông bão với Ophelia ("Get thee to a nunnery") để cảnh tỉnh nàng trước chốn cung đình dối trá.',
    outstandingValues: '• Giá trị tư tưởng: Khắc họa trọn vẹn bi kịch của người khổng lồ thời đại Phục Hưng mang tư tưởng nhân văn cao đẹp nhưng đơn độc trước một hiện thực phong kiến tha hóa ("thời đại đã đảo điên, nghiêng ngửa"). Tác phẩm là biểu tượng muôn đời cho sự thức tỉnh của ý thức cá nhân, tinh thần hoài nghi khoa học và trách nhiệm đạo đức cao cả của người trí thức trước thời cuộc.\n• Giá trị nghệ thuật: Đỉnh cao mẫu mực của thể loại bi kịch kịch thơ phương Tây; nghệ thuật độc thoại nội tâm (Soliloquy) chuyển hóa thành công cụ giải phẫu tâm lý vi diệu; ngôn ngữ kịch thơ ngũ âm không vần (Blank Verse) uyển chuyển biến hóa; hệ thống ẩn dụ biểu tượng đa tầng (biển khổ, gánh nặng trần gian, mũi dùi giải thoát, cõi vô định huyền bí).',
    workQuote: {
      speaker: 'Victor Hugo',
      speakerRole: 'Đại văn hào Pháp, tác giả "Những người khốn khổ"',
      source: 'Chuyên luận văn học "William Shakespeare" (1864)',
      quoteVi: 'Hamlet là bi kịch của ý thức con người... Chàng chính là sự nghi ngờ khủng khiếp và tráng lệ của tâm thức trước định mệnh.'
    }
  },

  genre: 'Bi kịch Phục Hưng (Renaissance Tragedy) — Kịch thơ ngũ âm không vần (Blank Verse)',
  excerptLocation: 'Hồi III, Cảnh 1 — Một gian phòng trong lâu đài Elsinore, Đan Mạch',
  
  // MỤC DUY NHẤT: BỐI CẢNH LỊCH SỬ (trình bày chi tiết theo 4 ý yêu cầu)
  historicalContextSections: {
    origins: 'Cốt truyện của vở kịch bắt nguồn từ biên niên sử Bắc Âu thế kỷ 12 của nhà chép sử Saxo Grammaticus (tác phẩm Gesta Danorum – Hành trạng người Đan Mạch, kể về chàng hoàng tử Amleth mưu trí giả điên để trả thù người chú Fenge đã sát hại cha cướp ngôi và lấy mẹ chàng). Câu chuyện sau đó được học giả người Pháp François de Belleforest đưa vào tập sách Histoires Tragiques (1570), và một vở kịch tiền thân đã thất lạc mang tên "Ur-Hamlet" (được cho là của Thomas Kyd) từng công diễn tại London cuối thập niên 1580. Shakespeare đã tiếp thu mô-típ trả thù dân gian này và chuyển hóa hoàn toàn từ một câu chuyện thanh trừng đẫm máu đơn giản thành một kiệt tác bi kịch nhân văn mang tầm vóc triết học sâu sắc bậc nhất lịch sử nhân loại.',
    circumstances: 'Vở kịch được viết trong bối cảnh cá nhân đầy u uất và mất mát: người con trai duy nhất của Shakespeare là Hamnet qua đời đột ngột vào năm 1596 khi mới 11 tuổi, tiếp đó là sự ra đi của thân phụ John Shakespeare vào năm 1601. Những nỗi đau xé lòng này thôi thúc tác giả đào sâu suy ngẫm về sự hữu hạn của đời người, cái chết và món nợ đạo lý giữa cha và con. Shakespeare viết Hamlet cho đoàn kịch của mình (Lord Chamberlain’s Men) biểu diễn tại nhà hát Quả Cầu (Globe Theatre) bên bờ sông Thames. Vở kịch hướng đến phục vụ công chúng rộng rãi của thành London – từ những khán giả bình dân đứng ở sân khấu (groundlings) cho đến tầng lớp quý tộc, học giả và triều đình hoàng gia – nhằm mổ xẻ cuộc khủng hoảng niềm tin và nỗi giằng xé tinh thần của con người trước một thời đại đầy biến động.',
    timeline: 'Vở kịch được sáng tác vào khoảng năm 1599 – 1601 (đăng ký xuất bản vào Stationers’ Register năm 1602). Đây là thời điểm lịch sử bản lề đầy bất an: những năm cuối triều đại Nữ hoàng Elizabeth I chuẩn bị chuyển giao sang triều đại Vua James I (đầu thời kỳ Jacobean). Chế độ phong kiến quân chủ Anh bước vào giai đoạn suy thoái trầm trọng, Nữ hoàng tuổi cao không có người kế vị trực hệ, xung đột tôn giáo gay gắt, mạng lưới mật thám bủa vây cung đình, vụ chính biến nổi loạn của Bá tước Essex bị xử tử năm 1601, và sự trỗi dậy của kinh tế tư bản sơ khai kéo theo sự tha hóa của đạo đức vì tiền tài và danh vọng.',
    historicalImpactOnLiterature: 'Hiện thực lịch sử đen tối và sự đảo điên của trật tự vương triều đã giáng một đòn chí tử vào niềm tin lạc quan ngây thơ thời kỳ đầu Phục Hưng (vốn ca ngợi con người là thước đo vạn vật trong một vũ trụ hài hòa). Trí thức thời đại nhận ra rằng "thời đại đã đảo điên, nghiêng ngửa" (The time is out of joint) và thế giới như "một nhà tù", một "khu vườn hoang cỏ dại mọc ngổn ngang". Bối cảnh lịch sử ấy đã chi phối sâu sắc tư tưởng, nội dung và nghệ thuật của tác phẩm: đưa Chủ nghĩa Nhân văn Phục Hưng bước vào giai đoạn tự vấn phản tỉnh sâu sắc. Về nội dung, tác phẩm biến mâu thuẫn báo thù cá nhân thành cuộc xung đột mang tầm vóc thời đại giữa Lý tưởng Nhân văn cao đẹp với Toàn bộ trật tự phong kiến mục ruỗng, gian xảo. Về nghệ thuật, Shakespeare đã lột xác hoàn toàn thể loại Bi kịch Trả thù (Revenge Tragedy) truyền thống: chuyển trọng tâm từ những màn chém giết bạo lực giật gân sang bi kịch tự vấn nội tâm tinh vi qua hình thức độc thoại nội tâm (Soliloquy) và thể thơ kịch ngũ âm không vần (Blank Verse) uyển chuyển bậc thầy.'
  },
  
  // Chuỗi tổng hợp mạch Bối cảnh lịch sử
  historicalContext: '• BỐI CẢNH RA ĐỜI CỦA TÁC PHẨM:\nCốt truyện bắt nguồn từ biên niên sử Bắc Âu thế kỷ 12 của Saxo Grammaticus (Gesta Danorum – kể về hoàng tử Amleth mưu trí giả điên báo thù người chú Fenge giết cha đoạt ngôi), qua bản chuyển dịch của Belleforest và vở kịch tiền thân "Ur-Hamlet". Shakespeare đã tiếp thu mô-típ trả thù dân gian để chuyển hóa thành kiệt tác bi kịch triết học sâu sắc bậc nhất lịch sử nhân loại.\n\n• HOÀN CẢNH SÁNG TÁC (Tác giả viết trong hoàn cảnh nào, vì sao viết, viết cho ai):\nĐược viết trong nỗi đau buồn sâu sắc khi con trai duy nhất Hamnet mất năm 1596 (11 tuổi) và thân phụ John Shakespeare qua đời năm 1601. Shakespeare viết Hamlet cho đoàn kịch Lord Chamberlain’s Men công diễn tại nhà hát Quả Cầu (Globe Theatre) bên sông Thames, hướng tới đông đảo công chúng London từ thứ dân đến giới quý tộc, học giả để mổ xẻ cuộc khủng hoảng niềm tin của con người trước một thời đại đảo điên.\n\n• BỐI CẢNH THỜI GIAN (Giai đoạn lịch sử, thời điểm cụ thể):\nSáng tác vào khoảng năm 1599 – 1601, những năm cuối triều đại Nữ hoàng Elizabeth I chuẩn bị chuyển sang triều đại James I. Đây là thời kỳ suy thoái của chế độ phong kiến quân chủ: triều đình bất an về người kế vị, xung đột tôn giáo ngấm ngầm, mạng lưới mật thám bủa vây cung đình, vụ chính biến của Bá tước Essex (1601), và kinh tế tư bản sơ khai trỗi dậy làm băng hoại đạo đức xã hội.\n\n➔ TÁC ĐỘNG CỦA BỐI CẢNH LỊCH SỬ ĐẾN TƯ TƯỞNG, NỘI DUNG VÀ NGHỆ THUẬT (Lịch sử tác động đến tư tưởng văn học):\nHiện thực đen tối làm sụp đổ chủ nghĩa lạc quan Phục Hưng ngây thơ, đưa chủ nghĩa nhân văn vào giai đoạn khủng hoảng và thức tỉnh bản ngã. Xã hội được ví như "một nhà tù" và "thời đại đã đảo điên, nghiêng ngửa" (The time is out of joint). Tác động này đã nâng tầm thể loại Bi kịch Trả thù cổ điển thành Bi kịch Nhân văn mang tầm vóc vũ trụ: thay thế hành động bạo lực thô ráp bằng bi kịch tự vấn bản thể luận ("To be, or not to be"), khẳng định nhân phẩm và sự thức tỉnh của ý thức cá nhân thông qua nghệ thuật độc thoại nội tâm (Soliloquy) và kịch thơ ngũ âm không vần (Blank Verse) đạt đỉnh cao mẫu mực.',
  
  creationCircumstances: 'Vở kịch được viết vào khoảng năm 1599 – 1601, thời điểm giao thời đầy bất an của xã hội Anh. Về nguồn gốc văn học, Shakespeare kế thừa cốt truyện từ biên niên sử Đan Mạch thế kỷ 12 của Saxo Grammaticus (Gesta Danorum – kể về hoàng tử Amleth giả điên phục thù kẻ cướp ngôi), đồng thời chịu ảnh hưởng từ vở kịch Ur-Hamlet thất lạc. Về phương diện cá nhân, cái chết của người con trai duy nhất Hamnet vào năm 1596 (khi mới 11 tuổi) cùng sự ra đi của thân phụ John Shakespeare năm 1601 đã để lại dấu ấn u hoài sâu sắc, thôi thúc Shakespeare đào sâu suy ngẫm về sự hữu hạn của đời người và món nợ danh dự giữa người sống với người chết.',
  mainContent: '• Toàn bộ tác phẩm: Kể về nỗi trăn trở và hành trình thực hiện lời thề báo thù của Hoàng tử Đan Mạch Hamlet sau khi hồn ma vua cha hiện về báo mộng việc bị người em ruột Claudius hạ độc cướp ngôi và lấy Hoàng hậu. Hamlet giả điên để dò xét thật giả, dàn dựng vở kịch trong kịch (The Mousetrap) để thử lòng vua chú. Vở kịch kết thúc bằng một trường đoạn bi thảm khi toàn bộ cung đình sụp đổ, song chân lý và nhân phẩm của người anh hùng nhân văn đã được khẳng định trước lịch sử.\n• Trọng tâm đoạn trích Hồi III, Cảnh 1: Vua Claudius và quan đại thần Polonius bí mật mai phục rình mò cuộc gặp giữa Hamlet và Ophelia. Hamlet xuất hiện trong trạng thái độc thoại nội tâm kinh điển ("To be, or not to be") – trăn trở giữa sống nhẫn nhục hay đứng lên chống lại biển khổ, nỗi sợ thế giới bên kia khiến ý chí chùn bước. Tiếp đó là cuộc đối thoại giông bão với Ophelia ("Get thee to a nunnery"), nơi Hamlet cay đắng xua đuổi người yêu để bảo vệ nàng khỏi chốn cung đình dối trá, đồng thời phơi bày sự tha hóa của đức hạnh trước nhan sắc.',
  outstandingValues: '• Giá trị tư tưởng: Khắc họa trọn vẹn bi kịch của người khổng lồ thời đại Phục Hưng mang tư tưởng nhân văn cao đẹp nhưng đơn độc trước hiện thực đen tối. Hamlet trở thành biểu tượng muôn đời cho sự trỗi dậy của ý thức tự giác cá nhân, tinh thần hoài nghi khoa học và trách nhiệm đạo đức cao cả của trí thức trước thời cuộc.\n• Giá trị thi pháp nghệ thuật: Nghệ thuật sử dụng kịch thơ ngũ âm không vần (Blank Verse) đạt đến độ điêu luyện bậc thầy; hình thức độc thoại nội tâm (Soliloquy) chuyển hóa thành công cụ giải phẫu tâm lý vi diệu; thủ pháp đối lập gay gắt giữa vẻ hào nhoáng cung đình và tội ác ngấm ngầm; hệ thống biểu tượng thi ca đa tầng nghĩa (biển khổ, gánh nặng, mũi dùi, cõi chết chưa ai từng trở lại).',
  difficultAllusions: [
    {
      term: 'Bodkin (Mũi dùi / Dao găm nhỏ)',
      explanation: 'Trong câu "When he himself might his quietus make / With a bare bodkin?". Từ thời Elizabeth chỉ một dụng cụ kim loại nhọn may vá hoặc một loại dao găm ngắn; Shakespeare dùng để làm nổi bật sự mỏng manh trớ trêu của sinh mạng con người: chỉ cần một mũi dùi nhỏ bé cũng đủ kết thúc mọi dằn vặt của cả một kiếp người.'
    },
    {
      term: 'Quietus (Sự thanh toán / Giải thoát dứt điểm)',
      explanation: 'Thuật ngữ pháp lý - tài chính thời Elizabeth (từ gốc Latin quietus est = đã được thanh thản / hết nợ), dùng để chỉ chứng thư kết toán mọi sổ sách và nợ nần. Ở đây, Shakespeare dùng như một ẩn dụ độc đáo cho cái chết: cái chết là sự thanh toán sòng phẳng, dứt điểm mọi món nợ và cay đắng của trần gian.'
    },
    {
      term: 'Nunnery (Tu viện / Chốn lánh đời)',
      explanation: 'Trong điệp khúc Hamlet nhắc đi nhắc lại với Ophelia: "Get thee to a nunnery". Từ này chứa đựng hàm ý hai tầng nghĩa sâu cay thời Phục Hưng: vừa là tu viện thanh sạch để Ophelia tránh xa mầm mống tội lỗi trần thế, vừa là tiếng lóng mỉa mai của dân thành London thời đó chỉ chốn nhơ bẩn, phản ánh nỗi ghê sợ tột cùng của Hamlet trước sự giả dối của cung đình.'
    },
    {
      term: 'Slings and arrows of outrageous fortune (Những tràng đá và mũi tên của số mệnh bạo tàn)',
      explanation: 'Ẩn dụ chiến trận tầm xa cổ điển: hình dung số mệnh như một kẻ thù hung bạo đang dồn dập bắn tên, ném đá vào con người. Điều này nhấn mạnh con người trong thế giới phong kiến là nạn nhân thụ động của những tai ương bất ngờ ngoài tầm kiểm soát.'
    },
    {
      term: 'Sea of troubles (Biển khổ trần gian)',
      explanation: 'Một ẩn dụ phá cách táo bạo (mixed metaphor): "Or to take arms against a sea of troubles" (Cầm vũ khí chống lại cả một đại dương giông bão). Dù dùng vũ khí đối chọi biển khơi là điều bất khả kháng về mặt vật lý, nhưng về mặt ý chí, nó thể hiện tư thế kiên cường dám đối đầu đến cùng với muôn vàn nghịch cảnh.'
    },
    {
      term: 'Mortal coil (Lốt xác phàm trần / Cuộn dây rối ren kiếp người)',
      explanation: 'Trong câu "When we have shuffled off this mortal coil". Từ "coil" vừa có nghĩa là sự huyên náo, hỗn độn của cuộc đời, vừa gợi hình ảnh lớp vỏ xác thịt bao bọc linh hồn. Trút bỏ "mortal coil" là giải thoát khỏi nỗi nhọc nhằn của thân phận con người.'
    },
    {
      term: 'The undiscover\'d country from whose bourn no traveller returns',
      explanation: 'Ẩn dụ triết học kinh điển về cõi chết: một miền đất chưa từng được thám hiểm mà biên cương (bourn) của nó không một lữ khách nào từng quay trở lại để kể lại. Nỗi sợ trước ẩn số vĩnh hằng này chính là rào cản khiến ý chí con người ngập ngừng, làm cho những hành động táo bạo bị chùn bước.'
    }
  ],

  // PHẦN NHẬN XÉT VỀ TÁC GIẢ & TÁC PHẨM (Viết ngắn gọn, tiếng Việt, ghi rõ tên người nhận định và nguồn)
  authorReview: {
    generalReview: 'William Shakespeare là đỉnh cao chói lọi nhất của văn học thời kỳ Phục Hưng và toàn bộ nền văn học Anh ngữ. Các tác phẩm của ông thể hiện sự thấu thị phi thường về tâm lý con người, năng lực ngôn từ biến hóa vô song và tầm nhìn triết học vượt thời đại. Trong đó, vở bi kịch Hamlet là kiệt tác vĩ đại nhất, nơi tư tưởng nhân văn sâu sắc hòa quyện cùng nghệ thuật kịch trường bậc thầy.',
    notableQuotes: [
      {
        speaker: 'Ben Jonson',
        speakerRole: 'Nhà viết kịch cùng thời và đối thủ văn học lớn của Shakespeare',
        source: 'Bài thơ khắc ghi trên Tuyển tập kịch First Folio (1623)',
        quoteVi: 'Shakespeare không thuộc về một thời đại, mà thuộc về mọi thời đại!'
      },
      {
        speaker: 'Victor Hugo',
        speakerRole: 'Đại văn hào Pháp, tác giả "Những người khốn khổ"',
        source: 'Chuyên luận "William Shakespeare" (1864)',
        quoteVi: 'Hamlet là bi kịch của ý thức con người... Chàng chính là sự nghi ngờ khủng khiếp và tráng lệ của tâm thức trước định mệnh.'
      },
      {
        speaker: 'Harold Bloom',
        speakerRole: 'Giáo sư Nhân văn Đại học Yale, nhà phê bình phương Tây lỗi lạc',
        source: 'Chuyên khảo "Shakespeare: The Invention of the Human" (1998)',
        quoteVi: 'Hamlet là nhân vật có chiều sâu tự vấn nội tâm lớn nhất trong toàn bộ văn học thế giới; qua chàng, Shakespeare đã dạy cho nhân loại cách lắng nghe chính tư duy của chính mình.'
      },
      {
        speaker: 'Samuel Taylor Coleridge',
        speakerRole: 'Nhà thơ và nhà lý luận phê bình Lãng mạn hàng đầu nước Anh',
        source: 'Chuyên đề "Lectures on Shakespeare" (1811–1812)',
        quoteVi: 'Ở Hamlet, Shakespeare đã nêu bật đòi hỏi đạo đức thiết yếu về sự cân bằng giữa việc chú tâm vào thế giới bên ngoài với sự trầm tư về những xung động bên trong tâm hồn.'
      }
    ]
  },

  // HƯỚNG DẪN ĐỌC HIỆU QUẢ (Thay thế mục Các vấn đề trọng tâm nên chú ý khi đọc)
  effectiveReadingGuide: [
    '1. Đọc đối chiếu vi mô song ngữ câu theo dòng (Line-by-line Bilingual Comparison): Tận dụng bảng đọc song ngữ để so sánh từng dòng nguyên tác tiếng Anh thời Phục Hưng với bản dịch SGK Ngữ văn 11; nhận diện những từ ngữ cổ giàu sắc thái đa nghĩa và các dị biệt dịch thuật.',
    '2. Lắng nghe nhịp điệu kịch thơ ngũ âm không vần (Blank Verse Cadence): Cảm thụ nhịp điệu Iambic Pentameter (nhịp năm âm i-am-bơ) khi Hamlet độc thoại; nhịp thơ biến đổi linh hoạt theo từng cơn giông bão cảm xúc và sự ngập ngừng trăn trở của nhân vật.',
    '3. Tra cứu 7 tầng chú giải ngữ nghĩa và văn hóa lịch sử: Bấm trực tiếp vào các từ khóa được đánh dấu màu (honesty, bodkin, quietus, mortal coil, bourn) để nắm bắt chiều sâu triết học, điển tích pháp lý và bối cảnh thời đại mà bản dịch tiếng Việt không thể truyền tải trọn vẹn trong một từ.',
    '4. Đặt phát ngôn vào dòng chảy Bối cảnh lịch sử và Tư tưởng thời đại: Đặt từng suy nghĩ của Hamlet vào bối cảnh thời kỳ chuyển giao đầy khủng hoảng của nước Anh cuối thế kỷ 16 để thấu hiểu vì sao một hoàng tử nhân văn tài hoa lại rơi vào trạng thái bế tắc, hoài nghi trước "thời đại đảo điên".',
    '5. Tự vấn và đối thoại phản biện (Reflective Journaling): Đặt bản thân vào tình thế lựa chọn bản thể của Hamlet ("Sống hay không sống", hành động hay nhẫn nhục) và thực hiện các câu hỏi suy ngẫm sau đọc để chuyển hóa văn bản thành bài học nhân sinh sâu sắc.'
  ],

  readingFocus: [
    'Bảng từ vựng mở rộng 300 mục gồm 290 từ và cụm từ trong Hồi III Cảnh 1 của HAMLET SONG NGỮ và 10 thuật ngữ lí luận văn học bổ trợ.',
    'Bốn trường nghĩa lớn: đau khổ và áp bức (heartache, calamity, whips, scorns, oppressor); chiến đấu và hành động (slings, arrows, take arms, opposing); cái chết và thế giới bên kia (sleep, dream, mortal coil, undiscover\'d country); và suy nghĩ – do dự (conscience, thought, resolution, pause).',
    'Hình thức nghệ thuật độc thoại nội tâm (Soliloquy) và chuyển tiếp sang đối thoại (Dialogue) với Ô-phê-li-a; chỉ dẫn sân khấu (Enter, Exit, Exeunt, Aside, Re-enter).',
    'Lưu ý từ ngữ thời Shakespeare và ngữ nghĩa lịch sử: honesty (đức hạnh, trinh khiết), moment (tầm quan trọng, tầm vóc), quietus (sự giải thoát cuối cùng), bodkin (mũi dùi), fardels (gánh nặng), contumely (hống hách), bourn (biên cương).',
    'Bản dịch tiếng Việt đối chiếu của SGK Ngữ văn 11: phân biệt rõ đoạn có bản dịch SGK và phần mở rộng chưa có đoạn Việt đối ứng.'
  ],
  sources: [
    'S1: HAMLET SONG NGỮ(1).docx, bảng song ngữ cột tiếng Anh và cột tiếng Việt (Hồi III Cảnh 1).',
    'S2: Hamlet-Tu-vung-chuan-hoa.docx, nguồn của 10 thuật ngữ Nhóm 1 và mẫu cấu trúc phân nhóm.',
    'William Shakespeare, The Tragedy of Hamlet, Prince of Denmark (Folger Shakespeare Library / Arden Shakespeare, Act 3, Scene 1).',
    'SGK Ngữ văn 11 Kết nối tri thức với cuộc sống (Bài "Nhân vật và xung đột trong bi kịch") - NXB Giáo dục Việt Nam.',
    'Bản dịch tiếng Việt của Dịch giả Bùi Ý, Đào Anh Kha, Bùi Phụng.'
  ]
};

export const HAMLET_PARAGRAPHS: TextParagraph[] = [
  {
    id: 'H-P01',
    speaker: 'VUA, RÔ-DEN-CRAN, GHIN-ĐƠN-XTƠN, HOÀNG HẬU',
    stageDirection: '[Vua, hoàng hậu, Pô-lô-ni-út, Ô-phê-li-a, Rô-den-cran và Ghin-đơn-xtơn ra.]',
    enText: 'KING CLAUDIUS\nAnd can you, by no drift of circumstance,\nGet from him why he puts on this confusion,\nGrating so harshly all his days of quiet\nWith turbulent and dangerous lunacy?\n\nROSENCRANTZ\nHe does confess he feels himself distracted;\nBut from what cause he will by no means speak.\n\nGUILDENSTERN\nNor do we find him forward to be sounded,\nBut, with a crafty madness, keeps aloof,\nWhen we would bring him on to some confession\nOf his true state.\n\nQUEEN GERTRUDE\nDid he receive you well?\n\nROSENCRANTZ\nMost like a gentleman.\n\nGUILDENSTERN\nBut with much forcing of his disposition.\n\nROSENCRANTZ\nNiggard of question; but, of our demands,\nMost free in his reply.',
    viText: 'VUA – Thế trong khi chuyện trò cùng thái tử, các khanh lại không lựa được cơ hội nào để tìm hiểu tại sao người rối loạn tâm thần, để cho chuỗi ngày xanh êm đẹp bị tan nát vì những cơn điên dữ dội, hiểm nghèo hay sao?\n\nRÔ-DEN-CRAN – Tâu bệ hạ, thái tử cũng biết mình bị mất trí, nhưng duyên do tại đâu thì nhất định người không nói.\n\nGHIN-ĐƠN-XTƠN – Thực ra thì thái tử cũng không để cho tìm hiểu sâu hơn. Người cứ đánh trống lảng bằng những cơn điên khôn khéo, mỗi khi chúng thần tìm cách gợi người tỏ bày thực trạng tâm hồn mình.\n\nHOÀNG HẬU – Thái tử tiếp các khanh có tử tế không?\n\nRÔ-DEN-CRAN – Thưa, thật đúng như một người lịch thiệp.\n\nGHIN-ĐƠN-XTƠN – Nhưng bên trong vẫn có vẻ gì gượng gạo.\n\nRÔ-DEN-CRAN – Người hỏi rất ít, nhưng trả lời những câu hỏi của chúng thần thì nhu mì dễ dàng.',
    hasTranslation: true,
    translationNote: 'Mở đầu cảnh: Vua Claudius dò xét tình trạng tâm thần của Hamlet thông qua hai kẻ thám tử cung đình.',
    wordIds: [
      'HAM-18', 'HAM-69', 'HAM-70', 'HAM-71', 'HAM-72', 'HAM-73', 'HAM-74', 'HAM-75', 'HAM-113',
      'HAM-116', 'HAM-149', 'HAM-150', 'HAM-187', 'HAM-188', 'HAM-189', 'HAM-190', 'HAM-191', 'HAM-192',
      'HAM-204', 'HAM-240', 'HAM-241', 'HAM-242', 'HAM-243', 'HAM-244', 'HAM-245'
    ]
  },
  {
    id: 'H-P02',
    speaker: 'HOÀNG HẬU, RÔ-DEN-CRAN, PÔ-LÔ-NI-ÚT, VUA',
    enText: 'QUEEN GERTRUDE\nDid you assay him? To any pastime?\n\nROSENCRANTZ\nMadam, it so fell out, that certain players\nWe o\'er-raught on the way: of these we told him;\nAnd there did seem in him a kind of joy\nTo hear of it: they are about the court,\nAnd, as I think, they have already order\nThis night to play before him.\n\nLORD POLONIUS\n\'Tis most true:\nAnd he beseech\'d me to entreat your majesties\nTo hear and see the matter.\n\nKING CLAUDIUS\nWith all my heart; and it doth much content me\nTo hear him so inclined.\nGood gentlemen, give him a further edge,\nAnd drive his purpose on to these delights.\n\nROSENCRANTZ\nWe shall, my lord.\n(Exeunt ROSENCRANTZ and GUILDENSTERN)',
    viText: 'HOÀNG HẬU – Thế các khanh có kiếm cách gì cho thái tử tiêu khiển không?\n\nRÔ-DEN-CRAN – Tâu lệnh bà, trên đường đi tình cờ chúng thần gặp một bọn đào kép. Chúng thần có thưa bày và thái tử tỏ vẻ vui thích lắm. Bọn họ hiện ở quanh quẩn trong cung này và hình như đã nhận được lệnh trình diễn đêm nay hầu thái tử.\n\nPÔ-LÔ-NI-ÚT – Thưa, đúng như vậy. Chính thái tử có khẩn khoản nhờ thần mời bệ hạ và lệnh bà tới ngự lãm đêm nay.\n\nVUA – Trẫm rất vui lòng. Trẫm hài lòng khi biết thái tử tìm được nguồn thích thú như vậy. Các khanh ạ, nên khuyến khích thêm thái tử nữa vào những trò giải trí ấy.\n\nRÔ-DEN-CRAN – Tâu bệ hạ, chúng thần xin tuân thượng lệnh.\n(Rô-den-cran và Ghin-đơn-xtơn vào.)',
    hasTranslation: true,
    translationNote: 'Chi tiết gài bẫy kịch: đoàn kịch xuất hiện chuẩn bị cho cảnh kịch trong kịch (play-within-a-play).',
    wordIds: [
      'HAM-12', 'HAM-13', 'HAM-76', 'HAM-77', 'HAM-114', 'HAM-117', 'HAM-118', 'HAM-119',
      'HAM-151', 'HAM-152', 'HAM-153', 'HAM-193', 'HAM-194', 'HAM-195', 'HAM-196', 'HAM-218',
      'HAM-246', 'HAM-247', 'HAM-248', 'HAM-249'
    ]
  },
  {
    id: 'H-P03',
    speaker: 'VUA, HOÀNG HẬU, Ô-PHÊ-LI-A',
    enText: 'KING CLAUDIUS\nSweet Gertrude, leave us too;\nFor we have closely sent for Hamlet hither,\nThat he, as \'twere by accident, may here\nAffront Ophelia:\nHer father and myself, lawful espials,\nWill so bestow ourselves that, seeing, unseen,\nWe may of their encounter frankly judge,\nAnd gather by him, as he is behaved,\nIf \'t be the affliction of his love or no\nThat thus he suffers for.\n\nQUEEN GERTRUDE\nI shall obey you.\nAnd for your part, Ophelia, I do wish\nThat your good beauties be the happy cause\nOf Hamlet\'s wildness: so shall I hope your virtues\nWill bring him to his wonted way again,\nTo both your honours.\n\nOPHELIA\nMadam, I wish it may.\n(Exit QUEEN GERTRUDE)',
    viText: 'VUA – Ái khanh hậu, xin mời ái khanh cũng lui lui. Trẫm đã ra mật lệnh cho tìm Hăm-lét tới đây, làm như thể tình cờ y bắt gặp Ô-phê-li-a ở nơi này. Trẫm sẽ đích thân cùng tướng công Pô-lô-ni-út, như hai thám tử hợp pháp, ngồi vào một nơi kín, nhìn thấy hết mà không ai nhìn thấy mình, để tận mắt quan sát mọi cử chỉ của y qua cuộc gặp gỡ, xem có phải chính bệnh tương tư là nguyên nhân làm y quẫn trí chăng.\n\nHOÀNG HẬU – Xin vâng lệnh bệ hạ, còn Ô-phê-li-a con, ta mong rằng chính nhan sắc yêu kiều của con là nguyên nhân tốt lành của bệnh hoạn của Hăm-lét và ta hi vọng đức hạnh của con sẽ làm cho nó trở lại bình thường vì danh dự của cả hai con đấy!\n\nÔ-PHÊ-LI-A – Tâu lệnh bà, con cũng mong như thế.\n(Hoàng hậu vào.)',
    hasTranslation: true,
    translationNote: 'Môi trường cung đình rình rập (court) và mối quan hệ giữa nhan sắc – đức hạnh (beauty & virtues).',
    wordIds: [
      'HAM-14', 'HAM-78', 'HAM-79', 'HAM-81', 'HAM-120', 'HAM-121', 'HAM-122', 'HAM-134',
      'HAM-154', 'HAM-155', 'HAM-185', 'HAM-186', 'HAM-197', 'HAM-198', 'HAM-199', 'HAM-200',
      'HAM-201', 'HAM-241', 'HAM-250', 'HAM-251', 'HAM-252', 'HAM-275'
    ]
  },
  {
    id: 'H-P04',
    speaker: 'PÔ-LÔ-NI-ÚT & VUA CLAUDIUS',
    stageDirection: '[Pô-lô-ni-út dặn dò Ô-phê-li-a; Vua nói riêng (aside)]',
    enText: 'LORD POLONIUS\nOphelia, walk you here. Gracious, so please you,\nWe will bestow ourselves.\n(To OPHELIA)\nRead on this book;\nThat show of such an exercise may colour\nYour loneliness. We are oft to blame in this,—\n\'Tis too much proved—that with devotion\'s visage\nAnd pious action we do sugar o\'er\nThe devil himself.\n\nKING CLAUDIUS\n[Aside] O, \'tis too true!\nHow smart a lash that speech doth give my conscience!\nThe harlot\'s cheek, beautied with plastering art,\nIs not more ugly to the thing that helps it\nThan is my deed to my most painted word:\nO heavy burthen!\n\nLORD POLONIUS\nI hear him coming: let\'s withdraw, my lord.\n(Exeunt KING CLAUDIUS and POLONIUS)',
    viText: 'PÔ-LÔ-NI-ÚT – Ô-phê-li-a, con cứ đi đi lại lại ở chỗ này – Xin Bệ hạ cùng thần lánh vào đây. (nói với Ô-phê-li-a) Con hãy cầm cuốn sách này và đọc đi. Như thế mới thêm vẻ tự nhiên trong lúc cô đơn. Đời vẫn thường chê trách rằng ta khoác cái vẻ trầm mặc thành kính và bộ điệu chân tu nhiều khi cũng đương mặt đánh lừa được cả ma quỷ. Điều đó đã được chứng tỏ quá nhiều rồi.\n\nVUA – Ôi, đúng quá thật! Lời nói như roi quất vào lương tâm ta. Đôi má của gái hồng lâu, rực rỡ vì son tô phấn điểm, cũng không thể xấu xa hơn hành động của ta được diễn phần tô son bằng những lời hoa gấm mĩ miều. Ôi, gánh nặng của tội ác!\n(Vua và Pô-lô-ni-út vào. Hăm-lét ra.)',
    hasTranslation: true,
    translationNote: 'Lời nói riêng (aside) của Claudius thể hiện sự cắn rứt của lương tâm (conscience) trước tội ác giết anh cướp ngôi.',
    wordIds: [
      'HAM-13', 'HAM-15', 'HAM-19', 'HAM-20', 'HAM-21', 'HAM-80', 'HAM-90', 'HAM-115',
      'HAM-123', 'HAM-124', 'HAM-125', 'HAM-126', 'HAM-127', 'HAM-156', 'HAM-200', 'HAM-202',
      'HAM-253', 'HAM-254', 'HAM-255', 'HAM-256', 'HAM-257', 'HAM-258', 'HAM-259'
    ]
  },
  {
    id: 'H-P05',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 1)',
    stageDirection: '[Độc thoại kinh điển "To be, or not to be"]',
    enText: 'To be, or not to be: that is the question:\nWhether \'tis nobler in the mind to suffer\nThe slings and arrows of outrageous fortune,\nOr to take arms against a sea of troubles,\nAnd by opposing end them? To die: to sleep;\nNo more; and by a sleep to say we end\nThe heart-ache and the thousand natural shocks\nThat flesh is heir to, \'tis a consummation\nDevoutly to be wish\'d.',
    viText: 'Sống, hay không sống – đó là vấn đề. Chịu đựng tất cả những viên đá, những mũi tên của số mệnh phũ phàng, hay là cầm vũ khí vùng lên mà chống lại với sóng gió của biển khổ, chống lại để mà diệt chúng đi, đằng nào cao quý hơn? Chết, là ngủ. Không hơn. Và tự nhủ rằng ngủ đi tức là chấm dứt mọi đau khổ của cõi lòng và muôn vàn vết tử thương mà hình hài phải chịu đựng, kết liễu cuộc đời như thế, chẳng đáng mong muốn sao?',
    hasTranslation: true,
    translationNote: 'Mở đầu bài độc thoại (soliloquy): Phép đối "To be / not to be", "suffer / take arms", ẩn dụ "slings and arrows", "sea of troubles", "sleep".',
    wordIds: [
      'HAM-22', 'HAM-23', 'HAM-24', 'HAM-25', 'HAM-26', 'HAM-27', 'HAM-28', 'HAM-81',
      'HAM-128', 'HAM-129', 'HAM-157', 'HAM-203', 'HAM-204', 'HAM-205', 'HAM-206', 'HAM-207'
    ]
  },
  {
    id: 'H-P06',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 2)',
    enText: 'To die, to sleep;\nTo sleep: perchance to dream: ay, there\'s the rub;\nFor in that sleep of death what dreams may come\nWhen we have shuffled off this mortal coil,\nMust give us pause: there\'s the respect\nThat makes calamity of so long life;',
    viText: 'Chết, ngủ. Ngủ, có thể chỉ là mơ. Hừ! Đây mới là điều khó khăn. Vì, trong giấc ngủ của cõi chết ấy, khi ta đã thoát khỏi cái thể xác trần tục này, những giấc mơ nào sẽ tới, điều đó làm cho ta phải ngừng lại mà suy nghĩ. Chính điều đó gây ra bao tai hoạ cho cuộc sống dằng dặc này!',
    hasTranslation: true,
    translationNote: 'Phép lặp (repetition) "To die, to sleep", thành ngữ "there\'s the rub", ẩn dụ "mortal coil", trạng thái "pause", "calamity".',
    wordIds: [
      'HAM-29', 'HAM-30', 'HAM-82', 'HAM-83', 'HAM-158', 'HAM-159', 'HAM-160', 'HAM-161',
      'HAM-208', 'HAM-209'
    ]
  },
  {
    id: 'H-P07',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 3)',
    enText: 'For who would bear the whips and scorns of time,\nThe oppressor\'s wrong, the proud man\'s contumely,\nThe pangs of despised love, the law\'s delay,\nThe insolence of office and the spurns\nThat patient merit of the unworthy takes,\nWhen he himself might his quietus make\nWith a bare bodkin?',
    viText: 'Bởi vì, ai là người có thể chịu đựng những roi vọt và khinh khi của thời đại, sự áp bức của kẻ bạo ngược, hống hách của kẻ kiêu căng, những nỗi giày vò của tình yêu tuyệt vọng, sự trì chậm của công lí, hỗn xược của cường quyền, sự miệt thị của kẻ bất tài đối với đức tài nhẫn nhục, khi chỉ cần với một mũi dùi là có thể đủ đưa mình đến chỗ yên nghỉ.',
    hasTranslation: true,
    translationNote: 'Bảng liệt kê nỗi đau xã hội: whips and scorns of time, oppressor\'s wrong, bare bodkin, quietus, patient merit.',
    wordIds: [
      'HAM-31', 'HAM-32', 'HAM-33', 'HAM-34', 'HAM-35', 'HAM-36', 'HAM-37', 'HAM-38',
      'HAM-39', 'HAM-40', 'HAM-84', 'HAM-85', 'HAM-113', 'HAM-131', 'HAM-210', 'HAM-211',
      'HAM-260', 'HAM-261', 'HAM-262', 'HAM-263'
    ]
  },
  {
    id: 'H-P08',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 4)',
    enText: 'who would fardels bear,\nTo grunt and sweat under a weary life,\nBut that the dread of something after death,\nThe undiscover\'d country from whose bourn\nNo traveller returns, puzzles the will\nAnd makes us rather bear those ills we have\nThan fly to others that we know not of?',
    viText: 'Có ai đành cam chịu, than vãn rên rỉ, đổ mồ hôi dưới gánh nặng của cuộc đời mệt mỏi, nếu không phải chỉ vì sợ một cái gì mênh mang sau khi chết, cả một thế giới huyền bí mà đã vượt biên cương thì không một du khách nào còn quay trở lại, nỗi sợ làm cho tâm trí rối bời và bắt ta phải cam chịu mọi khổ nhục trên cõi thế này còn hơn là bay tới những nỗi khổ nhục khác mà ta chưa hề biết tới?',
    hasTranslation: true,
    translationNote: 'Ẩn dụ hành trình: fardels, weary life, undiscovered country, bourn, traveller, puzzles the will.',
    wordIds: [
      'HAM-41', 'HAM-42', 'HAM-43', 'HAM-44', 'HAM-45', 'HAM-86', 'HAM-87', 'HAM-88',
      'HAM-89', 'HAM-162', 'HAM-163', 'HAM-164', 'HAM-210', 'HAM-212'
    ]
  },
  {
    id: 'H-P09',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 5)',
    enText: 'Thus conscience does make cowards of us all;\nAnd thus the native hue of resolution\nIs sicklied o\'er with the pale cast of thought,\nAnd enterprises of great pith and moment\nWith this regard their currents turn awry,\nAnd lose the name of action.',
    viText: 'Đấy, chính nỗi vướng mắc của tâm tư ấy làm cho chúng ta trở thành hèn mạt tất cả, và ngọn lửa của quyết tâm vừa bùng lên đã nhợt nhạt ốm yếu đi trước ánh leo lắt của ý nghĩ đó, bao dự kiến lớn lao, cao quý cũng phải xoay chiều đổi hướng, chẳng thể biến thành hành động.',
    hasTranslation: true,
    translationNote: 'Đúc kết bi kịch nhận thức: conscience (lương tâm / ý thức), cowards (hèn mạt), resolution vs thought, moment (tầm vóc lớn lao).',
    wordIds: [
      'HAM-11', 'HAM-46', 'HAM-47', 'HAM-48', 'HAM-49', 'HAM-90', 'HAM-91', 'HAM-92',
      'HAM-93', 'HAM-165', 'HAM-166', 'HAM-167', 'HAM-213', 'HAM-214', 'HAM-215', 'HAM-264',
      'HAM-265', 'HAM-266'
    ]
  },
  {
    id: 'H-P10',
    speaker: 'HĂM-LÉT',
    stageDirection: '[Thấy Ô-phê-li-a, ngắt dòng suy tưởng]',
    enText: 'Soft you now!\nThe fair Ophelia! Nymph, in thy orisons\nBe all my sins remember\'d.',
    viText: '– Thôi khẽ chứ! Kia Ô-phê-li-a yêu kiều! Nữ thần của ta ơi, khi nàng cầu nguyện, xin nàng đừng quên những tội lỗi của ta.',
    hasTranslation: true,
    translationNote: 'Chuyển đoạn: Nymph (Nữ thần), thy (của nàng), orisons (lời cầu nguyện), sins (tội lỗi), fair (nhan sắc yêu kiều).',
    wordIds: [
      'HAM-130', 'HAM-131', 'HAM-132', 'HAM-133', 'HAM-168', 'HAM-216', 'HAM-254'
    ]
  },
  {
    id: 'H-P11',
    speaker: 'Ô-PHÊ-LI-A & HĂM-LÉT',
    stageDirection: '[Ô-phê-li-a trả lại kỉ vật]',
    enText: 'OPHELIA\nGood my lord,\nHow does your honour for this many a day?\n\nHAMLET\nI humbly thank you; well, well, well.\n\nOPHELIA\nMy lord, I have remembrances of yours,\nThat I have longed long to re-deliver;\nI pray you, now receive them.\n\nHAMLET\nNo, not I;\nI never gave you aught.\n\nOPHELIA\nMy honour\'d lord, you know right well you did;\nAnd, with them, words of so sweet breath composed\nAs made the things more rich: their perfume lost,\nTake these again; for to the noble mind\nRich gifts wax poor when givers prove unkind.\nThere, my lord.',
    viText: 'Ô-PHÊ-LI-A – Kính thưa Điện hạ, chẳng hay sức khoẻ của người bấy lâu nay ra sao?\n\nHĂM-LÉT – Xin đa tạ cô em, tôi vẫn được như thường, như thường, như thường.\n\nÔ-PHÊ-LI-A – Thưa Điện hạ, thiếp còn giữ những kỉ vật người trao tặng, đã từ lâu thiếp vẫn mong được gửi lại, mong người nhận cho.\n\nHĂM-LÉT – Không, không, tôi nào có hề tặng cô em cái gì bao giờ.\n\nÔ-PHÊ-LI-A – Thưa Điện hạ tôn kính, Điện hạ cũng thừa biết là có và Người đã gửi gắm theo những kỉ vật ấy những lời xiết bao tình tứ làm cho chúng càng tôn thêm giá. Nhưng bây giờ hương đã tàn phai, xin chàng giữ lấy; bởi vì đối với một tâm hồn cao quý, quà tặng quý giá đến đâu chăng nữa, nào còn có ý nghĩa gì một khi người trao đã thờ ơ lạnh nhạt. Thưa đây, Điện hạ.',
    hasTranslation: true,
    translationNote: 'Cuộc đối thoại (dialogue) đau đớn về kỉ vật tình yêu tan vỡ.',
    wordIds: [
      'HAM-50', 'HAM-51', 'HAM-52', 'HAM-94', 'HAM-95', 'HAM-96', 'HAM-134', 'HAM-135',
      'HAM-169', 'HAM-170', 'HAM-217', 'HAM-218', 'HAM-219', 'HAM-243', 'HAM-267', 'HAM-268', 'HAM-269'
    ]
  },
  {
    id: 'H-P12',
    speaker: 'HĂM-LÉT & Ô-PHÊ-LI-A',
    stageDirection: '[Hăm-lét tra vấn về đức hạnh và nhan sắc]',
    enText: 'HAMLET\nHa, ha! are you honest?\n\nOPHELIA\nMy lord?\n\nHAMLET\nAre you fair?\n\nOPHELIA\nWhat means your lordship?\n\nHAMLET\nThat if you be honest and fair, your honesty should admit no discourse to your beauty.\n\nOPHELIA\nCould beauty, my lord, have better commerce than with honesty?\n\nHAMLET\nAy, truly; for the power of beauty will sooner transform honesty from what it is to a bawd than the force of honesty can translate beauty into his likeness: this was sometime a paradox, but now the time gives it proof. I did love you once.\n\nOPHELIA\nIndeed, my lord, you made me believe so.',
    viText: 'HĂM-LÉT – A ha! Cô em có phải là người đức hạnh không?\n\nÔ-PHÊ-LI-A – Thưa Điện hạ!…\n\nHĂM-LÉT – Cô em có phải là người nhan sắc không?\n\nÔ-PHÊ-LI-A – Điện hạ định hỏi gì?\n\nHĂM-LÉT – Nếu cô vừa là người đức hạnh lại vừa nhan sắc, thì đức hạnh làm sao có thể nói chuyện được với nhan sắc của cô?\n\nÔ-PHÊ-LI-A – Sao, thưa Điện hạ, nhan sắc còn có thể hoà hợp với cái gì hơn là đức hạnh?\n\nHĂM-LÉT – Chứ sao! Vì nhan sắc có mãnh lực biến đức hạnh thành phóng đãng, nhưng đức hạnh không thể nào khép nhan sắc vào khuôn khổ nết na. Ngày xưa, đó là điều nghịch lí, nhưng ngày nay thì đã được chứng thực rồi. Có một thời, tôi đã yêu cô em.\n\nÔ-PHÊ-LI-A – Thực thế, thưa Điện hạ, chính Người đã làm cho thiếp tưởng như vậy.',
    hasTranslation: true,
    translationNote: 'Vấn đề trọng tâm SGK: mối quan hệ giữa nhan sắc (beauty) và đức hạnh (honesty) trong thời đại đảo điên.',
    wordIds: [
      'HAM-16', 'HAM-136', 'HAM-137', 'HAM-171', 'HAM-172', 'HAM-216', 'HAM-220', 'HAM-221',
      'HAM-222', 'HAM-223', 'HAM-258', 'HAM-270', 'HAM-271', 'HAM-272', 'HAM-273', 'HAM-274'
    ]
  },
  {
    id: 'H-P13',
    speaker: 'HĂM-LÉT, Ô-PHÊ-LI-A, VUA CLAUDIUS, PÔ-LÔ-NI-ÚT (Mở rộng)',
    stageDirection: '[Phần nguyên tác tiếp nối của Cảnh 1]',
    enText: 'HAMLET\nYou should not have believed me; for virtue cannot so inoculate our old stock but we shall relish of it: I loved you not.\nOPHELIA\nI was the more deceived.\nHAMLET\nGet thee to a nunnery: why wouldst thou be a breeder of sinners? I am myself indifferent honest; but yet I could accuse me of such things that it were better my mother had not borne me: I am very proud, revengeful, ambitious, with more offences at my beck than I have thoughts to put them in, imagination to give them shape, or time to act them in. What should such fellows as I do crawling between earth and heaven? We are arrant knaves, all; believe none of us. Go thy ways to a nunnery. Where\'s your father?\nOPHELIA\nAt home, my lord.\nHAMLET\nLet the doors be shut upon him, that he may play the fool no where but in\'s own house. Farewell.\nOPHELIA\nO, help him, you sweet heavens!\nHAMLET\nIf thou dost marry, I\'ll give thee this plague for thy dowry: be thou as chaste as ice, as pure as snow, thou shalt not escape calumny. Get thee to a nunnery, go: farewell. Or, if thou wilt needs marry, marry a fool; for wise men know well enough what monsters you make of them. To a nunnery, go, and quickly too. Farewell.\nOPHELIA\nO heavenly powers, restore him!\nHAMLET\nI have heard of your paintings too, well enough; God has given you one face, and you make yourselves another: you jig, you amble, and you lisp, and nick-name God\'s creatures, and make your wantonness your ignorance. Go to, I\'ll no more on\'t; it hath made me mad. I say, we will have no more marriages: those that are married already, all but one, shall live; the rest shall keep as they are. To a nunnery, go.\n(Exit)\nOPHELIA\nO, what a noble mind is here o\'erthrown! The courtier\'s, soldier\'s, scholar\'s, eye, tongue, sword; The expectancy and rose of the fair state, The glass of fashion and the mould of form, The observed of all observers, quite, quite down!...\nKING CLAUDIUS\nLove! his affections do not that way tend; Nor what he spake, though it lack\'d form a little, Was not like madness. There\'s something in his soul, O\'er which his melancholy sits on brood; And I do doubt the hatch and the disclose Will be some danger: which for to prevent, I have in quick determination Thus set it down: he shall with speed to England...\nLORD POLONIUS\nIt shall do well: but yet do I believe The origin and commencement of his grief Sprung from neglected love...\nKING CLAUDIUS\nIt shall be so: Madness in great ones must not unwatch\'d go.\n(Exeunt)',
    viText: '[Chưa có bản dịch trong tài liệu cung cấp. Phần nguyên tác mở rộng giúp học sinh THPT Chuyên Văn đối chiếu toàn cảnh kết thúc Hồi 3 Cảnh 1 sau phần trích dịch của SGK].',
    hasTranslation: false,
    translationNote: 'Phần nguyên tác mở rộng: Shakespeare đẩy xung đột kịch lên cao trào; Vua Claudius quyết định đày Hamlet sang nước Anh.',
    wordIds: [
      'HAM-13', 'HAM-14', 'HAM-17', 'HAM-53', 'HAM-54', 'HAM-55', 'HAM-56', 'HAM-57', 'HAM-58', 'HAM-59',
      'HAM-60', 'HAM-61', 'HAM-62', 'HAM-63', 'HAM-64', 'HAM-65', 'HAM-66', 'HAM-67', 'HAM-68', 'HAM-93',
      'HAM-97', 'HAM-98', 'HAM-99', 'HAM-100', 'HAM-101', 'HAM-102', 'HAM-103', 'HAM-104', 'HAM-105', 'HAM-106',
      'HAM-107', 'HAM-108', 'HAM-109', 'HAM-110', 'HAM-111', 'HAM-112', 'HAM-118', 'HAM-131', 'HAM-135', 'HAM-138',
      'HAM-139', 'HAM-140', 'HAM-141', 'HAM-142', 'HAM-143', 'HAM-144', 'HAM-145', 'HAM-146', 'HAM-147', 'HAM-148',
      'HAM-173', 'HAM-174', 'HAM-175', 'HAM-176', 'HAM-177', 'HAM-178', 'HAM-179', 'HAM-180', 'HAM-181', 'HAM-182',
      'HAM-183', 'HAM-184', 'HAM-216', 'HAM-220', 'HAM-224', 'HAM-225', 'HAM-226', 'HAM-227', 'HAM-228', 'HAM-229',
      'HAM-230', 'HAM-231', 'HAM-232', 'HAM-233', 'HAM-234', 'HAM-235', 'HAM-236', 'HAM-237', 'HAM-238', 'HAM-239',
      'HAM-275', 'HAM-276', 'HAM-277', 'HAM-278', 'HAM-279', 'HAM-280', 'HAM-281', 'HAM-282', 'HAM-283', 'HAM-284',
      'HAM-285', 'HAM-286', 'HAM-287', 'HAM-288', 'HAM-289', 'HAM-290', 'HAM-291', 'HAM-292', 'HAM-293', 'HAM-294',
      'HAM-295', 'HAM-296', 'HAM-297', 'HAM-298', 'HAM-299', 'HAM-300'
    ]
  }
];

export const HAMLET_MINDMAP: MindMapData = {
  centralTopic: 'Nan đề Hiện sinh và Bốn Trường nghĩa Trọng tâm của Hamlet',
  description: 'Trong đoạn trích, từ vựng Hamlet tạo thành bốn trường nghĩa lớn: đau khổ và áp bức, chiến đấu và hành động, cái chết và thế giới bên kia, suy nghĩ – do dự. Chính sự va chạm giữa bốn trường nghĩa này tạo nên xung đột nội tâm Hăm-lét.',
  branches: [
    {
      id: 'branch-1',
      title: 'Đau khổ và Áp bức',
      color: '#A66E53', // Đất nung
      description: 'Tổng thể đau khổ làm cuộc đời kéo dài trở thành gánh nặng dưới roi vọt và sự áp bức của thời đại.',
      literarySignificance: 'Bức tranh hiện thực đen tối thời Phục Hưng: con người bị bủa vây bởi bất công quyền lực, luật pháp trì trệ và cường quyền hỗn xược.',
      quoteEvidence: {
        en: 'For who would bear the whips and scorns of time, The oppressor\'s wrong, the proud man\'s contumely...',
        vi: 'Bởi vì, ai là người có thể chịu đựng những roi vọt và khinh khi của thời đại, sự áp bức của kẻ bạo ngược, hống hách của kẻ kiêu căng...',
        paragraphId: 'H-P07'
      },
      relatedWordIds: [
        'HAM-26', 'HAM-27', 'HAM-31', 'HAM-32', 'HAM-33', 'HAM-34', 
        'HAM-35', 'HAM-36', 'HAM-37', 'HAM-38', 'HAM-39', 'HAM-40', 'HAM-41', 'HAM-83'
      ]
    },
    {
      id: 'branch-2',
      title: 'Chiến đấu và Hành động',
      color: '#69705A', // Olive
      description: 'Ý thức quật khởi, cầm vũ khí vùng lên chống lại sóng gió biển khổ thay vì cắn răng cam chịu.',
      literarySignificance: 'Vẻ đẹp của phẩm giá nhân văn: con người không khuất phục trước số mệnh mù quáng mà sẵn sàng nghênh chiến để chấm dứt đau khổ.',
      quoteEvidence: {
        en: 'Or to take arms against a sea of troubles, And by opposing end them?',
        vi: 'hay là cầm vũ khí vùng lên mà chống lại với sóng gió của biển khổ, chống lại để mà diệt chúng đi, đằng nào cao quý hơn?',
        paragraphId: 'H-P05'
      },
      relatedWordIds: [
        'HAM-22', 'HAM-23', 'HAM-24', 'HAM-25', 'HAM-81', 'HAM-200', 'HAM-201'
      ]
    },
    {
      id: 'branch-3',
      title: 'Cái chết và Thế giới Bên kia',
      color: '#4A5568', // Slate
      description: 'Ẩn dụ cái chết như giấc ngủ, nhưng bị chặn lại bởi nỗi sợ những giấc mơ và vùng đất huyền bí chưa ai trở lại.',
      literarySignificance: 'Nỗi hoang mang siêu hình muôn thuở của nhân loại: cái chết không chắc đã là sự chấm dứt, mà có thể là khởi đầu của sự bất định khôn lường.',
      quoteEvidence: {
        en: 'The undiscover\'d country from whose bourn No traveller returns, puzzles the will...',
        vi: 'cả một thế giới huyền bí mà đã vượt biên cương thì không một du khách nào còn quay trở lại, nỗi sợ làm cho tâm trí rối bời...',
        paragraphId: 'H-P08'
      },
      relatedWordIds: [
        'HAM-28', 'HAM-29', 'HAM-30', 'HAM-43', 'HAM-44', 'HAM-45', 'HAM-88', 
        'HAM-157', 'HAM-158', 'HAM-159', 'HAM-160', 'HAM-161', 'HAM-207', 'HAM-212'
      ]
    },
    {
      id: 'branch-4',
      title: 'Suy nghĩ và Do dự',
      color: '#718096', // Neutral
      description: 'Mâu thuẫn bi kịch giữa chiều sâu của trí tuệ tự ý thức và sự suy yếu, tê liệt của quyết tâm hành động.',
      literarySignificance: 'Khắc họa căn bệnh thời đại của người trí thức: suy xét quá nhiều khiến quyết tâm nhợt nhạt đi trước ánh leo lắt của ý nghĩ.',
      quoteEvidence: {
        en: 'Thus conscience does make cowards of us all; And thus the native hue of resolution Is sicklied o\'er with the pale cast of thought...',
        vi: 'Đấy, chính nỗi vướng mắc của tâm tư ấy làm cho chúng ta trở thành hèn mạt tất cả, và ngọn lửa của quyết tâm vừa bùng lên đã nhợt nhạt ốm yếu đi...',
        paragraphId: 'H-P09'
      },
      relatedWordIds: [
        'HAM-5', 'HAM-46', 'HAM-47', 'HAM-48', 'HAM-49', 'HAM-82', 'HAM-89', 
        'HAM-90', 'HAM-91', 'HAM-92', 'HAM-93', 'HAM-165', 'HAM-166', 'HAM-167', 
        'HAM-213', 'HAM-214', 'HAM-215'
      ]
    }
  ]
};

export const HAMLET_QUIZ: QuizQuestion[] = [
  {
    id: 'HQ-01',
    workId: 'hamlet',
    category: 'context_meaning',
    categoryLabel: 'Hiểu từ trong ngữ cảnh',
    questionType: 'single_choice',
    prompt: 'Trong câu "enterprises of great pith and moment", từ "moment" có nghĩa là gì theo ngữ cảnh?',
    options: [
      'Khoảnh khắc, giây phút thoáng qua của thời gian.',
      'Tầm vóc, sức nặng, tầm quan trọng to lớn của những dự định lớn.',
      'Động lượng chuyển động vật lý của vũ khí.',
      'Cơ hội may mắn ngẫu nhiên do số phận ban tặng.'
    ],
    correctAnswer: 1,
    rationale: 'Mục 215 trong tài liệu chỉ rõ: "Moment ở đây là tầm quan trọng. Cụm trong nguồn là enterprises of great pith and moment (Ý tương ứng trong SGK: lớn lao, cao quý)".',
    relatedWordId: 'HAM-215',
    relatedParagraphId: 'H-P09'
  },
  {
    id: 'HQ-02',
    workId: 'hamlet',
    category: 'translation_contrast',
    categoryLabel: 'Đối chiếu Anh – Việt',
    questionType: 'single_choice',
    prompt: 'Từ "honesty" trong cuộc đối thoại giữa Hăm-lét và Ô-phê-li-a được dịch trong SGK là gì và mang nét nghĩa lịch sử nào?',
    options: [
      'Được dịch là "tính trung thực", nghĩa là không nói dối trong kinh doanh.',
      'Được dịch là "đức hạnh", liên quan đến phẩm hạnh và sự trong sạch, trinh tiết của phụ nữ thời Elizabeth.',
      'Được dịch là "lòng quả cảm", chỉ dũng khí chiến đấu của hiệp sĩ.',
      'Được dịch là "sự ngây thơ", chỉ sự non nớt của thiếu nữ cung đình.'
    ],
    correctAnswer: 1,
    rationale: 'Mục 136 trong tài liệu nêu rõ: "honesty trong ngữ cảnh phụ nữ thời Elizabeth có thể liên quan phẩm hạnh và trinh tiết. SGK dịch là \'đức hạnh\'. Nghĩa lịch sử khác với \'honesty = trung thực\' hiện nay".',
    relatedWordId: 'HAM-136',
    relatedParagraphId: 'H-P12'
  },
  {
    id: 'HQ-03',
    workId: 'hamlet',
    category: 'literary_analysis',
    categoryLabel: 'Phân tích văn học & bối cảnh',
    questionType: 'single_choice',
    prompt: 'Trong đoạn trích, hệ thống 300 mục từ vựng mở rộng của Hamlet tạo thành 4 trường nghĩa lớn nào gây nên xung đột nội tâm nhân vật?',
    options: [
      'Tình yêu, thù hận, vương quyền và tiền tài.',
      'Đau khổ và áp bức; Chiến đấu và hành động; Cái chết và thế giới bên kia; Suy nghĩ – do dự.',
      'Thiên thần, ác quỷ, luyện ngục và thiên đàng.',
      'Tu viện, cung đình, chiến trường và đại dương.'
    ],
    correctAnswer: 1,
    rationale: 'Trong đoạn trích, từ vựng Hamlet tạo thành bốn trường nghĩa lớn: đau khổ và áp bức, chiến đấu và hành động, cái chết và thế giới bên kia, và suy nghĩ – do dự. Chính sự va chạm giữa bốn trường nghĩa này tạo nên xung đột nội tâm sâu sắc của Hăm-lét.',
    relatedParagraphId: 'H-P05'
  },
  {
    id: 'HQ-04',
    workId: 'hamlet',
    category: 'context_meaning',
    categoryLabel: 'Hiểu từ trong ngữ cảnh',
    questionType: 'tap_to_match',
    prompt: 'Hãy ghép chính xác các từ/cụm từ cổ thời Shakespeare với cách dịch tương ứng trong SGK:',
    matchingPairs: [
      { id: 'm1', left: 'there’s the rub', right: 'Đây mới là điều khó khăn' },
      { id: 'm2', left: 'bare bodkin', right: 'một mũi dùi' },
      { id: 'm3', left: 'fardels', right: 'gánh nặng' },
      { id: 'm4', left: 'bourn', right: 'biên cương' }
    ],
    rationale: 'Căn cứ các mục 40 (bare bodkin), 41 (fardels), 44 (bourn), 160 (there’s the rub) trong Bảng từ vựng mở rộng 300 mục của Hamlet.',
    relatedParagraphId: 'H-P07'
  },
  {
    id: 'HQ-05',
    workId: 'hamlet',
    category: 'translation_contrast',
    categoryLabel: 'Đối chiếu Anh – Việt',
    questionType: 'fill_blank',
    prompt: 'Điền cách dịch chuẩn của SGK vào chỗ trống: "slings and arrows of outrageous fortune" được SGK dịch là "những viên đá, những mũi tên của _____ phũ phàng":',
    options: ['thời gian', 'số mệnh', 'chiến trận', 'kẻ bạo ngược'],
    correctAnswer: 1,
    rationale: 'Mục 23 tài liệu ghi nhận: "outrageous fortune - SGK dịch: số mệnh phũ phàng; không hiểu fortune là may mắn".',
    relatedWordId: 'HAM-23',
    relatedParagraphId: 'H-P05'
  }
];

export const HAMLET_REFLECTIONS: ReflectionPrompt[] = [
  {
    id: 'HR-01',
    title: 'Xung đột giữa Hành động và Suy tưởng trong Độc thoại',
    question: 'Dựa vào bảng 300 từ ngữ mở rộng, hãy phân tích sự va chạm giữa trường nghĩa "chiến đấu và hành động" (take arms, opposing, resolution) và trường nghĩa "suy nghĩ – do dự" (conscience, thought, pause). Tại sao sự suy ngẫm lại làm cho lòng quyết tâm bị "nhợt nhạt ốm yếu đi"?',
    guidingHints: [
      'Đối chiếu cặp đối lập: "native hue of resolution" (ngọn lửa/sắc màu tự nhiên của quyết tâm) và "pale cast of thought" (ánh leo lắt/sắc nhợt của suy nghĩ).',
      'Ý nghĩa của từ "conscience": vừa là lương tâm luân lý không muốn vấy máu vô tội, vừa là sự tự ý thức lường trước những hệ quả bất định sau cái chết.',
      'Liên hệ nhận định của SGK Kết nối tri thức về "xung đột của nhân vật với thời đại và trong nội tâm".'
    ],
    literaryEvidence: {
      en: 'And thus the native hue of resolution / Is sicklied o\'er with the pale cast of thought, / And enterprises of great pith and moment / With this regard their currents turn awry, / And lose the name of action.',
      vi: 'và ngọn lửa của quyết tâm vừa bùng lên đã nhợt nhạt ốm yếu đi trước ánh leo lắt của ý nghĩ đó, bao dự kiến lớn lao, cao quý cũng phải xoay chiều đổi hướng, chẳng thể biến thành hành động.',
      analysisNote: 'Sự sâu sắc của người trí thức nhân văn trở thành bi kịch khi đối diện với cái ác: suy nghĩ càng sâu thì bàn chân hành động càng bị níu giữ.'
    }
  },
  {
    id: 'HR-02',
    title: 'Mối quan hệ Nhan sắc và Đức hạnh trong thời đại đảo điên',
    question: 'Trong phần đối thoại với Ô-phê-li-a, Hăm-lét gay gắt tra vấn: "Nếu cô vừa là người đức hạnh lại vừa nhan sắc, thì đức hạnh làm sao có thể nói chuyện được với nhan sắc của cô?". Lời thoại này phản ánh cái nhìn gì về hiện thực xã hội cung đình?',
    guidingHints: [
      'Xem xét hoàn cảnh kịch: Hăm-lét biết mình đang bị rình rập bởi Vua Claudius và Pô-lô-ni-út nấp sau bức rèm (seeing, unseen).',
      'Nhan sắc (beauty) không có đức hạnh (honesty) bảo vệ sẽ dễ dàng bị quyền lực cung đình thao túng làm mồi nhử.',
      'Sự hoài nghi tuyệt vọng của Hăm-lét đối với sự trong sạch của con người trong một thế giới mà "vẻ trầm mặc thành kính dùng để đánh lừa cả ma quỷ".'
    ],
    literaryEvidence: {
      en: '...for the power of beauty will sooner transform honesty from what it is to a bawd than the force of honesty can translate beauty into his likeness: this was sometime a paradox, but now the time gives it proof.',
      vi: 'Vì nhan sắc có mãnh lực biến đức hạnh thành phóng đãng, nhưng đức hạnh không thể nào khép nhan sắc vào khuôn khổ nết na. Ngày xưa, đó là điều nghịch lí, nhưng ngày nay thì đã được chứng thực rồi.',
      analysisNote: 'Lời thoại mang tính triết luận cay đắng vạch trần sự giả dối của cung đình Elsinore.'
    }
  }
];
