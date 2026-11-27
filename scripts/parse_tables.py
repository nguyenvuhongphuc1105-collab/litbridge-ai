# scripts/parse_tables.py
import re
import json

dream_raw = """1 THUẬT NGỮ LÍ LUẬN VĂN HỌC
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	1
	imagery – bổ trợ; liên hệ tr. 80–83
	Danh từ
	Hệ thống hình ảnh gợi cảm giác
	Hình ảnh ánh sáng, bóng tối, mùa hè, mùa thu, núi đá, dòng nước giúp hình dung bất công và tự do
	Không áp dụng
	Văn học: Không chỉ gồm hình ảnh thị giác mà còn gợi âm thanh, nhiệt độ, vận động.
Nguồn: Poetry Foundation. (www.poetryfoundation.org)
	2
	symbol – bổ trợ; liên hệ tr. 80, 82
	Danh từ
	Biểu tượng
	Ánh sáng gợi hi vọng; xiềng xích gợi áp bức; ốc đảo gợi sự sống và giải thoát
	Không áp dụng
	Văn học: Phân tích lớp nghĩa vượt khỏi sự vật cụ thể; không mặc định mọi hình ảnh đều là biểu tượng cố định.
	3
	tone – bổ trợ; liên hệ toàn bài
	Danh từ
	Giọng điệu
	Giọng lên án bất công, kiên quyết đòi quyền sống, tha thiết và tin tưởng vào tương lai
	Không áp dụng
	Văn học: Phân biệt giọng điệu của người nói với cảm xúc của người nghe. Liên hệ câu hỏi bên lề tr. 82.
	2 THỂ LOẠI VÀ PHƯƠNG THỨC NGHỆ THUẬT
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	4
	oratory – bổ trợ; toàn bài
	Danh từ
	Nghệ thuật diễn thuyết
	Kết hợp lập luận, nhịp điệu và cảm xúc để thuyết phục đám đông, thúc đẩy hành động
	Không áp dụng
	Ngôn ngữ: Phân biệt với speech: một bài phát biểu cụ thể. Không đồng nhất hoàn toàn với “văn nghị luận”.
	5
	anaphora – bổ trợ; tr. 80–83
	Danh từ
	Phép điệp đầu
	Lặp phần đầu câu hoặc mệnh đề: “One hundred years later”, “I have a dream”, “Let freedom ring”
	Không áp dụng
	Văn học: Nhấn mạnh vị trí lặp ở đầu câu/mệnh đề, tạo nhịp và sức thuyết phục.
Nguồn: Poetry Foundation. (www.poetryfoundation.org)
	6
	metaphor – bổ trợ; tr. 80–83
	Danh từ
	Ẩn dụ
	Diễn đạt bất công bằng gông cùm, cát lún; hi vọng bằng ánh sáng, đá, ốc đảo
	Không áp dụng
	Văn học: Chuyển vấn đề trừu tượng thành hình ảnh có thể cảm nhận.
Nguồn: Poetry Foundation. (www.poetryfoundation.org)
	7
	simile – bổ trợ; tr. 80, 82
	Danh từ
	Phép so sánh
	So sánh công lí với dòng nước; thời khắc giải phóng với bình minh
	Không áp dụng
	Ngôn ngữ: Thường có like/as. Cần phân biệt với ẩn dụ khi phân tích nguyên tác.
Nguồn: Poetry Foundation. (www.poetryfoundation.org)
	8
	allusion – bổ trợ; tr. 80, 82–83
	Danh từ
	Sự dẫn chiếu, gợi nhắc
	Gợi tới Lincoln, văn kiện lập quốc, Kinh Thánh và lời ca quen thuộc
	Không áp dụng
	Ngôn ngữ: Không phải trường hợp nào cũng gọi là “điển tích”; có thể dùng “dẫn chiếu lịch sử”, “dẫn chiếu Kinh Thánh”.
Nguồn: Academy of American Poets. (poets.org)
	3 TỪ NGỮ ĐẶC THÙ CỦA THẾ GIỚI NGHỆ THUẬT
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	9
	beacon light of hope – đoạn nhắc sắc lệnh giải phóng, tr. 80
	Cụm danh từ
	Ánh sáng báo hiệu, dẫn đường của hi vọng
	Sắc lệnh đem đến phương hướng và niềm tin cho người bị nô dịch
	“ngọn hải đăng của hi vọng”
	Giá trị phân tích: Beacon không chỉ có nghĩa “hải đăng”; bản dịch lựa chọn hình ảnh cụ thể làm nổi bật chức năng soi đường.
	10
	seared in the flames of withering injustice – cùng đoạn, tr. 80
	Seared: quá khứ phân từ trong cấu trúc bị động; withering: tính từ dạng phân từ
	Bị đốt cháy; sự bất công làm héo mòn
	Bất công gây tổn thương dữ dội, hủy hoại đời sống và tinh thần
	“bị thiêu rụi bởi ngọn lửa bất công đáng khinh miệt”
	Ngôn ngữ: Withering bổ sung nét nghĩa làm suy kiệt.
Văn học: Hai lớp hình ảnh bỏng cháy và héo mòn cùng nhấn mạnh sức tàn phá.
	11
	joyous daybreak / long night of their captivity – cuối đoạn nhắc sắc lệnh, tr. 80
	Hai cụm danh từ
	Bình minh vui mừng / đêm dài bị giam hãm
	Đối lập thời khắc giải phóng với thời gian dài sống trong nô lệ
	“một ánh bình minh hạnh phúc” / “màn đêm đọa đày”
	Giá trị phân tích: Captivity nhấn tình trạng mất tự do; “đọa đày” nhấn nỗi đau khổ.
	12
	manacles of segregation / chains of discrimination – đoạn “One hundred years later”, tr. 80
	Hai cụm danh từ
	Còng tay của sự phân li / xiềng xích của sự kì thị
	Cơ chế xã hội tiếp tục trói buộc người da đen bằng sự phân biệt và kì thị
	“gông cùm xiềng xích của sự phân biệt chủng tộc và kì thị”
	Ngôn ngữ: Manacles thiên về còng tay, chains là dây xích.
Văn học: Mục này phân tích hình ảnh; hai khái niệm xã hội được giải thích tại mục 38.
	13
	quicksands of racial injustice – đoạn kêu gọi hành động ngay, tr. 80–81
	Cụm danh từ; quicksands là danh từ trung tâm
	Những vùng cát lún của sự bất công về chủng tộc
	Tình trạng phân biệt chủng tộc đẩy đất nước vào thế bất ổn, càng để kéo dài càng khó thoát ra
	“vùng cát lún của sự bất công phân biệt chủng tộc”
	Văn học: Cát lún là hình ảnh của một nền đất không thể đứng vững, lại có sức kéo người ta chìm xuống. Từ đấy, khiến sự bất công hiện lên như một hiểm nguy cần thoát khỏi ngay, phù hợp với lời thúc giục Now is the time lặp lại ở đoạn này.
Giá trị phân tích: Bản dịch giữ được hình ảnh và tác động chính; “vùng” giúp diễn đạt tự nhiên trong tiếng Việt.
	14
	solid rock of brotherhood – cùng câu, tr. 80–81
	Cụm danh từ; rock là danh từ trung tâm
	Tảng đá rắn chắc của tình anh em
	Một xã hội có nền tảng vững bền nhờ người da đen và da trắng thừa nhận sự gắn bó, bình đẳng với nhau
	“tảng đá vững chắc của tình anh em”
	Văn học: Solid rock đối lập trực tiếp với quicksands: từ chỗ không thể đứng vững sang chỗ có thể đặt nền móng lâu dài.
Lịch sử – văn hóa: Brotherhood trong bài diễn văn vượt ra ngoài tình anh em trong gia đình; nó chỉ sự đoàn kết giữa những con người từng bị chia rẽ bởi màu da.
Giá trị phân tích: Bản dịch giữ cả hình ảnh “tảng đá” lẫn nghĩa khái quát “tình anh em”
	15
	sweltering summer of the Negro’s legitimate discontent – cuối tr. 80–đầu tr. 81; tr. 80–81
	Cụm danh từ; sweltering là tính từ
	Mùa hè nóng hầm hập, ngột ngạt của sự bất mãn chính đáng nơi người da đen
	Hiện thực phân biệt chủng tộc khiến sự bất bình chính đáng trở nên gay gắt, không thể tiếp tục bị phớt lờ
	“Mùa hè ngột ngạt của người da đen với sự bất mãn chính đáng”
	Ngôn ngữ: Cần giữ legitimate: tác giả khẳng định sự bất mãn ấy có lí do chính đáng, không phải cơn giận vô cớ.
Văn học: Summer không chỉ thời gian trong năm mà là hình ảnh cho tình thế xã hội đang bức bối; sweltering khiến người nghe cảm nhận gần như bằng cơ thể sức nóng của sự bất bình.
Nguồn: kinginstitute.stanford.edu
	16
	an invigorating autumn of freedom and equality – cuối tr. 80–đầu tr. 81; tr. 80–81
	Cụm danh từ; invigorating là tính từ
	Mùa thu đem lại sinh lực của tự do và bình đẳng
	Viễn cảnh một xã hội tự do, bình đẳng, đem đến sức sống mới sau thời kì ngột ngạt vì bất công
	“làn gió thu của tự do và bình đẳng mát mẻ thổi đến”
	Văn học: Autumn đối lập với summer, tạo hình ảnh một thời kì mới thay thế hiện tại bức bối.
Giá trị phân tích: Bản dịch SGK chuyển “mùa thu” thành “làn gió thu”, thêm cảm giác gió mát để câu văn giàu sức gợi. Tuy vậy, invigorating nhấn vào khả năng tiếp thêm sinh lực, nên “mát mẻ” mới thể hiện rõ cảm giác dễ chịu, chưa truyền hết nét nghĩa này.
	17
	oasis of freedom and justice – ước mơ về Mississippi, tr. 82
	Cụm danh từ
	Ốc đảo của tự do và công lí
	Nơi từng ngột ngạt vì áp bức trở thành không gian sống tốt đẹp
	“ốc đảo của tự do và công lí”
	Văn học: Hình ảnh có sức gợi nhờ đặt sau cái nóng của bất công và đàn áp.
	18
	jangling discords / a beautiful symphony of brotherhood – tr. 82–83
	Hai cụm danh từ
	Những âm thanh chói tai, nghịch âm / bản giao hưởng đẹp
	Chuyển từ xung đột xã hội sang chung sống hòa hợp
	“những nốt nhạc bất hoà” / “bản hoà âm tuyệt đẹp của tình anh em”
	Ngôn ngữ: Jangling gợi âm thanh va đập, chói tai; symphony gợi nhiều thành phần phối hợp thành một chỉnh thể.
	19
	hallowed spot – đoạn “We have also come”, tr. 80
	Cụm danh từ; hallowed: tính từ dạng phân từ
	Nơi được tôn kính, thiêng liêng
	Không gian diễn thuyết mang ý nghĩa lịch sử và tinh thần
	“nơi thiêng liêng này”
	Lịch sử – văn hóa: Không chỉ là địa điểm trang nghiêm; từ còn gợi những giá trị được cộng đồng thành kính tôn trọng.
	20
	rise from the dark and desolate valley of segregation – đoạn kêu gọi đòi công lí ngay, tr. 80
	Cụm động từ; rise from + cụm danh từ
	Vươn lên khỏi thung lũng tối tăm, hoang vắng của sự chia tách
	Thoát khỏi tình trạng người da đen bị cách biệt và đối xử bất bình đẳng để hướng tới công lí chủng tộc
	“giải thoát khỏi bóng đêm và cái thung lũng hoang tàn của sự phân biệt chủng tộc”
	Ngôn ngữ: Trong nguyên tác, dark và desolate cùng bổ nghĩa cho valley.
Văn học: Segregation trở thành một “thung lũng” thấp, tối và hoang vắng; rise from gợi nỗ lực chủ động vươn ra khỏi hoàn cảnh ấy.
Giá trị phân tích: Bản dịch SGK tách dark thành hình ảnh riêng “bóng đêm”, giữ desolate valley là “thung lũng hoang tàn”, đồng thời chuyển rise from thành “giải thoát khỏi”. Cách dịch làm rõ ý thoát khỏi áp bức, nhưng giảm nét nghĩa vươn lên của động từ rise. Ngoài ra, segregation nhấn vào tình trạng “phân biệt chủng tộc”.
	21
	material prosperity – đoạn “One hundred years later”, tr. 80
	Cụm danh từ
	Sự sung túc về vật chất
	Sự giàu có của xã hội tương phản với cảnh nghèo của người da đen
	“thịnh vượng về vật chất”
	Ngôn ngữ: Material giới hạn sự thịnh vượng ở phương diện vật chất; không đồng nghĩa với công bằng xã hội.
	22
	thirst for freedom – đoạn “Let us not seek”, tr. 81
	Cụm danh từ
	Cơn khát tự do
	Nhu cầu tự do mãnh liệt và thiết yếu
	“cơn khát tự do”
	Văn học: Tự do được hình dung như nước cần cho sự sống; nối với hình ảnh uống và chiếc chén ở sau.
	23
	snow-capped Rockies – chuỗi “Let freedom ring”, tr. 83
	Cụm danh từ; snow-capped: tính từ ghép
	Dãy Rockies có tuyết phủ trên đỉnh
	Cảnh quan đất nước được đưa vào viễn cảnh tự do lan rộng
	“dãy Rốc-ki (Rockies) phủ tuyết”
	Ngôn ngữ: Capped gợi tuyết phủ phần đỉnh như chiếc mũ, không nhất thiết phủ toàn bộ ngọn núi.
	24
	curvaceous slopes – cùng chuỗi, tr. 83
	Cụm danh từ
	Những sườn dốc có đường cong mềm mại
	Vẻ đẹp uốn lượn của địa hình California
	“những triền dốc mượt mà”
	Giá trị phân tích: Nguyên tác nhấn hình dáng đường cong; “mượt mà” thiên về ấn tượng mềm mại.
	4 CẢM XÚC VÀ TRẠNG THÁI TINH THẦN
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	25
	legitimate discontent – cuối tr. 80
	Cụm danh từ
	Sự bất mãn có căn cứ chính đáng
	Bất mãn vì những quyền cơ bản tiếp tục bị chối bỏ
	“sự bất mãn chính đáng”
	Ngôn ngữ: Legitimate xác nhận tính chính đáng về đạo lí, không nên chỉ hiểu là “hợp pháp”.
	26
	bitterness and hatred – đoạn nguyên tắc đấu tranh, tr. 81
	Cụm hai danh từ
	Cay đắng, oán giận và căm ghét
	Tổn thương có nguy cơ chuyển thành thù hận, chi phối hành động
	“hận thù và cay đắng”
	Ngôn ngữ: Bitterness gồm đau đớn dai dẳng và oán giận; hatred hướng mạnh tới đối tượng bị căm ghét.
Giá trị phân tích: SGK đảo thứ tự.
	27
	distrust – đoạn nói về người da trắng, tr. 81
	Danh từ
	Sự không tin tưởng
	Tâm thế nghi kị toàn bộ người da trắng do trải nghiệm áp bức
	“ngờ vực”
	Văn học: Yêu cầu tránh biến sự tổn thương thành định kiến đối với cả cộng đồng.
	28
	unspeakable horrors – đoạn nói về bạo lực cảnh sát, tr. 81
	Cụm danh từ
	Những điều kinh hoàng không thể nói hết
	Mức độ tàn bạo vượt khả năng diễn tả thông thường
	“sự tàn bạo ghê rợn không tả xiết”
	Ngôn ngữ: Unspeakable tăng cấp mức độ, không phải “bị cấm nói”.
Văn học: Cụm vừa biểu lộ kinh hoàng vừa lên án hành vi. Tương ứng cả cụm có police brutality.
	29
	despair – hình ảnh ngọn núi, tr. 82
	Danh từ
	Tuyệt vọng
	Gần như mất niềm tin vào khả năng thay đổi hiện thực
	“tuyệt vọng” trong “núi tuyệt vọng”
	Ngôn ngữ: Mạnh hơn buồn bã hoặc thất vọng: không còn nhìn thấy lối ra.
	30
	faith – đoạn “With this faith”, tr. 82–83
	Danh từ
	Niềm tin; đức tin
	Tin vào khả năng giành tự do, đồng thời mang âm hưởng tôn giáo
	“niềm tin”
	Ngôn ngữ: Khác hope: faith nhấn sự tin tưởng nâng đỡ hành động.
Lịch sử – văn hóa: Bối cảnh tôn giáo được làm rõ trong nghiên cứu của King Institute.
Nguồn: kinginstitute.stanford.edu
	31
	languished – đoạn “One hundred years later”, tr. 80
	Dạng quá khứ phân từ của languish trong bản chép
	Héo mòn, sống lay lắt
	Chịu đựng lâu dài trong tình trạng bị gạt ra bên lề
	“gầy mòn”
	Ngôn ngữ: Không chỉ là cơ thể gầy đi; còn gợi đời sống đình trệ và tinh thần suy kiệt.
	32
	shameful condition – cuối đoạn nêu thực trạng, tr. 80
	Cụm danh từ
	Tình trạng đáng hổ thẹn
	Hiện thực bất công trái với lí tưởng quốc gia tuyên bố
	“tình trạng đáng xấu hổ này”
	Văn học: Sự phán xét hướng vào hiện thực bất công, không phải yêu cầu nạn nhân xấu hổ về bản thân.
	33
	fierce urgency of Now – đoạn kêu gọi hành động, tr. 80
	Cụm danh từ
	Tính cấp bách mãnh liệt của hiện tại
	Yêu cầu hành động ngay, không trì hoãn công lí
	“tính cấp bách của thời khắc Ngay Bây Giờ”
	Ngôn ngữ: Fierce tăng sức thúc ép, không có nghĩa “hung dữ” ở đây.
	34
	tranquility – đoạn cảnh báo, tr. 81
	Danh từ
	Sự thanh bình, yên ổn
	Trạng thái xã hội chưa thể có khi quyền công dân chưa được bảo đảm
	“sự bình yên”
	Ngôn ngữ: Dùng ở quy mô xã hội, không chỉ là sự bình tĩnh của một cá nhân.
	35
	fatigue – đoạn nói về việc tìm nơi nghỉ, tr. 81
	Danh từ
	Sự mệt mỏi, kiệt sức
	Mệt nhọc sau hành trình dài, càng nặng nề khi bị từ chối chỗ nghỉ
	“mệt mỏi”
	Văn học: Từ heavy đi kèm khiến mệt mỏi được cảm nhận như sức nặng đè lên cơ thể.
	5 VĂN HÓA VÀ LỊCH SỬ
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	36
	Emancipation Proclamation – đoạn mở đầu và chú thích, tr. 80
	Cụm danh từ riêng
	Tuyên bố giải phóng người bị nô dịch
	Văn bản của Lincoln được viện dẫn như lời hứa lịch sử về tự do
	“Tuyên ngôn Giải phóng Nô lệ”
	Lịch sử – văn hóa: Văn bản hành pháp do tổng thống Abraham Lincol ban hành vào 22/9/1862, chính thức được kí và có hiệu lực ngày 1/1/1863, tuyên bố trả tự do cho tất cả nô lệ da đen thuộc các bang của nước Mỹ
	37
	momentous decree – đoạn nhắc văn kiện giải phóng, tr. 80
	Cụm danh từ
	Sắc lệnh có ý nghĩa lớn lao
	Nhấn tầm vóc lịch sử của văn kiện vừa được nhắc đến
	“Sắc lệnh quan trọng ấy”
	Ngôn ngữ: Momentous nhấn hệ quả lớn và lâu dài.
Lịch sử – văn hóa: Đây là cách gọi lại văn kiện, không phải tên một văn kiện khác.
	38
	Negro slaves – đoạn 2, tr. 80
	Cụm danh từ
	Negro: Người da đen
Slaves: nô lệ
	Cụm này chỉ những người da đen bị bắt làm nô lệ, bị tước đoạt tự do.
	“người nô lệ da đen”
	Ngôn ngữ: Negro là từ chỉ người da đen trong cách dùng lịch sử; ở đây bổ nghĩa cho slaves.
Lịch sử – văn hóa: Hiện nay từ này đã lỗi thời và có thể gây xúc phạm, nên chỉ giữ khi trích dẫn, phân tích văn bản lịch sử.
	39
	citizenship rights – tr. 81
	Cụm danh từ
	Quyền công dân
	Được công nhận, thực hiện quyền cơ bản như bầu cử và được đối xử bình đẳng
	“quyền công dân”
	
	40
	For Whites Only – biển phân biệt đối xử, tr. 81
	Cụm giới từ dùng như thông báo
	Chỉ dành cho người da trắng
	Loại trừ người da đen khỏi không gian hoặc dịch vụ
	“Chỉ dành cho người da trắng”
	Ngôn ngữ: Whites là danh từ số nhiều chỉ người.
Lịch sử – văn hóa: Thông báo mang tính lịch sử, không phải thành ngữ.
	41
	God’s children – tr. 80, 83; tr. 83
	Cụm danh từ
	Những người con của Chúa
	Mọi người cùng thuộc cộng đồng nhân loại, có giá trị bình đẳng
	“những người con của Tạo Hoá” / “mọi người con của Tạo Hoá”
	Giá trị phân tích: Nguyên tác mang dấu ấn tôn giáo rõ; “Tạo Hoá” tạo cách diễn đạt có tính khái quát hơn.
	42
	Jews and Gentiles – đoạn kết, tr. 83
	Hai danh từ số nhiều
	Người Do Thái và người không phải Do Thái
	Đoàn kết vượt qua ranh giới cộng đồng tôn giáo
	“tín đồ đạo Do Thái hay không”
	Ngôn ngữ: Gentiles không có nghĩa “người vô thần”. Đặt cạnh Jews, từ chỉ người không phải Do Thái.
	43
	former slaves / former slave owners – ước mơ về Georgia, tr. 82
	Hai cụm danh từ
	Những người từng là nô lệ / từng sở hữu nô lệ
	Hai phía trong quan hệ áp bức quá khứ được đặt vào viễn cảnh hòa giải giữa các thế hệ
	“những nô lệ năm xưa” / “các chủ nô ngày trước”
	Ngôn ngữ: Former nghĩa là “trước đây từng là”, không phải “già”.
	44
	oppression – ước mơ về Mississippi, tr. 82
	Danh từ
	Sự áp bức, đè nén
	Tình trạng bị quyền lực bất công kìm hãm, tước quyền
	“đàn áp”
	Lịch sử – văn hóa: Đặt cạnh injustice và địa danh Mississippi, oppression chỉ tình trạng áp bức người da đen trong bối cảnh đấu tranh đòi quyền bình đẳng, chứ không phải một cảm xúc cá nhân. “Đàn áp” trong SGK chuyển được ý chính, nhưng oppression còn gợi một tình trạng kéo dài.
	45
	Protestants and Catholics – đoạn kết, tr. 83
	Hai danh từ số nhiều
	Người Tin Lành và người Công giáo
	Các cộng đồng tôn giáo cùng tham gia viễn cảnh đoàn kết
	“Công giáo hay Tin Lành”
	Ngôn ngữ: Nguyên tác gọi con người thuộc cộng đồng, không chỉ tên tôn giáo.
Giá trị phân tích: SGK đảo thứ tự.
	6 THÀNH NGỮ LỜI DẪN VÀ CỤM CẦN HIỂU TOÀN BỘ
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	46
	go down in history – câu mở đầu, tr. 80
	Thành ngữ
	
	Khẳng định tầm vóc lịch sử của cuộc biểu tình
	“đi vào lịch sử”
	
	47
	blow off steam – đầu tr. 81
	Thành ngữ; cụm động từ
	Xả hơi; giải tỏa cảm xúc dồn nén
	Cách một số người xem nhẹ phong trào, cho rằng người da đen chỉ cần trút giận
	“xả bớt sự bức xúc”
	
	48
	a rude awakening – cùng đoạn, tr. 81
	Cụm danh từ mang tính thành ngữ
	Sự tỉnh ngộ bất ngờ, khó chịu
	Cú sốc khi nhận ra phong trào sẽ không dừng nếu quyền lợi chưa được đáp ứng
	“bàng hoàng tỉnh giấc”
	Ngôn ngữ: Rude không mang nghĩa “thô lỗ” trong tổ hợp này.
	49
	business as usual – cùng đoạn, tr. 81
	Cụm thành ngữ
	Mọi việc tiếp diễn như thường lệ
	Trật tự xã hội cũ, gồm cả bất công, tiếp tục tồn tại
	“mọi việc đâu lại vào đấy cả”
	Ngôn ngữ: Không dịch thành “kinh doanh như thường lệ”; câu đang nói về tình trạng cả đất nước.
	50
	shake the foundations of our nation – đoạn cảnh báo về sự tiếp diễn của phong trào phản kháng, tr. 80–81
	Cụm động từ; shake + cụm danh từ làm tân ngữ
	Làm rung chuyển nền móng của đất nước
	Sự phản kháng sẽ tiếp tục gây chấn động sâu sắc đối với đời sống và trật tự xã hội Mỹ chừng nào người da đen chưa được bảo đảm quyền công dân
	“rung lắc nền móng của đất nước chúng ta”
	Ngôn ngữ: Shake diễn tả sức tác động mạnh, nhưng không đồng nghĩa với phá sập.
Văn học: Foundations vốn là nền móng của một công trình; ở đây nước Mỹ được hình dung như công trình có thể bị “cơn lốc” phản kháng làm rung chuyển.
Giá trị phân tích: Bản dịch SGK giữ khá sát động từ và hình ảnh nền móng.
	51
	justice rolls down like waters / righteousness like a mighty stream – đầu tr. 82
	Hai vế dẫn ngữ có so sánh
	Công lí tuôn xuống như nước; sự công chính chảy mạnh như dòng sông
	Tác giả khẳng định người da đen chưa thể hài lòng cho đến khi công lí và sự công chính hiện diện mạnh mẽ trong đời sống, thay cho tình trạng phân biệt đối xử
	“công lí chưa như mưa giăng khắp nơi và chính nghĩa chưa như dòng sông chảy mạnh”
	Lịch sử – văn hóa: Câu gợi dẫn Sách Amos 5:24 trong Kinh Thánh.
Giá trị phân tích: Waters là nước tuôn chảy, không chỉ riêng “mưa”; SGK chuyển thành “mưa giăng khắp nơi”. Righteousness mang sắc thái sự công chính, lẽ phải về đạo đức; “chính nghĩa” là cách dịch phù hợp mạch đấu tranh nhưng không bao quát hết sắc thái ấy.
	52
	all men are created equal – đoạn khẳng định lí tưởng quốc gia, tr. 82
	Mệnh đề được trích dẫn
	Mọi người được tạo ra bình đẳng
	Dùng nguyên lí lập quốc để yêu cầu thực hiện bình đẳng
	“Con người sinh ra vốn bình đẳng”
	Ngôn ngữ: Men mang nghĩa khái quát “con người”.
Lịch sử – văn hóa: Chú thích SGK xác định nguồn là Tuyên ngôn Độc lập Mỹ.
	53
	My country ’tis of thee – lời ca, tr. 83
	Câu thơ/lời ca
	Hướng lời hát về đất nước
	Lời ca yêu nước được đặt vào viễn cảnh mọi người cùng hưởng tự do
	“Tổ quốc tôi, xin hát về Người”
	Ngôn ngữ: ’Tis = it is; thee là dạng cổ của you ở vị trí tân ngữ.
Lịch sử – văn hóa: Bài ca còn tên America, lời Samuel Francis Smith. (www.loc.gov)
	54
	Free at last! – lời ca kết thúc, tr. 83
	Câu cảm thán tỉnh lược
	Cuối cùng đã được tự do
	Hân hoan sau hành trình chịu đựng và đấu tranh kéo dài
	“Tự do cuối cùng đã đến!”
	Ngôn ngữ: At last gợi điều mong đợi lâu dài nay thành hiện thực.
Văn học: Đây là lời ca, không phải tục ngữ.
	7 TỪ ĐA NGHĨA VÀ KHÓ DỊCH
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	55
	five score years ago – đoạn nhắc Lincoln, tr. 80
	Cụm chỉ thời gian; score: danh từ chỉ đơn vị hai mươi
	Năm lần hai mươi năm trước
	Một trăm năm trước thời điểm diễn thuyết
	“Cách đây một thế kỉ”
	Ngôn ngữ: Score không phải “điểm số”.
Lịch sử – văn hóa: Liên quan nhóm 5.
Giá trị phân tích: Bản dịch đúng lượng thời gian nhưng không thể hiện rõ cách đếm cổ, trang trọng.
	56
	symbolic shadow – cùng đoạn, tr. 80
	Cụm danh từ
	Cái bóng mang tính biểu tượng
	Vừa gợi vị trí bên tượng đài Lincoln, vừa gợi ảnh hưởng của di sản giải phóng
	“bóng tượng của ông”
	Giá trị phân tích: Bản dịch nhấn cái bóng của tượng; symbolic còn mở lớp nghĩa tinh thần và lịch sử.
	57
	crippled – đoạn “One hundred years later”, tr. 80
	Quá khứ phân từ trong cấu trúc bị động
	Bị làm tàn phế, suy yếu nghiêm trọng
	Đời sống không thể phát triển đầy đủ vì phân biệt chủng tộc
	“bị trói trong”
	Ngôn ngữ: Không mô tả khuyết tật thực tế.
Giá trị phân tích: Nguyên tác gợi cơ thể bị tổn thương; bản dịch nối trực tiếp với hình ảnh trói buộc.
	58
	an exile in his own land – cùng đoạn, tr. 80
	Cụm danh từ
	Người lưu đày ngay trên đất mình
	Bị loại trừ, không được thừa nhận đầy đủ trong chính quê hương
	“phải tìm cách tị nạn ngay trên chính quê hương của mình”
	Ngôn ngữ: Exile không đồng nhất với refugee.
Giá trị phân tích: Nguyên tác nhấn nghịch lí tha hương tại quê nhà; bản dịch chuyển sang hành động tìm nơi nương náu.
	59
	dramatize – cuối đoạn nêu thực trạng, tr. 80
	Động từ
	Kịch hóa; làm nổi bật gây ấn tượng
	Khiến tình trạng bất công hiện ra rõ ràng trước công chúng
	“thể hiện bức xúc về”
	Ngôn ngữ: Không phải chuyển thể thành kịch, cũng không nhất thiết là phóng đại.
Giá trị phân tích: Bản dịch thiên về cảm xúc; nguyên tác thiên về làm nổi bật hiện thực.
	60
	the tranquilizing drug of gradualism – đoạn “Now is the time”, tr. 80
	Cụm danh từ; tranquilizing: dạng phân từ bổ nghĩa
	Liều thuốc làm dịu của chủ trương thay đổi từng bước
	Viện cớ thay đổi từ từ có thể ru ngủ, trì hoãn yêu cầu bình đẳng
	“những liều thuốc an thần rằng mọi việc sẽ từ từ thay đổi”
	Giá trị phân tích: Gradualism là chủ trương thay đổi xã hội dần dần; SGK diễn giải thuật ngữ thành mệnh đề.
Nguồn: Oxford. (www.oxfordlearnersdictionaries.com)
	61
	meeting physical force with soul force – đoạn nguyên tắc đấu tranh, tr. 81
	Cụm động từ
	Đáp lại sức mạnh thể chất bằng sức mạnh tinh thần
	Dùng sức mạnh đạo đức và tinh thần đối diện bạo lực
	“với cả sức mạnh vật chất và tâm hồn”
	Ngôn ngữ: Cấu trúc meet X with Y thể hiện quan hệ đối diện – đáp lại, không phải cộng gộp X và Y.
Lịch sử – văn hóa: Soul force cũng rộng hơn nghĩa “tâm hồn”: nó gợi sức mạnh tinh thần và đạo đức trong cuộc đấu tranh bất bạo động.
	62
	militancy – đoạn nói về cộng đồng người da đen, tr. 81
	Danh từ
	Tinh thần đấu tranh mạnh mẽ
	Quyết tâm chủ động đòi quyền bình đẳng
	“tinh thần chiến đấu”
	Văn học: Không tự động hiểu là đấu tranh vũ trang; câu trước vừa bác bỏ việc phong trào biến thành bạo lực.
	63
	turn back – đoạn hành trình đấu tranh, tr. 81
	Cụm động từ dùng nghĩa chuyển
	Quay lại hướng cũ
	Lùi bước hoặc từ bỏ con đường đấu tranh
	“quay lại”
	Văn học: Đặt trong chuỗi bước đi, tiến về phía trước, cụm mang nghĩa chính trị và tinh thần.
	64
	inextricably bound – đoạn quan hệ giữa hai cộng đồng, tr. 81
	Cụm phân từ: trạng từ + quá khứ phân từ
	Gắn chặt không thể tách rời
	Tự do của hai cộng đồng phụ thuộc lẫn nhau
	“liên quan đến”
	Giá trị phân tích: “Liên quan đến” nhẹ hơn nguyên tác: không chỉ có liên hệ mà gắn bó không thể tách rời.
	65
	ghetto – đoạn nơi cư trú, tr. 81–82; tr. 82
	Danh từ
	Khu cư trú tập trung, tách biệt của một cộng đồng
	Khu người da đen bị dồn vào trong điều kiện hạn chế cơ hội
	“biệt khu” / “biệt khu của người da đen”
	Ngôn ngữ: Không hoàn toàn đồng nghĩa slum: slum nhấn điều kiện sống tồi tàn; ghetto nhấn sự tập trung và tách biệt cộng đồng.
Lịch sử – văn hóa: Liên quan nhóm 5.
	66
	self-hood / dignity – đoạn về trẻ em, tr. 81
	Hai danh từ
	Bản sắc, tư cách cá nhân / phẩm giá
	Quyền được là cá nhân có giá trị và được tôn trọng
	“nhân phẩm” / “giá trị của mình”
	Ngôn ngữ: Self-hood nghiêng về bản ngã, tư cách cá nhân; dignity nghiêng về phẩm giá.
Giá trị phân tích: Bản dịch làm hai khái niệm gần nhau hơn. Theo thứ tự câu.
	67
	unearned suffering is redemptive – đoạn động viên người chịu đàn áp, tr. 82
	Mệnh đề; unearned: tính từ dạng phân từ; redemptive: tính từ
	Đau khổ không đáng phải chịu có khả năng cứu chuộc
	Nỗi đau oan uổng có thể mang ý nghĩa chuyển hóa, giải phóng
	“khổ đau sẽ có ngày được đền đáp”
	Ngôn ngữ: Unearned nhấn tính oan uổng; redemptive không chỉ là được bù đắp.
Lịch sử – văn hóa: Sắc thái cứu chuộc có nền tảng tôn giáo.
	68
	the content of their character – ước mơ dành cho các con, tr. 82
	Cụm danh từ
	Những phẩm chất tạo nên nhân cách
	Đánh giá người bằng phẩm chất đạo đức thay vì màu da
	“phẩm cách của chúng”
	Ngôn ngữ: Character không phải nhân vật, chữ cái hay chỉ tính khí; content không nên dịch máy móc thành “nội dung”.
	69
	hew out of the mountain of despair a stone of hope – đoạn nói về niềm tin, tr. 82
	Cụm động từ
	Đẽo, tạc lấy một khối đá từ khối lớn
	Từ hoàn cảnh tưởng như chỉ có tuyệt vọng, con người vẫn có thể chủ động tạo ra hi vọng
	“đập nát núi tuyệt vọng thành từng viên đá hi vọng”
	Giá trị phân tích: Nguyên tác gợi đẽo/tạc lấy một khối; SGK gợi đập vỡ thành nhiều viên. Thể hiện sự khác nhau về động tác và tương quan một–nhiều.
	70
	let freedom ring – điệp ngữ đoạn kết, tr. 83
	Cấu trúc cầu khiến: let + danh từ + động từ
	Hãy để tự do vang lên
	Hình dung tự do như âm thanh lan khắp đất nước
	“Hãy để tự do ngân vang”
	Ngôn ngữ: Ring là động từ chỉ âm thanh vang vọng, không phải “chiếc nhẫn”.
Văn học: Liên quan nhóm 3 và 6.
	71
	spiritual – trong “the old Negro spiritual”, tr. 83
	Danh từ
	Một loại bài ca tôn giáo của người Mỹ gốc Phi
	Truyền thống lời ca được dùng để cất lên khát vọng giải phóng
	“bài ca cũ thiêng liêng của người da đen”
	Ngôn ngữ: Đây là tên loại bài ca, không phải tính từ “thiêng liêng”.
Lịch sử – văn hóa: Có thể chú giải “bài thánh ca truyền thống của người Mỹ gốc Phi”.
Nguồn: Oxford. (www.oxfordlearnersdictionaries.com)
	72
	rightful place – đoạn nguyên tắc đấu tranh, tr. 81
	Cụm danh từ
	Vị trí có quyền được hưởng
	Địa vị bình đẳng, được xã hội công nhận
	“cương vị đúng đắn”
	Ngôn ngữ: Place không phải chỗ đứng vật lí hoặc chức vụ cụ thể. Rightful nhấn quyền chính đáng.
	73
	wrongful deeds – cùng câu, tr. 81
	Cụm danh từ
	Những hành vi sai trái
	Những cách hành động không chính đáng phải tránh
	“hành động sai trái”
	Ngôn ngữ: Wrongful có sắc thái đạo đức hoặc pháp lí.
Văn học: Đặt cạnh rightful tạo đối lập giữa mục tiêu chính đáng và hành động sai trái.
	74
	discipline – đoạn nguyên tắc đấu tranh, tr. 81
	Danh từ
	Kỉ luật; khả năng tự kiểm soát
	Giữ hành động có tổ chức, kiềm chế trước khiêu khích
	“nguyên tắc”
	Giá trị phân tích: “Nguyên tắc” nhấn quy chuẩn; discipline còn nhấn năng lực kiểm soát hành vi để tuân thủ quy chuẩn.
	75
	creative protest – cùng đoạn, tr. 81
	Cụm danh từ
	Sự phản kháng sáng tạo
	Đấu tranh tạo thay đổi, không biến thành bạo lực
	“cuộc phản kháng sáng tạo”
	Văn học: Trong mạch lập luận, creative gợi khả năng tạo chuyển biến tích cực, không chỉ sự mới lạ hình thức.
	76
	high plane of dignity and discipline – đoạn nêu nguyên tắc đấu tranh, tr. 81
	Cụm danh từ
	Một bình diện cao của phẩm giá và tính kỉ luật
	Giữ cuộc đấu tranh ở chuẩn mực đạo đức cao: có phẩm giá, tự chủ và không dùng bạo lực
	“tranh đấu với nguyên tắc và lòng tự trọng cao”
	Văn học: High plane biến chuẩn mực đạo đức trừu tượng thành hình ảnh một “bình diện cao” để cuộc đấu tranh được đặt lên đó.
Giá trị phân tích: Bản dịch SGK truyền đạt yêu cầu về cách đấu tranh nhưng lược đi hình ảnh không gian này; discipline được chuyển thành “nguyên tắc”, dignity thành “lòng tự trọng”.
	77
	degenerate into – câu về phản kháng và bạo lực, tr. 81
	Cụm động từ
	Suy thoái thành trạng thái tồi tệ hơn
	Phong trào đánh mất phẩm chất khi chuyển thành bạo lực
	“nhuốm màu” trong “nhuốm màu bạo lực”
	Giá trị phân tích: Nguyên tác nhấn quá trình suy thoái; SGK dùng hình ảnh bị ảnh hưởng, vấy bẩn.
	78
	devotees of civil rights – đoạn hỏi về sự hài lòng, tr. 81
	Cụm danh từ
	Những người hết lòng với dân quyền
	Người tận tâm, dấn thân theo đuổi quyền bình đẳng
	“những người hoạt động dân quyền”
	Ngôn ngữ: Devotees giàu sắc thái tận hiến hơn “người hoạt động”; không nhất thiết chỉ tín đồ tôn giáo.
	79
	basic mobility – đoạn khu cư trú, tr. 81
	Cụm danh từ
	Khả năng di chuyển cơ bản
	Việc di chuyển, thay đổi chỗ ở bị bó hẹp trong các khu tách biệt
	“tự do di chuyển”
	Ngôn ngữ: Mobility có thể chỉ dịch chuyển xã hội ở ngữ cảnh khác; ở đây trọng tâm là không gian sống. Trong cấu trúc phủ định.
	80
	prodigious hilltops – chuỗi địa danh đoạn kết, tr. 83
	Cụm danh từ
	Những đỉnh đồi lớn lao, gây kinh ngạc
	Cảnh quan New Hampshire được miêu tả với tầm vóc hùng vĩ
	“những đỉnh đồi của Niu Hem-sơ (New Hampshire) uy nghi”
	Ngôn ngữ: Prodigious ở đây nhấn quy mô hoặc mức độ gây ấn tượng, không phải tài năng phi thường.
	81
	hamlet – trong “every village and every hamlet”, tr. 83
	Danh từ
	Xóm, khu dân cư nhỏ
	Tự do phải đến cả những cộng đồng nhỏ bé
	“thôn xóm”
	Ngôn ngữ: Danh từ chung viết thường, không phải tên nhân vật Hamlet.
Văn học: Đặt cạnh village nhấn phạm vi bao quát."""

