const fs = require('fs');

const parsedItems = JSON.parse(fs.readFileSync('scripts/parsed_hamlet_234.json', 'utf8'));

// 1. HAMLET_GROUPS
const HAMLET_GROUPS = [
  {
    id: 1,
    name: 'Nhóm I: Thuật ngữ Lí luận Văn học (10 mục: 1 – 10)',
    description: 'Hệ thống các khái niệm thi pháp bi kịch: nhân vật trung tâm, xung đột kịch, motif, biểu tượng, mỉa mai kịch tính và chủ đề.'
  },
  {
    id: 2,
    name: 'Nhóm II: Thể loại và Phương thức Nghệ thuật (7 mục: 11 – 17)',
    description: 'Chỉ dẫn sân khấu (Enter, Exit, Exeunt, Aside, Re-enter), người diễn (players) và thuật ngữ nghịch lí (paradox).'
  },
  {
    id: 3,
    name: 'Nhóm III: Từ ngữ Đặc thù của Thế giới Nghệ thuật (51 mục: 18 – 68)',
    description: 'Hệ thống hình ảnh chiến trận, roi quất lương tâm, biển khổ, cõi chết, gánh nặng kiếp người (fardels), mũi dùi (bodkin), dòng chảy và vẻ đẹp bi kịch.'
  },
  {
    id: 4,
    name: 'Nhóm IV: Cảm xúc và Trạng thái Tinh thần (44 mục: 69 – 112)',
    description: 'Sự giằng xé giữa chịu đựng (suffer) và hành động, nỗi khiếp sợ (dread), ngập ngừng (pause), bối rối ý chí (puzzles the will), quyết tâm và u sầu (melancholy).'
  },
  {
    id: 5,
    name: 'Nhóm V: Văn hóa và Lịch sử (33 mục: 113 – 145)',
    description: 'Không gian cung đình dò xét (lawful espials), quan niệm vận mệnh (Fortune), lời cầu nguyện (orisons), tu viện nữ (nunnery) và đức hạnh (honesty).'
  },
  {
    id: 6,
    name: 'Nhóm VI: Thành ngữ Lời dẫn và Cụm cần hiểu toàn bộ (36 mục: 146 – 181)',
    description: 'Các cấu trúc thành ngữ then chốt: there\'s the rub, mortal coil, no traveller returns, make cowards of us all, as chaste as ice...'
  },
  {
    id: 7,
    name: 'Nhóm VII: Từ đa nghĩa và Khó dịch (53 mục: 182 – 234)',
    description: 'Các từ ngữ mang tính bước ngoặt dịch thuật: To be, or not to be, question, nobler, opposing, consummation, quietus, moment, bawd, translate...'
  }
];

// 2. HAMLET_OVERVIEW
const HAMLET_OVERVIEW = {
  id: 'hamlet',
  title: 'Hamlet',
  subTitle: 'Độc thoại "Sống hay không sống" & Đối thoại Ophelia (Hồi III, Cảnh 1)',
  author: 'William Shakespeare (1564 – 1616)',
  authorBio: 'Đại thi hào người Anh thời Phục Hưng, bậc thầy của kịch nghệ nhân văn phương Tây với khả năng mổ xẻ chiều sâu tâm lý và bi kịch thời đại.',
  genre: 'Bi kịch Phục Hưng (Renaissance Tragedy) — Kịch thơ ngũ âm không vần (Blank Verse)',
  excerptLocation: 'Hồi III, Cảnh 1 — Một gian phòng trong lâu đài Elsinore, Đan Mạch',
  historicalContext: 'Thời kỳ Phục Hưng thế kỷ 16–17 chứng kiến sự va đập giữa lý tưởng nhân văn cao đẹp và thực tại phong kiến mục ruỗng, mưu mô thoán đoạt và sự tha hóa đạo đức cung đình.',
  culturalPhilosophicalContext: 'Phần SGK Kết nối tri thức tập trung rõ vào ba vấn đề: bầu không khí xã hội bao quanh Hăm-lét, xung đột của nhân vật với thời đại và trong nội tâm, và mối quan hệ giữa nhan sắc – đức hạnh trong một thời đại đảo điên.',
  readingFocus: [
    'Hệ thống 234 mục từ vựng mở rộng chia làm 7 nhóm chuẩn hóa phục vụ đọc nguyên tác, phân tích văn học và đối chiếu bản dịch tiếng Việt.',
    'Bốn trường nghĩa lớn: đau khổ và áp bức (heartache, calamity, whips, scorns, oppressor); chiến đấu và hành động (slings, arrows, take arms, opposing); cái chết và thế giới bên kia (sleep, dream, mortal coil, undiscovered country); và suy nghĩ – do dự (conscience, thought, resolution, pause).',
    'Hình thức nghệ thuật độc thoại nội tâm (Soliloquy) và chuyển tiếp sang đối thoại (Dialogue) với Ô-phê-li-a.',
    'Lưu ý không coi từ tiếng Anh hiện đại là tương đương hoàn toàn với tiếng Anh thời Shakespeare (honesty, moment, conscience, quietus, bodkin, fardels, contumely, bourn).',
    'Bản dịch tiếng Việt đối chiếu của SGK Ngữ văn 11: nắm bắt các lựa chọn dịch tương đương và sắc thái tinh tế.'
  ],
  sources: [
    'S1: HAMLET SONG NGỮ(1).docx, bảng song ngữ, cột tiếng Anh và cột tiếng Việt (Hồi III, Cảnh 1).',
    'S2: Hamlet-Tu-vung-chuan-hoa.docx, nguồn của 10 thuật ngữ Nhóm 1 và mẫu cấu trúc phân nhóm.',
    'William Shakespeare, The Tragedy of Hamlet, Prince of Denmark (Folger Shakespeare Library / Arden Shakespeare, Act 3, Scene 1).',
    'SGK Ngữ văn 11 Kết nối tri thức với cuộc sống (Bài "Nhân vật và xung đột trong bi kịch") - NXB Giáo dục Việt Nam.',
    'Bản dịch tiếng Việt của Dịch giả Bùi Ý, Đào Anh Kha, Bùi Phụng.'
  ]
};