hamlet_raw = """1 THUẬT NGỮ LÍ LUẬN VĂN HỌC
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	1
	tragedy – thể loại Hamlet
	Danh từ
	bi kịch
	Thể loại xây dựng xung đột nghiêm trọng, đặt nhân vật vào tình thế dẫn tới đau khổ, mất mát, cái chết.
	Không áp dụng
	Văn học: SGK đặt văn bản trong bài Nhân vật và xung đột trong bi kịch.
	2
	tragic hero – thuật ngữ bổ trợ
	Cụm danh từ
	nhân vật trung tâm của bi kịch
	Hăm-lét là nơi tập trung các xung đột của tác phẩm: cá nhân – xã hội và hành động – suy tưởng.
	Không áp dụng
	Văn học: Thuật ngữ bổ trợ, không phải lời thoại.
	3
	character – thuật ngữ bổ trợ
	Danh từ
	nhân vật
	Chủ thể hành động và tư tưởng trong kịch. Hăm-lét được khắc họa chủ yếu qua lời nói và lựa chọn.
	Không áp dụng
	Giá trị phân tích: Liên quan trực tiếp cách phân tích nhân vật kịch.
	4
	conflict – thuật ngữ bổ trợ
	Danh từ
	xung đột
	Mâu thuẫn giữa Hăm-lét và thế giới cung đình, đồng thời là xung đột nội tâm của chàng.
	Không áp dụng
	Văn học: SGK trực tiếp yêu cầu phân tích “xung đột với cả thời đại”.
	5
	internal conflict – thuật ngữ bổ trợ
	Cụm danh từ
	xung đột nội tâm
	Sự giằng co giữa chịu đựng và hành động, sống và chết, quyết tâm và do dự.
	Không áp dụng
	Văn học: Thể hiện rõ nhất trong độc thoại “To be, or not to be”.
	6
	dramatic characterisation – thuật ngữ bổ trợ
	Cụm danh từ
	nghệ thuật khắc họa nhân vật kịch
	Nhân vật được bộc lộ thông qua thoại, độc thoại, đối thoại và hành vi sân khấu.
	Không áp dụng
	Giá trị phân tích: Thuật ngữ bổ trợ cho phân tích Hăm-lét.
	7
	motif – thuật ngữ bổ trợ
	Danh từ
	mô-típ
	Các mô-típ cái chết, giấc ngủ, thế giới bên kia lặp lại và kết nối tư tưởng đoạn trích.
	Không áp dụng
	Ngôn ngữ: Không đồng nhất với “biểu tượng”.
	8
	symbol – thuật ngữ bổ trợ
	Danh từ
	biểu tượng
	Những hình ảnh như giấc ngủ, vùng đất chưa khám phá có ý nghĩa vượt khỏi nghĩa tả thực.
	Không áp dụng
	Giá trị phân tích: Dùng khi phân tích hệ thống hình tượng.
	9
	dramatic irony – thuật ngữ bổ trợ
	Cụm danh từ
	mỉa mai kịch tính
	Khán giả biết Hăm-lét đang bị theo dõi trong khi chàng không hoàn toàn kiểm soát được tình huống.
	Không áp dụng
	Ngôn ngữ: Cần dùng thận trọng, không phải mọi cảnh đều là dramatic irony.
	10
	theme – thuật ngữ bổ trợ
	Danh từ
	chủ đề
	Đoạn trích tập trung vào tồn tại, cái chết, đau khổ, lựa chọn và hành động.
	Không áp dụng
	Ngôn ngữ: Không phải từ trong lời thoại.
	2 THỂ LOẠI VÀ PHƯƠNG THỨC NGHỆ THUẬT
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	11
	soliloquy – đoạn “To be…”
	Danh từ
	độc thoại
	Hăm-lét tự nói với mình, phơi bày trực tiếp diễn biến tư tưởng.
	độc thoại
	Nguồn: RSC xác định đây là soliloquy ở Act 3 Scene 1.
	12
	dialogue – Hăm-lét và Ô-phê-li-a
	Danh từ
	đối thoại
	Lời trao đổi trực tiếp giữa hai nhân vật sau phần độc thoại.
	đối thoại
	Văn học: SGK yêu cầu chú ý sự chuyển đổi từ độc thoại sang đối thoại.
	13
	aside – thuật ngữ bổ trợ
	Danh từ
	lời nói riêng
	Nhân vật nói để khán giả biết, nhưng nhân vật khác trên sân khấu không nghe.
	Không áp dụng
	Văn học: Có trong lời Claudius ở cảnh này.
	14
	blank verse – thuật ngữ bổ trợ
	Cụm danh từ
	thơ không vần
	Shakespeare thường dùng nhịp iambic pentameter không vần trong lời Hăm-lét.
	Không áp dụng
	Giá trị phân tích: Dùng để phân tích hình thức lời kịch nguyên tác.
	15
	prose – thuật ngữ bổ trợ
	Danh từ
	văn xuôi
	Một số đoạn đối thoại trong vở chuyển sang văn xuôi để tạo sắc thái khác với lời thơ.
	Không áp dụng
	Ngôn ngữ: Thuật ngữ thể loại ngôn ngữ kịch.
	16
	metaphor – thuật ngữ bổ trợ
	Danh từ
	ẩn dụ
	Các hình ảnh “slings and arrows”, “sea of troubles”, “sleep” tổ chức tư duy Hăm-lét.
	Không áp dụng
	Văn học: Một trong những thủ pháp nổi bật nhất.
	17
	extended metaphor – thuật ngữ bổ trợ
	Cụm danh từ
	ẩn dụ mở rộng
	Chuỗi chết → ngủ → mơ phát triển liên tục qua nhiều câu.
	Không áp dụng
	Văn học: Không phải một hình ảnh đơn lẻ.
	18
	rhetorical question – thuật ngữ bổ trợ
	Cụm danh từ
	câu hỏi tu từ
	Hăm-lét tự hỏi liên tục nhưng không nhằm nhận câu trả lời từ người khác.
	Không áp dụng
	Văn học: Cấu trúc tranh biện nội tâm.
	19
	antithesis – thuật ngữ bổ trợ
	Danh từ
	phép đối
	“To be / not to be”, “suffer / take arms” tạo các cực lựa chọn.
	Không áp dụng
	Văn học: Rất quan trọng trong cấu trúc độc thoại.
	20
	repetition – thuật ngữ bổ trợ
	Danh từ
	phép lặp
	“To die, to sleep” được lặp lại để vừa khẳng định vừa tự chất vấn.
	Không áp dụng
	Văn học: Làm tăng nhịp suy tưởng.
	21
	parallelism – thuật ngữ bổ trợ
	Danh từ
	cấu trúc song hành
	Các vế cú pháp tương ứng giúp Hăm-lét cân đo hai phương án.
	Không áp dụng
	Văn học: Thể hiện lối lập luận gần với tranh biện.
	22
	imagery – thuật ngữ bổ trợ
	Danh từ
	hệ thống hình ảnh
	Hình ảnh chiến trận, biển, roi vọt, giấc ngủ, hành trình tạo nên thế giới cảm giác của độc thoại.
	Không áp dụng
	Ngôn ngữ: Không nên dịch đơn giản là “hình ảnh”.
	23
	stage direction – thuật ngữ bổ trợ
	Cụm danh từ
	chỉ dẫn sân khấu
	Chỉ dẫn vào, ra, ẩn mình, quan sát giúp xác định tình huống kịch.
	Không áp dụng
	Văn học: Quan trọng với cảnh Claudius và Polonius theo dõi Hăm-lét.
	24
	dramatic speech – thuật ngữ bổ trợ
	Cụm danh từ
	lời thoại kịch
	Lời nói vừa truyền thông tin vừa bộc lộ tính cách và đẩy xung đột.
	Không áp dụng
	Giá trị phân tích: Dùng để phân tích chức năng của lời kịch.
	3 TỪ NGỮ ĐẶC THÙ CỦA THẾ GIỚI NGHỆ THUẬT
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	25
	slings and arrows – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	ná bắn và tên
	Các đòn tấn công liên tiếp của số phận.
	những viên đá, những mũi tên của số mệnh phũ phàng
	Văn học: Hình ảnh chiến trận.
	26
	outrageous fortune – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	số phận dữ dội, tàn nhẫn
	Số phận được nhân hóa như lực lượng gây đau đớn.
	số mệnh phũ phàng
	Ngôn ngữ: Không hiểu fortune là “may mắn”.
	27
	take arms – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm động từ
	cầm vũ khí
	Chủ động chống lại nghịch cảnh.
	cầm vũ khí vùng lên
	Văn học: Đối lập với suffer.
	28
	sea of troubles – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	biển rắc rối
	Khổ đau được hình dung như biển lớn bao vây cá nhân.
	sóng gió của biển khổ
	Văn học: Ẩn dụ không gian.
	29
	heartache – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	đau lòng
	Những đau khổ sâu kín của đời sống tinh thần.
	mọi đau khổ của cõi lòng
	Ngôn ngữ: Không phải đau thể xác.
	30
	natural shocks – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	những cú sốc tự nhiên
	Những tổn thương mà thân phận con người khó tránh khỏi.
	những đau thương mà thể xác phải chịu đựng
	Văn học: Thuộc trường nghĩa khổ đau.
	31
	flesh – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	xác thịt, thân thể
	Con người trong tư cách một sinh vật hữu hạn phải chịu đau đớn.
	thể xác
	Lịch sử – văn hóa: Có sắc thái Kitô giáo và triết lí.
	32
	sleep of death – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	giấc ngủ của cái chết
	Cái chết được hình dung như một trạng thái ngủ.
	giấc ngủ của cái chết
	Văn học: Cầu nối giữa sleep và dream.
	33
	whips and scorns of time – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	roi vọt và khinh miệt của thời gian/thời thế
	Những hành hạ xã hội mà con người phải chịu.
	roi vọt và khinh khi của thời đại
	Ngôn ngữ: time nghiêng về “thời thế”.
	34
	oppressor’s wrong – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	bất công của kẻ áp bức
	Bạo lực từ người nắm quyền đối với kẻ yếu.
	sự áp bức của kẻ bạo ngược
	Văn học: Thành tố xã hội rất rõ.
	35
	proud man’s contumely – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	sự khinh miệt của kẻ kiêu ngạo
	Nỗi nhục do tầng lớp tự cho mình cao hơn gây ra.
	Chưa xác định trích dẫn chính xác
	Ngôn ngữ: contumely là từ cổ.
Giá trị phân tích: Theo bản SGK tương ứng với ý sự khinh miệt của kẻ ngạo mạn
	36
	pangs of despised love – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	nỗi đau của tình yêu bị coi rẻ
	Tình yêu không được đáp lại hoặc bị khinh thường.
	nỗi đau của tình yêu bị khinh rẻ
	Ngôn ngữ: pangs gợi đau nhói.
	37
	law’s delay – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	sự chậm trễ của pháp luật
	Công lí bị trì hoãn.
	sự trì chậm của công lí
	Giá trị phân tích: SGK chuyển trọng tâm từ law sang công lí.
	38
	insolence of office – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	sự xấc xược của chức quyền
	Thái độ hách dịch của người có địa vị.
	sự hỗn xược của cường quyền
	Văn học: Mang sắc thái xã hội – chính trị.
	39
	patient merit – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	người có phẩm chất nhưng biết nhẫn nhịn
	Người xứng đáng mà vẫn phải chịu khinh rẻ.
	Chưa xác định trích dẫn chính xác
	Ngôn ngữ: merit ở đây gần với “người có công, có phẩm chất”.
Giá trị phân tích: Ý tương ứng: người tài đức nhẫn nhục
	40
	unworthy – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ hóa / tính từ
	kẻ không xứng đáng
	Những người kém phẩm chất nhưng lại có quyền khinh rẻ người tốt.
	kẻ bất tài/bất xứng
	Văn học: Nằm trong cặp đối lập merit/unworthy.
	41
	bare bodkin – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	một lưỡi nhọn trần
	Công cụ nhỏ có thể dùng để tự kết liễu.
	một mũi dùi
	Ngôn ngữ: Một trong các từ cổ khó chuyển tương đương.
	42
	fardels – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ số nhiều
	những gánh nặng
	Gánh nặng của đời sống con người.
	gánh nặng
	Ngôn ngữ: Từ cổ, hiện hầu như không dùng.
	43
	weary life – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	cuộc đời mệt mỏi
	Cuộc sống kéo dài trong đau khổ và kiệt quệ.
	cuộc đời mệt mỏi
	Ngôn ngữ: weary nhấn cảm giác bị bào mòn.
	44
	undiscovered country – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm danh từ
	vùng đất chưa khám phá
	Thế giới sau cái chết.
	cả một thế giới huyền bí
	Văn học: Một trong các ẩn dụ quan trọng nhất.
	45
	bourn – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ cổ
	ranh giới, miền biên
	Ranh giới của cõi chết, nơi không ai trở về.
	Chưa xác định trích dẫn chính xác
	Ngôn ngữ: Từ cổ.
Giá trị phân tích: Ý tương ứng: biên giới của thế giới sau cái chết
	46
	traveler – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	người lữ hành
	Người chết được hình dung như kẻ đi sang một thế giới khác.
	du khách/người lữ hành
	Văn học: Nằm trong ẩn dụ hành trình.
	4 CẢM XÚC VÀ TRẠNG THÁI TINH THẦN
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	47
	suffer – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Động từ
	chịu đựng
	Cam chịu những đòn đánh của số phận mà chưa chống lại.
	chịu đựng
	Văn học: Đối lập với “take arms”.
	48
	dread – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	nỗi khiếp sợ
	Nỗi sợ sâu sắc trước điều không biết sau cái chết.
	sợ một cái gì mênh mang sau khi chết
	Ngôn ngữ: Mạnh hơn fear.
	49
	pause – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ / động từ
	dừng lại
	Do dự, đình lại trước khả năng có “giấc mơ” sau cái chết.
	khiến ta phải ngừng lại
	Ngôn ngữ: Không chỉ dừng về thời gian, mà là dừng trong quyết định.
	50
	puzzles the will – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm động từ
	làm ý chí bối rối
	Điều chưa biết sau cái chết khiến ý chí không thể quyết định.
	làm cho tâm trí rối bời
	Ngôn ngữ: will gần “ý chí” hơn “tâm trí”.
	51
	conscience – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	lương tâm; ý thức
	Khả năng tự suy xét khiến con người chùn bước.
	Chưa xác định trích dẫn chính xác
	Ngôn ngữ: Từ đa nghĩa, nhưng ở đây xếp theo trạng thái tinh thần.
Giá trị phân tích: Cách SGK thiên về tâm tư/sự suy xét
	52
	cowards – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	những kẻ hèn nhát
	Sự suy nghĩ quá mức khiến con người mất dũng khí hành động.
	hèn nhát/hèn mạt
	Giá trị phân tích: Cần lưu ý sắc thái bản dịch.
	53
	resolution – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	quyết tâm
	Ý chí hành động mạnh mẽ ban đầu.
	quyết tâm
	Văn học: Đối lập với thought.
	54
	thought – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	suy nghĩ
	Suy xét quá nhiều làm quyết tâm mất sức mạnh.
	ý nghĩ
	Văn học: Trung tâm tâm lí của Hăm-lét.
	55
	calamity – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	tai họa
	Tổng thể đau khổ làm cuộc đời kéo dài trở thành gánh nặng.
	tai họa/khổ đau
	Ngôn ngữ: Không chỉ một biến cố cụ thể.
	56
	despised – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Phân từ/tính từ
	bị khinh rẻ
	Trạng thái tổn thương vì tình yêu không được trân trọng.
	bị khinh rẻ
	Ngôn ngữ: Thuộc cụm “despised love”.
	57
	patient – “patient merit”
	Tính từ
	nhẫn nhịn, chịu đựng
	Nhấn sự cam chịu kéo dài của người xứng đáng.
	nhẫn nhục/nhẫn nại
	Ngôn ngữ: Không phải “bệnh nhân”.
	58
	weary – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Tính từ
	mệt mỏi, kiệt sức
	Trạng thái tinh thần bị cuộc sống bào mòn lâu dài.
	mệt mỏi
	Ngôn ngữ: Sắc thái sâu hơn tired.
	5 VĂN HÓA VÀ LỊCH SỬ
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	59
	fortune – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	vận mệnh
	Quan niệm Phục hưng về đời người chịu tác động của Fortune.
	số mệnh
	Ngôn ngữ: Không phải “tài sản” hay “may mắn”.
	60
	orisons – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ số nhiều, cổ
	những lời cầu nguyện
	Hăm-lét nhờ Ô-phê-li-a nhớ tới tội lỗi của mình trong lời cầu nguyện.
	khi nàng cầu nguyện
	Lịch sử – văn hóa: Từ cổ, gắn với Kitô giáo.
	61
	sins – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ số nhiều
	tội lỗi
	Tội lỗi xét trong quan niệm đạo đức và tôn giáo Kitô giáo.
	những tội lỗi của ta
	Lịch sử – văn hóa: Đi cùng orisons.
	62
	nymph – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ riêng loại hình
	nữ thần tự nhiên
	Cách Hăm-lét gọi Ô-phê-li-a bằng một hình ảnh lí tưởng hóa cổ điển.
	Nữ thần
	Lịch sử – văn hóa: Gốc Hy Lạp – La Mã.
	63
	nunnery – đối thoại Hăm-lét và Ô-phê-li-a, Hồi III, Cảnh 1
	Danh từ
	tu viện nữ
	Vừa có nghĩa trực tiếp là tu viện, vừa có lịch sử tranh luận về sắc thái hàm ý.
	tu viện
	Ngôn ngữ: Không nên mặc định luôn mang nghĩa tục nếu không có căn cứ.
	64
	honesty – lời Hăm-lét với Ô-phê-li-a
	Danh từ
	đức hạnh, sự trong sạch
	Trong ngữ cảnh phụ nữ thời Elizabeth, có thể liên quan phẩm hạnh và trinh tiết.
	đức hạnh
	Ngôn ngữ: Nghĩa lịch sử khác với “honesty = trung thực” hiện nay.
	65
	beauty – đối thoại Hăm-lét và Ô-phê-li-a, Hồi III, Cảnh 1
	Danh từ
	vẻ đẹp
	Nhan sắc được đặt trong quan hệ căng thẳng với đức hạnh.
	nhan sắc
	Văn học: SGK trực tiếp đặt vấn đề mối quan hệ nhan sắc – đức hạnh.
	66
	court – môi trường cung đình
	Danh từ
	triều đình
	Không gian quyền lực, dò xét và thao túng bao quanh Hăm-lét.
	cung đình/triều đình
	Văn học: SGK nhấn mạnh bầu không khí bị theo dõi.
	6 THÀNH NGỮ LỜI DẪN VÀ CỤM CẦN HIỂU TOÀN BỘ
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	67
	to die, to sleep – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm song hành
	chết, ngủ
	Cái chết được hình dung như một giấc ngủ giải thoát con người khỏi đau khổ.
	Chết, là ngủ
	Ngôn ngữ: Không nên tách rời hai động từ.
	68
	to sleep, perchance to dream – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm động từ
	ngủ, có lẽ mơ
	Chính khả năng “mơ” làm ý niệm cái chết trở nên bất định.
	Ngủ, có thể chỉ là mơ
	Văn học: Bước ngoặt của lập luận.
	69
	there’s the rub – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm thành ngữ
	đó là điểm vướng
	Điều cản trở lựa chọn cái chết là sự không biết điều gì xảy ra sau đó.
	Đây mới là điều khó khăn
	Ngôn ngữ: Không dịch từng chữ rub.
	70
	shuffle off this mortal coil – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm thành ngữ/hình ảnh
	thoát khỏi ràng buộc trần thế
	Chết và rời bỏ thân phận hữu hạn của con người.
	thoát khỏi cái thể xác trần tục này
	Ngôn ngữ: coil rất khó dịch trực tiếp.
	71
	no traveler returns – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Mệnh đề
	không người lữ khách nào trở về
	Không người chết nào trở lại để xác nhận thế giới bên kia ra sao.
	không một du khách nào còn quay trở lại
	Văn học: Thuộc ẩn dụ hành trình.
	72
	bear those ills we have – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm động từ
	chịu những đau khổ hiện có
	Con người chấp nhận khổ đau quen thuộc vì sợ điều chưa biết.
	cam chịu những khổ nhục trên cõi thế này
	Văn học: Đặt trong cặp với “fly to others”.
	73
	fly to others that we know not of – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm động từ
	chạy đến những điều khác chưa biết
	Chọn cái chết đồng nghĩa bước vào một loại khổ đau không thể đoán trước.
	bay tới những nỗi khổ nhục khác mà ta chưa hề biết tới
	Ngôn ngữ: Không nên hiểu fly là bay vật lí.
	74
	make cowards of us all – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm động từ
	biến tất cả thành kẻ hèn nhát
	Sự tự ý thức làm con người ngần ngại hành động.
	làm cho chúng ta trở thành hèn nhát
	Ngôn ngữ: Ý nghĩa nằm ở toàn cụm.
	7 TỪ ĐA NGHĨA VÀ KHÓ DỊCH
STT
	Từ/cụm từ – vị trí xuất hiện
	Từ loại
	Nghĩa cơ bản
	Nghĩa trong ngữ cảnh
	Cách dịch trong SGK
	Chú giải và nguồn
	75
	to be, or not to be – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Cụm động từ nguyên mẫu
	tồn tại hay không tồn tại
	Vừa liên quan sống/chết, vừa mở rộng thành câu hỏi nên tiếp tục tồn tại như thế nào.
	Sống, hay không sống
	Ngôn ngữ: Không nên giản lược thành “sống hay chết”.
Nguồn: Folger ghi câu này ở Act 3, Scene 1.
	76
	question – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	câu hỏi
	Nan đề nền tảng mà Hăm-lét phải cân nhắc.
	vấn đề
	Ngôn ngữ: “Vấn đề” tự nhiên hơn “câu hỏi” trong ngữ cảnh triết lí.
	77
	nobler – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Tính từ so sánh
	cao quý hơn
	Hăm-lét hỏi lựa chọn nào xứng đáng hơn về tinh thần và đạo đức.
	cao quý hơn
	Ngôn ngữ: Không phải “tốt hơn” đơn thuần.
	78
	consummation – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ
	sự hoàn tất
	Cái chết như sự kết thúc trọn vẹn mọi đau khổ.
	Chưa xác định trích dẫn chính xác
	Ngôn ngữ: Từ này có sắc thái “hoàn tất”, không chỉ “kết thúc”.
Giá trị phân tích: Ý tương ứng: kết liễu cuộc đời như thế
	79
	quietus – độc thoại Hăm-lét, Hồi III, Cảnh 1
	Danh từ cổ
	sự kết thúc, giải thoát cuối cùng
	Cách nói tránh, chỉ việc tự kết thúc đời mình.
	Chưa xác định trích dẫn chính xác
	Ngôn ngữ: Từ cổ, có nguồn gốc Latin qua tiếng Anh pháp lí/tài chính.
Giá trị phân tích: Ý tương ứng: đưa mình đến chỗ yên nghỉ
	80
	moment – “enterprises of great pitch and moment”
	Danh từ
	tầm quan trọng; cũng có nghĩa khoảnh khắc
	Ở đây là tầm vóc, sức nặng của những dự định lớn.
	Chưa xác định trích dẫn chính xác
	Ngôn ngữ: Điểm dễ dịch sai nhất: moment ≠ khoảnh khắc trong câu này.
Giá trị phân tích: Ý tương ứng: những dự kiến lớn lao, cao quý"""

def parse_table_text(text, work_type):
    # Regex to find group headers like:
    # 1 THUẬT NGỮ LÍ LUẬN VĂN HỌC
    # 2 THỂ LOẠI VÀ PHƯƠNG THỨC NGHỆ THUẬT
    group_splits = re.split(r'(?m)^(\d)\s+([A-ZÀÁẢÃẠÂẤẦẨẪẬĂẮẰẲẴẶÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴĐ\s–—]+)$', text)
    
    # Alternatively parse row by row by STT:
    # A row starts with \t(\d+)\n
    lines = text.split('\n')
    current_group = 1
    items = []
    
    # We can split by lines that match \t<digits> or just <digits>
    # Let's inspect rows by matching STT pattern:
    row_pattern = re.compile(r'(?m)^\s*(\d+)\s*\n\s*(.+?)\s*\n\s*(.+?)\s*\n\s*([\s\S]*?)\s*\n\s*(.+?)\s*\n\s*(.+?)\s*\n\s*([\s\S]*?)(?=^\s*\d+\s*\n|\Z)')
    
    # Let's write a robust line-based parser
    i = 0
    cur_group = 1
    while i < len(lines):
        line = lines[i].strip()
        # Check group header
        g_match = re.match(r'^(\d)\s+([A-ZÀÁÂĂÈÉÊÌÍÒÓÔƠÙÚƯỲĐ\s]+)', line)
        if g_match:
            cur_group = int(g_match.group(1))
            i += 1
            continue
        
        # Check STT
        if re.match(r'^\d+$', line):
            stt = int(line)
            # Next line: term - location
            i += 1
            if i >= len(lines): break
            term_loc = lines[i].strip()
            
            # Next line: wordType
            i += 1
            if i >= len(lines): break
            word_type = lines[i].strip()
            
            # Next line: basicMeaning (can be multi-line in rare cases)
            i += 1
            if i >= len(lines): break
            basic_meaning = lines[i].strip()
            
            # Next line: contextMeaning
            i += 1
            if i >= len(lines): break
            context_meaning = lines[i].strip()
            
            # Next line: sgkTranslation
            i += 1
            if i >= len(lines): break
            sgk_translation = lines[i].strip()
            
            # Following lines until next STT or group header: notesAndSources
            i += 1
            notes_lines = []
            while i < len(lines):
                peek = lines[i].strip()
                if re.match(r'^\d+$', peek) or re.match(r'^\d\s+[A-ZÀÁÂĂÈÉÊÌÍÒÓÔƠÙÚƯỲĐ\s]+', peek) or peek == 'STT':
                    break
                # ignore header row repetitions
                if peek in ['Từ/cụm từ – vị trí xuất hiện', 'Từ loại', 'Nghĩa cơ bản', 'Nghĩa trong ngữ cảnh', 'Cách dịch trong SGK', 'Chú giải và nguồn']:
                    i += 1
                    continue
                notes_lines.append(lines[i].strip('\t\r'))
                i += 1
            
            notes_and_sources = '\n'.join([l for l in notes_lines if l.strip()])
            
            # Split term and location
            # usually "term – location" or "term - location"
            if ' – ' in term_loc:
                term, location = term_loc.split(' – ', 1)
            elif ' — ' in term_loc:
                term, location = term_loc.split(' — ', 1)
            elif ' - ' in term_loc:
                term, location = term_loc.split(' - ', 1)
            else:
                term = term_loc
                location = "Thuật ngữ bổ trợ"
                
            items.append({
                'stt': stt,
                'term': term.strip(),
                'location': location.strip(),
                'wordType': word_type.strip(),
                'basicMeaning': basic_meaning.strip(),
                'contextMeaning': context_meaning.strip(),
                'sgkTranslation': sgk_translation.strip(),
                'notesAndSources': notes_and_sources.strip(),
                'groupId': cur_group
            })
            continue
        i += 1
        
    return items

dream_items = parse_table_text(dream_raw, 'dream')
hamlet_items = parse_table_text(hamlet_raw, 'hamlet')

print(f"Parsed {len(dream_items)} dream items, {len(hamlet_items)} hamlet items.")
with open('/tmp/dream_parsed.json', 'w', encoding='utf-8') as f:
    json.dump(dream_items, f, ensure_ascii=False, indent=2)
with open('/tmp/hamlet_parsed.json', 'w', encoding='utf-8') as f:
    json.dump(hamlet_items, f, ensure_ascii=False, indent=2)