// 3. Build paragraph wordIds mapping
const wordsByPara = {};
parsedItems.forEach(item => {
  if (item.paragraphId) {
    if (!wordsByPara[item.paragraphId]) wordsByPara[item.paragraphId] = [];
    wordsByPara[item.paragraphId].push(item.id);
  }
});

// 4. HAMLET_PARAGRAPHS with exact mapped wordIds
const HAMLET_PARAGRAPHS = [
  {
    id: 'H-P01',
    speaker: 'VUA, RÔ-DEN-CRAN, GHIN-ĐƠN-XTƠN, HOÀNG HẬU',
    stageDirection: '[Vua, hoàng hậu, Pô-lô-ni-út, Ô-phê-li-a, Rô-den-cran và Ghin-đơn-xtơn ra.]',
    enText: `KING CLAUDIUS
And can you, by no drift of circumstance,
Get from him why he puts on this confusion,
Grating so harshly all his days of quiet
With turbulent and dangerous lunacy?

ROSENCRANTZ
He does confess he feels himself distracted;
But from what cause he will by no means speak.

GUILDENSTERN
Nor do we find him forward to be sounded,
But, with a crafty madness, keeps aloof,
When we would bring him on to some confession
Of his true state.

QUEEN GERTRUDE
Did he receive you well?

ROSENCRANTZ
Most like a gentleman.

GUILDENSTERN
But with much forcing of his disposition.

ROSENCRANTZ
Niggard of question; but, of our demands,
Most free in his reply.`,
    viText: `VUA – Thế trong khi chuyện trò cùng thái tử, các khanh lại không lựa được cơ hội nào để tìm hiểu tại sao người rối loạn tâm thần, để cho chuỗi ngày xanh êm đẹp bị tan nát vì những cơn điên dữ dội, hiểm nghèo hay sao?

RÔ-DEN-CRAN – Tâu bệ hạ, thái tử cũng biết mình bị mất trí, nhưng duyên do tại đâu thì nhất định người không nói.

GHIN-ĐƠN-XTƠN – Thực ra thì thái tử cũng không để cho tìm hiểu sâu hơn. Người cứ đánh trống lảng bằng những cơn điên khôn khéo, mỗi khi chúng thần tìm cách gợi người tỏ bày thực trạng tâm hồn mình.

HOÀNG HẬU – Thái tử tiếp các khanh có tử tế không?

RÔ-DEN-CRAN – Thưa, thật đúng như một người lịch thiệp.

GHIN-ĐƠN-XTƠN – Nhưng bên trong vẫn có vẻ gì gượng gạo.

RÔ-DEN-CRAN – Người hỏi rất ít, nhưng trả lời những câu hỏi của chúng thần thì nhu mì dễ dàng.`,
    hasTranslation: true,
    translationNote: 'Mở đầu cảnh: Vua Claudius dò xét tình trạng tâm thần của Hamlet thông qua hai kẻ thám tử cung đình.',
    wordIds: wordsByPara['H-P01'] || []
  },
  {
    id: 'H-P02',
    speaker: 'HOÀNG HẬU, RÔ-DEN-CRAN, PÔ-LÔ-NI-ÚT, VUA',
    enText: `QUEEN GERTRUDE
Did you assay him? To any pastime?

ROSENCRANTZ
Madam, it so fell out, that certain players
We o'er-raught on the way: of these we told him;
And there did seem in him a kind of joy
To hear of it: they are about the court,
And, as I think, they have already order
This night to play before him.

LORD POLONIUS
'Tis most true:
And he beseech'd me to entreat your majesties
To hear and see the matter.

KING CLAUDIUS
With all my heart; and it doth much content me
To hear him so inclined.
Good gentlemen, give him a further edge,
And drive his purpose on to these delights.

ROSENCRANTZ
We shall, my lord.
(Exeunt ROSENCRANTZ and GUILDENSTERN)`,
    viText: `HOÀNG HẬU – Thế các khanh có kiếm cách gì cho thái tử tiêu khiển không?

RÔ-DEN-CRAN – Tâu lệnh bà, trên đường đi tình cờ chúng thần gặp một bọn đào kép. Chúng thần có thưa bày và thái tử tỏ vẻ vui thích lắm. Bọn họ hiện ở quanh quẩn trong cung này và hình như đã nhận được lệnh trình diễn đêm nay hầu thái tử.

PÔ-LÔ-NI-ÚT – Thưa, đúng như vậy. Chính thái tử có khẩn khoản nhờ thần mời bệ hạ và lệnh bà tới ngự lãm đêm nay.

VUA – Trẫm rất vui lòng. Trẫm hài lòng khi biết thái tử tìm được nguồn thích thú như vậy. Các khanh ạ, nên khuyến khích thêm thái tử nữa vào những trò giải trí ấy.

RÔ-DEN-CRAN – Tâu bệ hạ, chúng thần xin tuân thượng lệnh.
(Rô-den-cran và Ghin-đơn-xtơn vào.)`,
    hasTranslation: true,
    translationNote: 'Chi tiết gài bẫy kịch: đoàn kịch xuất hiện chuẩn bị cho cảnh kịch trong kịch (play-within-a-play).',
    wordIds: wordsByPara['H-P02'] || []
  },
  {
    id: 'H-P03',
    speaker: 'VUA, HOÀNG HẬU, Ô-PHÊ-LI-A',
    enText: `KING CLAUDIUS
Sweet Gertrude, leave us too;
For we have closely sent for Hamlet hither,
That he, as 'twere by accident, may here
Affront Ophelia:
Her father and myself, lawful espials,
Will so bestow ourselves that, seeing, unseen,
We may of their encounter frankly judge,
And gather by him, as he is behaved,
If 't be the affliction of his love or no
That thus he suffers for.

QUEEN GERTRUDE
I shall obey you.
And for your part, Ophelia, I do wish
That your good beauties be the happy cause
Of Hamlet's wildness: so shall I hope your virtues
Will bring him to his wonted way again,
To both your honours.

OPHELIA
Madam, I wish it may.
(Exit QUEEN GERTRUDE)`,
    viText: `VUA – Ái khanh hậu, xin mời ái khanh cũng lui lui. Trẫm đã ra mật lệnh cho tìm Hăm-lét tới đây, làm như thể tình cờ y bắt gặp Ô-phê-li-a ở nơi này. Trẫm sẽ đích thân cùng tướng công Pô-lô-ni-út, như hai thám tử hợp pháp, ngồi vào một nơi kín, nhìn thấy hết mà không ai nhìn thấy mình, để tận mắt quan sát mọi cử chỉ của y qua cuộc gặp gỡ, xem có phải chính bệnh tương tư là nguyên nhân làm y quẫn trí chăng.

HOÀNG HẬU – Xin vâng lệnh bệ hạ, còn Ô-phê-li-a con, ta mong rằng chính nhan sắc yêu kiều của con là nguyên nhân tốt lành của bệnh hoạn của Hăm-lét và ta hi vọng đức hạnh của con sẽ làm cho nó trở lại bình thường vì danh dự của cả hai con đấy!

Ô-PHÊ-LI-A – Tâu lệnh bà, con cũng mong như thế.
(Hoàng hậu vào.)`,
    hasTranslation: true,
    translationNote: 'Môi trường cung đình rình rập (court) và mối quan hệ giữa nhan sắc – đức hạnh (beauty & virtues).',
    wordIds: wordsByPara['H-P03'] || []
  },
  {
    id: 'H-P04',
    speaker: 'PÔ-LÔ-NI-ÚT & VUA CLAUDIUS',
    stageDirection: '[Pô-lô-ni-út dặn dò Ô-phê-li-a; Vua nói riêng (aside)]',
    enText: `LORD POLONIUS
Ophelia, walk you here. Gracious, so please you,
We will bestow ourselves.
(To OPHELIA)
Read on this book;
That show of such an exercise may colour
Your loneliness. We are oft to blame in this,—
'Tis too much proved—that with devotion's visage
And pious action we do sugar o'er
The devil himself.

KING CLAUDIUS
[Aside] O, 'tis too true!
How smart a lash that speech doth give my conscience!
The harlot's cheek, beautied with plastering art,
Is not more ugly to the thing that helps it
Than is my deed to my most painted word:
O heavy burthen!

LORD POLONIUS
I hear him coming: let's withdraw, my lord.
(Exeunt KING CLAUDIUS and POLONIUS)`,
    viText: `PÔ-LÔ-NI-ÚT – Ô-phê-li-a, con cứ đi đi lại lại ở chỗ này – Xin Bệ hạ cùng thần lánh vào đây. (nói với Ô-phê-li-a) Con hãy cầm cuốn sách này và đọc đi. Như thế mới thêm vẻ tự nhiên trong lúc cô đơn. Đời vẫn thường chê trách rằng ta khoác cái vẻ trầm mặc thành kính và bộ điệu chân tu nhiều khi cũng đương mặt đánh lừa được cả ma quỷ. Điều đó đã được chứng tỏ quá nhiều rồi.

VUA – Ôi, đúng quá thật! Lời nói như roi quất vào lương tâm ta. Đôi má của gái hồng lâu, rực rỡ vì son tô phấn điểm, cũng không thể xấu xa hơn hành động của ta được diễn phần tô son bằng những lời hoa gấm mĩ miều. Ôi, gánh nặng của tội ác!
(Vua và Pô-lô-ni-út vào. Hăm-lét ra.)`,
    hasTranslation: true,
    translationNote: 'Lời nói riêng (aside) của Claudius thể hiện sự cắn rứt của lương tâm (conscience) trước tội ác giết anh cướp ngôi.',
    wordIds: wordsByPara['H-P04'] || []
  },
  {
    id: 'H-P05',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 1)',
    stageDirection: '[Độc thoại kinh điển "To be, or not to be"]',
    enText: `To be, or not to be: that is the question:
Whether 'tis nobler in the mind to suffer
The slings and arrows of outrageous fortune,
Or to take arms against a sea of troubles,
And by opposing end them? To die: to sleep;
No more; and by a sleep to say we end
The heart-ache and the thousand natural shocks
That flesh is heir to, 'tis a consummation
Devoutly to be wish'd.`,
    viText: `Sống, hay không sống – đó là vấn đề. Chịu đựng tất cả những viên đá, những mũi tên của số mệnh phũ phàng, hay là cầm vũ khí vùng lên mà chống lại với sóng gió của biển khổ, chống lại để mà diệt chúng đi, đằng nào cao quý hơn? Chết, là ngủ. Không hơn. Và tự nhủ rằng ngủ đi tức là chấm dứt mọi đau khổ của cõi lòng và muôn vàn vết tử thương mà hình hài phải chịu đựng, kết liễu cuộc đời như thế, chẳng đáng mong muốn sao?`,
    hasTranslation: true,
    translationNote: 'Mở đầu bài độc thoại (soliloquy): Phép đối "To be / not to be", "suffer / take arms", ẩn dụ "slings and arrows", "sea of troubles", "sleep".',
    wordIds: wordsByPara['H-P05'] || []
  },
  {
    id: 'H-P06',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 2)',
    enText: `To die, to sleep;
To sleep: perchance to dream: ay, there's the rub;
For in that sleep of death what dreams may come
When we have shuffled off this mortal coil,
Must give us pause: there's the respect
That makes calamity of so long life;`,
    viText: `Chết, ngủ. Ngủ, có thể chỉ là mơ. Hừ! Đây mới là điều khó khăn. Vì, trong giấc ngủ của cõi chết ấy, khi ta đã thoát khỏi cái thể xác trần tục này, những giấc mơ nào sẽ tới, điều đó làm cho ta phải ngừng lại mà suy nghĩ. Chính điều đó gây ra bao tai hoạ cho cuộc sống dằng dặc này!`,
    hasTranslation: true,
    translationNote: 'Phép lặp (repetition) "To die, to sleep", thành ngữ "there\'s the rub", ẩn dụ "mortal coil", trạng thái "pause", "calamity".',
    wordIds: wordsByPara['H-P06'] || []
  },
  {
    id: 'H-P07',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 3)',
    enText: `For who would bear the whips and scorns of time,
The oppressor's wrong, the proud man's contumely,
The pangs of despised love, the law's delay,
The insolence of office, and the spurns
That patient merit of the unworthy takes,
When he himself might his quietus make
With a bare bodkin?`,
    viText: `Bởi vì, ai là người có thể chịu đựng những roi vọt và khinh khi của thời đại, sự áp bức của kẻ bạo ngược, hống hách của kẻ kiêu căng, những nỗi giày vò của tình yêu tuyệt vọng, sự trì chậm của công lí, hỗn xược của cường quyền và sự miệt thị của kẻ bất tài đối với đức tài nhẫn nhục, khi chỉ cần một mũi dùi là có thể đưa mình đến chỗ yên nghỉ?`,
    hasTranslation: true,
    translationNote: 'Liệt kê 7 nỗi khổ đau của kiếp người thời Phục Hưng; công cụ tự giải thoát "bare bodkin" và ý niệm "quietus".',
    wordIds: wordsByPara['H-P07'] || []
  },
  {
    id: 'H-P08',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 4)',
    enText: `who would fardels bear,
To grunt and sweat under a weary life,
But that the dread of something after death,
The undiscover'd country from whose bourn
No traveller returns, puzzles the will,
And makes us rather bear those ills we have
Than fly to others that we know not of?`,
    viText: `Ai là người muốn mang gánh nặng, than vãn rên rỉ, đổ mồ hôi dưới cuộc đời mệt mỏi này, nếu không phải vì sợ một cái gì mênh mang sau khi chết, cả một thế giới huyền bí mà đã vượt biên cương thì không một du khách nào còn quay trở lại, nỗi sợ làm cho tâm trí rối bời, khiến ta thà cam chịu mọi khổ nhục trên cõi thế này còn hơn là bay tới những nỗi khổ nhục khác mà ta chưa hề biết tới?`,
    hasTranslation: true,
    translationNote: 'Khái niệm "fardels" (gánh nặng), ẩn dụ "undiscovered country" (cõi chết), ranh giới "bourn" và sự bất định siêu hình.',
    wordIds: wordsByPara['H-P08'] || []
  },
  {
    id: 'H-P09',
    speaker: 'HĂM-LÉT (Độc thoại — Phần 5)',
    enText: `Thus conscience does make cowards of us all;
And thus the native hue of resolution
Is sicklied o'er with the pale cast of thought,
And enterprises of great pith and moment
With this regard their currents turn awry,
And lose the name of action.`,
    viText: `Chính nỗi vướng mắc của tâm tư làm cho chúng ta trở thành hèn mạt tất cả; và ngọn lửa của quyết tâm vừa bùng lên đã nhợt nhạt ốm yếu đi trước ánh leo lắt của ý nghĩ đó, bao dự kiến lớn lao, cao quý cũng phải xoay chiều đổi hướng, chẳng thể biến thành hành động.`,
    hasTranslation: true,
    translationNote: 'Bi kịch của tư tưởng: "conscience", đối lập màu sắc "native hue of resolution" / "pale cast of thought", nghĩa then chốt "moment".',
    wordIds: wordsByPara['H-P09'] || []
  },
  {
    id: 'H-P10',
    speaker: 'HĂM-LÉT',
    stageDirection: '[Hăm-lét ngừng độc thoại khi thấy Ô-phê-li-a]',
    enText: `Soft you now!
The fair Ophelia! Nymph, in thy orisons
Be all my sins remember'd.`,
    viText: `Thôi khẽ chứ! Kìa nàng Ô-phê-li-a kiều diễm! Nữ thần ơi, khi nàng cầu nguyện, xin đừng quên những tội lỗi của tôi nhé.`,
    hasTranslation: true,
    translationNote: 'Chuyển đoạn: lời gọi "Nymph" và thỉnh cầu "orisons" mang màu sắc cổ điển và tôn giáo.',
    wordIds: wordsByPara['H-P10'] || []
  },
  {
    id: 'H-P11',
    speaker: 'Ô-PHÊ-LI-A & HĂM-LÉT',
    enText: `OPHELIA
Good my lord,
How does your honour for this many a day?

HAMLET
I humbly thank you; well, well, well.

OPHELIA
My lord, I have remembrances of yours,
That I have longed long to re-deliver;
I pray you, now receive them.

HAMLET
No, not I;
I never gave you aught.

OPHELIA
My honour'd lord, you know right well you did;
And, with them, words of so sweet breath composed
As made the things more rich: their perfume lost,
Take these again; for to the noble mind
Rich gifts wax poor when givers prove unkind.
There, my lord.`,
    viText: `Ô-PHÊ-LI-A – Thưa Điện hạ, bao lâu nay sức khoẻ Điện hạ thế nào?

HĂM-LÉT – Xin đa tạ cô em, như thường, như thường, như thường.

Ô-PHÊ-LI-A – Thưa Điện hạ, tiện thiếp có giữ đây vài kỉ vật của Người gửi tặng mà từ lâu thiếp vẫn mong được gửi lại. Nay xin Điện hạ thu nhận cho.

HĂM-LÉT – Không, không phải tôi. Tôi chưa bao giờ tặng cô em cái gì cả.

Ô-PHÊ-LI-A – Kính thưa Điện hạ, Người biết rõ là Người đã tặng thiếp, lại kèm theo cả những lời xiết bao tình tứ làm cho tặng phẩm càng tăng giá bội phần. Nay hương đã tàn phai, xin Người nhận lại cho. Vì đối với một tâm hồn cao quý, quà tặng quý giá đến đâu chăng nữa, nào còn có ý nghĩa gì một khi người trao đã thờ ơ lạnh nhạt. Thưa Điện hạ đây ạ.`,
    hasTranslation: true,
    translationNote: 'Cuộc đối thoại trao trả kỷ vật: ý niệm về phẩm giá nhân văn "noble mind" và quy luật tình cảm "Rich gifts wax poor".',
    wordIds: wordsByPara['H-P11'] || []
  },
  {
    id: 'H-P12',
    speaker: 'HĂM-LÉT & Ô-PHÊ-LI-A',
    stageDirection: '[Hăm-lét tra vấn về đức hạnh và nhan sắc]',
    enText: `HAMLET
Ha, ha! are you honest?

OPHELIA
My lord?

HAMLET
Are you fair?

OPHELIA
What means your lordship?

HAMLET
That if you be honest and fair, your honesty should admit no discourse to your beauty.

OPHELIA
Could beauty, my lord, have better commerce than with honesty?

HAMLET
Ay, truly; for the power of beauty will sooner transform honesty from what it is to a bawd than the force of honesty can translate beauty into his likeness: this was sometime a paradox, but now the time gives it proof. I did love you once.

OPHELIA
Indeed, my lord, you made me believe so.`,
    viText: `HĂM-LÉT – A ha! Cô em có phải là người đức hạnh không?

Ô-PHÊ-LI-A – Thưa Điện hạ!…

HĂM-LÉT – Cô em có phải là người nhan sắc không?

Ô-PHÊ-LI-A – Điện hạ định hỏi gì?

HĂM-LÉT – Nếu cô vừa là người đức hạnh lại vừa nhan sắc, thì đức hạnh làm sao có thể nói chuyện được với nhan sắc của cô?

Ô-PHÊ-LI-A – Sao, thưa Điện hạ, nhan sắc còn có thể hoà hợp với cái gì hơn là đức hạnh?

HĂM-LÉT – Chứ sao! Vì nhan sắc có mãnh lực biến đức hạnh thành phóng đãng, nhưng đức hạnh không thể nào khép nhan sắc vào khuôn khổ nết na. Ngày xưa, đó là điều nghịch lí, nhưng ngày nay thì đã được chứng thực rồi. Có một thời, tôi đã yêu cô em.

Ô-PHÊ-LI-A – Thực thế, thưa Điện hạ, chính Người đã làm cho thiếp tưởng như vậy.`,
    hasTranslation: true,
    translationNote: 'Vấn đề trọng tâm SGK: mối quan hệ giữa nhan sắc (beauty) và đức hạnh (honesty) trong thời đại đảo điên.',
    wordIds: wordsByPara['H-P12'] || []
  },
  {
    id: 'H-P13',
    speaker: 'HĂM-LÉT, Ô-PHÊ-LI-A, VUA CLAUDIUS, PÔ-LÔ-NI-ÚT (Mở rộng)',
    stageDirection: '[Phần nguyên tác tiếp nối của Cảnh 1]',
    enText: `HAMLET
You should not have believed me; for virtue cannot so inoculate our old stock but we shall relish of it: I loved you not.
OPHELIA
I was the more deceived.
HAMLET
Get thee to a nunnery: why wouldst thou be a breeder of sinners? I am myself indifferent honest; but yet I could accuse me of such things that it were better my mother had not borne me: I am very proud, revengeful, ambitious, with more offences at my beck than I have thoughts to put them in, imagination to give them shape, or time to act them in. What should such fellows as I do crawling between earth and heaven? We are arrant knaves, all; believe none of us. Go thy ways to a nunnery. Where's your father?
OPHELIA
At home, my lord.
HAMLET
Let the doors be shut upon him, that he may play the fool no where but in's own house. Farewell.
OPHELIA
O, help him, you sweet heavens!
HAMLET
If thou dost marry, I'll give thee this plague for thy dowry: be thou as chaste as ice, as pure as snow, thou shalt not escape calumny. Get thee to a nunnery, go: farewell. Or, if thou wilt needs marry, marry a fool; for wise men know well enough what monsters you make of them. To a nunnery, go, and quickly too. Farewell.
OPHELIA
O heavenly powers, restore him!
HAMLET
I have heard of your paintings too, well enough; God has given you one face, and you make yourselves another: you jig, you amble, and you lisp, and nick-name God's creatures, and make your wantonness your ignorance. Go to, I'll no more on't; it hath made me mad. I say, we will have no more marriages: those that are married already, all but one, shall live; the rest shall keep as they are. To a nunnery, go.
(Exit)
OPHELIA
O, what a noble mind is here o'erthrown! The courtier's, soldier's, scholar's, eye, tongue, sword; The expectancy and rose of the fair state, The glass of fashion and the mould of form, The observed of all observers, quite, quite down!...
KING CLAUDIUS
Love! his affections do not that way tend; Nor what he spake, though it lack'd form a little, Was not like madness. There's something in his soul, O'er which his melancholy sits on brood; And I do doubt the hatch and the disclose Will be some danger: which for to prevent, I have in quick determination Thus set it down: he shall with speed to England...
LORD POLONIUS
It shall do well: but yet do I believe The origin and commencement of his grief Sprung from neglected love...
KING CLAUDIUS
It shall be so: Madness in great ones must not unwatch'd go.
(Exeunt)`,
    viText: `[Chưa có bản dịch trong tài liệu cung cấp. Phần nguyên tác mở rộng giúp học sinh THPT Chuyên Văn đối chiếu toàn cảnh kết thúc Hồi 3 Cảnh 1 sau phần trích dịch của SGK].`,
    hasTranslation: false,
    translationNote: 'Phần nguyên tác mở rộng: Shakespeare đẩy xung đột kịch lên cao trào; Vua Claudius quyết định đày Hamlet sang nước Anh.',
    wordIds: wordsByPara['H-P13'] || []
  }
];

// 5. HAMLET_MINDMAP
const HAMLET_MINDMAP = {
  centralTopic: 'Nan đề Hiện sinh và Bốn Trường nghĩa Trọng tâm của Hamlet',
  description: 'Trong Hồi III Cảnh 1, 234 từ vựng Hamlet tạo thành bốn trường nghĩa lớn: đau khổ và áp bức, chiến đấu và hành động, cái chết và thế giới bên kia, suy nghĩ – do dự. Chính sự va chạm giữa bốn trường nghĩa này tạo nên xung đột nội tâm Hăm-lét.',
  branches: [
    {
      id: 'branch-1',
      title: 'Đau khổ và Áp bức',
      color: '#A66E53',
      description: 'Tổng thể đau khổ làm cuộc đời kéo dài trở thành gánh nặng dưới roi vọt và sự áp bức của thời đại.',
      literarySignificance: 'Bức tranh hiện thực đen tối thời Phục Hưng: con người bị bủa vây bởi bất công quyền lực, luật pháp trì trệ và cường quyền hỗn xược.',
      quoteEvidence: {
        en: 'For who would bear the whips and scorns of time, The oppressor\'s wrong, the proud man\'s contumely...',
        vi: 'Bởi vì, ai là người có thể chịu đựng những roi vọt và khinh khi của thời đại, sự áp bức của kẻ bạo ngược, hống hách của kẻ kiêu căng...',
        paragraphId: 'H-P07'
      },
      relatedWordIds: ['HAM-26', 'HAM-27', 'HAM-31', 'HAM-32', 'HAM-33', 'HAM-34', 'HAM-35', 'HAM-36', 'HAM-37', 'HAM-41', 'HAM-42', 'HAM-83']
    },
    {
      id: 'branch-2',
      title: 'Chiến đấu và Hành động',
      color: '#69705A',
      description: 'Ý thức quật khởi, cầm vũ khí vùng lên chống lại sóng gió biển khổ thay vì cắn răng cam chịu.',
      literarySignificance: 'Vẻ đẹp của phẩm giá nhân văn: con người không khuất phục trước số mệnh mù quáng mà sẵn sàng nghênh chiến để chấm dứt đau khổ.',
      quoteEvidence: {
        en: 'Or to take arms against a sea of troubles, And by opposing end them?',
        vi: 'hay là cầm vũ khí vùng lên mà chống lại với sóng gió của biển khổ, chống lại để mà diệt chúng đi, đằng nào cao quý hơn?',
        paragraphId: 'H-P05'
      },
      relatedWordIds: ['HAM-22', 'HAM-24', 'HAM-25', 'HAM-46', 'HAM-92', 'HAM-201', 'HAM-208', 'HAM-209', 'HAM-210']
    },
    {
      id: 'branch-3',
      title: 'Cái chết và Thế giới Bên kia',
      color: '#4A5568',
      description: 'Ẩn dụ cái chết như giấc ngủ, nhưng bị chặn lại bởi nỗi sợ những giấc mơ và vùng đất huyền bí chưa ai trở lại.',
      literarySignificance: 'Nỗi hoang mang siêu hình muôn thuở của nhân loại: cái chết không chắc đã là sự chấm dứt, mà có thể là khởi đầu của sự bất định khôn lường.',
      quoteEvidence: {
        en: 'The undiscover\'d country from whose bourn No traveller returns, puzzles the will...',
        vi: 'cả một thế giới huyền bí mà đã vượt biên cương thì không một du khách nào còn quay trở lại, nỗi sợ làm cho tâm trí rối bời...',
        paragraphId: 'H-P08'
      },
      relatedWordIds: ['HAM-29', 'HAM-30', 'HAM-40', 'HAM-43', 'HAM-44', 'HAM-45', 'HAM-155', 'HAM-156', 'HAM-157', 'HAM-158', 'HAM-159', 'HAM-202', 'HAM-206']
    },
    {
      id: 'branch-4',
      title: 'Suy nghĩ và Do dự',
      color: '#718096',
      description: 'Mâu thuẫn bi kịch giữa chiều sâu của trí tuệ tự ý thức và sự suy yếu, tê liệt của quyết tâm hành động.',
      literarySignificance: 'Khắc họa căn bệnh thời đại của người trí thức: suy xét quá nhiều khiến quyết tâm nhợt nhạt đi trước ánh leo lắt của ý nghĩ.',
      quoteEvidence: {
        en: 'And thus the native hue of resolution Is sicklied o\'er with the pale cast of thought...',
        vi: 'và ngọn lửa của quyết tâm vừa bùng lên đã nhợt nhạt ốm yếu đi trước ánh leo lắt của ý nghĩ đó...',
        paragraphId: 'H-P09'
      },
      relatedWordIds: ['HAM-5', 'HAM-47', 'HAM-48', 'HAM-82', 'HAM-88', 'HAM-89', 'HAM-90', 'HAM-91', 'HAM-93', 'HAM-162', 'HAM-163', 'HAM-164']
    }
  ]
};

// 6. HAMLET_QUIZ
const HAMLET_QUIZ = [
  {
    id: 'HQ-01',
    workId: 'hamlet',
    category: 'context_meaning',
    categoryLabel: 'Hiểu từ trong ngữ cảnh',
    questionType: 'single_choice',
    prompt: 'Trong câu "enterprises of great pith and moment", từ "moment" (mục HAM-210) có nghĩa là gì theo ngữ cảnh?',
    options: [
      'Khoảnh khắc, giây phút thoáng qua của thời gian.',
      'Tầm vóc, sức nặng, tầm quan trọng to lớn của những dự định lớn.',
      'Động lượng chuyển động vật lý của vũ khí.',
      'Cơ hội may mắn ngẫu nhiên do số phận ban tặng.'
    ],
    correctAnswer: 1,
    rationale: 'Mục HAM-210 trong tài liệu chỉ rõ: "Điểm dễ dịch sai nhất: moment ≠ khoảnh khắc trong câu này; ở đây là tầm vóc, sức nặng của những dự định lớn (Ý tương ứng trong SGK: những dự kiến lớn lao, cao quý)".',
    relatedWordId: 'HAM-210',
    relatedParagraphId: 'H-P09'
  },
  {
    id: 'HQ-02',
    workId: 'hamlet',
    category: 'translation_contrast',
    categoryLabel: 'Đối chiếu Anh – Việt',
    questionType: 'single_choice',
    prompt: 'Từ "honesty" (HAM-133) trong cuộc đối thoại giữa Hăm-lét và Ô-phê-li-a được dịch trong SGK là gì và mang nét nghĩa lịch sử nào?',
    options: [
      'Được dịch là "tính trung thực", nghĩa là không nói dối trong kinh doanh.',
      'Được dịch là "đức hạnh", liên quan đến phẩm hạnh và sự trong sạch, trinh tiết của phụ nữ thời Elizabeth.',
      'Được dịch là "lòng quả cảm", chỉ dũng khí chiến đấu của hiệp sĩ.',
      'Được dịch là "sự ngây thơ", chỉ sự non nớt của thiếu nữ cung đình.'
    ],
    correctAnswer: 1,
    rationale: 'Mục HAM-133 trong tài liệu nêu rõ: "honesty trong ngữ cảnh phụ nữ thời Elizabeth có thể liên quan phẩm hạnh và trinh tiết. SGK dịch là \'đức hạnh\'. Nghĩa lịch sử khác với \'honesty = trung thực\' hiện nay".',
    relatedWordId: 'HAM-133',
    relatedParagraphId: 'H-P12'
  },
  {
    id: 'HQ-03',
    workId: 'hamlet',
    category: 'literary_analysis',
    categoryLabel: 'Phân tích văn học & bối cảnh',
    questionType: 'single_choice',
    prompt: 'Trong đoạn trích, hệ thống từ vựng của Hamlet tạo thành 4 trường nghĩa lớn nào gây nên xung đột nội tâm nhân vật?',
    options: [
      'Tình yêu, thù hận, vương quyền và tiền tài.',
      'Đau khổ và áp bức; Chiến đấu và hành động; Cái chết và thế giới bên kia; Suy nghĩ – do dự.',
      'Thiên thần, ác quỷ, luyện ngục và thiên đàng.',
      'Tu viện, cung đình, chiến trường và đại dương.'
    ],
    correctAnswer: 1,
    rationale: 'Phần Nhận xét tổng kết tài liệu khẳng định: "Trong đoạn trích, từ vựng Hamlet tạo thành bốn trường nghĩa lớn: đau khổ và áp bức, chiến đấu và hành động, cái chết và thế giới bên kia, và suy nghĩ – do dự. Chính sự va chạm giữa bốn trường nghĩa này tạo nên xung đột nội tâm Hăm-lét".',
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
      { id: 'm4', left: 'bourn', right: 'biên cương của thế giới sau cái chết' }
    ],
    rationale: 'Căn cứ các mục HAM-157, HAM-40, HAM-41, HAM-44 trong bảng đối chiếu 234 mục từ của tài liệu Hamlet.',
    relatedParagraphId: 'H-P07'
  },
  {
    id: 'HQ-05',
    workId: 'hamlet',
    category: 'translation_contrast',
    categoryLabel: 'Đối chiếu Anh – Việt',
    questionType: 'fill_blank',
    prompt: 'Điền cách dịch chuẩn của SGK vào chỗ trống: "slings and arrows of outrageous fortune" (HAM-23) được SGK dịch là "những viên đá, những mũi tên của _____ phũ phàng":',
    options: ['thời gian', 'số mệnh', 'chiến trận', 'kẻ bạo ngược'],
    correctAnswer: 1,
    rationale: 'Mục HAM-23 tài liệu ghi nhận: "outrageous fortune - SGK dịch: số mệnh phũ phàng; không hiểu fortune là may mắn".',
    relatedWordId: 'HAM-23',
    relatedParagraphId: 'H-P05'
  }
];

// 7. HAMLET_REFLECTIONS
const HAMLET_REFLECTIONS = [
  {
    id: 'HR-01',
    title: 'Xung đột giữa Hành động và Suy tưởng trong Độc thoại',
    question: 'Dựa vào bảng 234 từ ngữ, hãy phân tích sự va chạm giữa trường nghĩa "chiến đấu và hành động" (take arms, opposing, resolution) và trường nghĩa "suy nghĩ – do dự" (conscience, thought, pause). Tại sao sự suy ngẫm lại làm cho lòng quyết tâm bị "nhợt nhạt ốm yếu đi"?',
    guidingHints: [
      'Đối chiếu cặp đối lập: "native hue of resolution" (HAM-46) và "pale cast of thought" (HAM-48).',
      'Ý nghĩa của từ "conscience" (HAM-90): vừa là lương tâm luân lý không muốn vấy máu vô tội, vừa là sự tự ý thức lường trước những hệ quả bất định sau cái chết.',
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
      'Xem xét hoàn cảnh kịch: Hăm-lét biết mình đang bị rình rập bởi Vua Claudius và Pô-lô-ni-út nấp sau bức rèm (lawful espials - HAM-117).',
      'Nhan sắc (beauty - HAM-134) không có đức hạnh (honesty - HAM-133) bảo vệ sẽ dễ dàng bị quyền lực cung đình thao túng làm mồi nhử.',
      'Sự hoài nghi tuyệt vọng của Hăm-lét đối với sự trong sạch của con người trong một thế giới mà "vẻ trầm mặc thành kính dùng để đánh lừa cả ma quỷ".'
    ],
    literaryEvidence: {
      en: '...for the power of beauty will sooner transform honesty from what it is to a bawd than the force of honesty can translate beauty into his likeness: this was sometime a paradox, but now the time gives it proof.',
      vi: 'Vì nhan sắc có mãnh lực biến đức hạnh thành phóng đãng, nhưng đức hạnh không thể nào khép nhan sắc vào khuôn khổ nết na. Ngày xưa, đó là điều nghịch lí, nhưng ngày nay thì đã được chứng thực rồi.',
      analysisNote: 'Lời thoại mang tính triết luận cay đắng vạch trần sự giả dối của cung đình Elsinore.'
    }
  }
];

// Generate TypeScript Content
let tsCode = `import { WordGroup, WordItem, TextParagraph, WorkOverview, MindMapData, QuizQuestion, ReflectionPrompt } from '../types/index';

export const HAMLET_GROUPS: WordGroup[] = ${JSON.stringify(HAMLET_GROUPS, null, 2)};

export const HAMLET_OVERVIEW: WorkOverview = ${JSON.stringify(HAMLET_OVERVIEW, null, 2)};

export const HAMLET_PARAGRAPHS: TextParagraph[] = ${JSON.stringify(HAMLET_PARAGRAPHS, null, 2)};

export const HAMLET_WORDS: WordItem[] = ${JSON.stringify(parsedItems, null, 2)};

export const HAMLET_MINDMAP: MindMapData = ${JSON.stringify(HAMLET_MINDMAP, null, 2)};

export const HAMLET_QUIZ: QuizQuestion[] = ${JSON.stringify(HAMLET_QUIZ, null, 2)};

export const HAMLET_REFLECTIONS: ReflectionPrompt[] = ${JSON.stringify(HAMLET_REFLECTIONS, null, 2)};
`;

fs.writeFileSync('src/data/hamletData.ts', tsCode);
console.log('Successfully wrote src/data/hamletData.ts with 234 items!');
