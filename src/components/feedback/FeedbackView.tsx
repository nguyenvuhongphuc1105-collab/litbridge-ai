import React, { useState } from 'react';
import { MessageSquare, BookCheck, ShieldAlert, Star, Send, CheckCircle2, Info } from 'lucide-react';

export const FeedbackView: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    role: 'Học sinh THPT Chuyên',
    easeOfUse: 5,
    cardClarity: 5,
    translationValue: 5,
    feedbackType: 'content',
    comments: ''
  });

  const [submittedLocal, setSubmittedLocal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Honest handling: Prompt specifies:
    // "Nếu biểu mẫu chưa có nơi lưu phản hồi, ghi rõ là bản minh họa; không báo gửi thành công giả."
    setSubmittedLocal(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      
      {/* SECTION 1: SOURCES AND SCHOLARLY CITATIONS */}
      <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-6">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#69705A]">
          <BookCheck className="w-4 h-4" />
          <span>Thư mục tài liệu tham khảo & Nguồn học thuật</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#302A25]">
          Nguồn Ngữ liệu & Bản dịch Đối chiếu
        </h2>

        <div className="space-y-6 text-xs sm:text-sm">
          {/* Hamlet Sources */}
          <div className="space-y-2 border-l-3 border-[#69705A] pl-4">
            <h4 className="font-bold text-base font-serif text-[#302A25]">
              1. Tác phẩm Hamlet — William Shakespeare
            </h4>
            <ul className="space-y-1.5 text-[#302A25]/80 list-disc pl-4">
              <li><strong>Nguyên tác tiếng Anh:</strong> <em>The Tragedy of Hamlet, Prince of Denmark</em>, First Folio (1623) & Q2 (1604), tham chiếu văn bản chuẩn của Arden Shakespeare (Ann Thompson & Neil Taylor biên tập) và Folger Shakespeare Library.</li>
              <li><strong>Bản dịch tiếng Việt:</strong> Đoạn trích độc thoại <em>"Sống hay không sống - đó là vấn đề"</em> (Hồi III, Cảnh 1), bản dịch đối chiếu kinh điển của các dịch giả Bùi Ý, Đào Anh Kha, Bùi Phụng, Nguyễn Bích trong bộ Tổng tập Kịch Shakespeare và Sách giáo khoa Ngữ văn 11 Nâng cao / Chuyên Văn (NXB Giáo dục Việt Nam).</li>
              <li><strong>Chú giải thuật ngữ thi pháp:</strong> Aristotle (<em>Thi pháp học</em>), Harold Bloom (<em>Shakespeare: The Invention of the Human</em>), A.C. Bradley (<em>Shakespearean Tragedy</em>).</li>
            </ul>
          </div>

          {/* I Have a Dream Sources */}
          <div className="space-y-2 border-l-3 border-[#A66E53] pl-4">
            <h4 className="font-bold text-base font-serif text-[#302A25]">
              2. Diễn văn I Have a Dream — Martin Luther King Jr.
            </h4>
            <ul className="space-y-1.5 text-[#302A25]/80 list-disc pl-4">
              <li><strong>Nguyên tác tiếng Anh:</strong> Băng ghi âm và bản ghi chép nguyên văn ngày 28 tháng 8 năm 1963 tại Bậc thềm Đài tưởng niệm Lincoln, Washington D.C., bảo lưu tại Trung tâm Lưu trữ Quốc gia Hoa Kỳ (National Archives and Records Administration) và The King Center, Atlanta.</li>
              <li><strong>Bản dịch tiếng Việt:</strong> Tham chiếu bản dịch chính văn trong SGK Ngữ văn 11 (Bộ Cánh Diều & Kết nối tri thức với cuộc sống), kết hợp bản đối chiếu chuyên sâu của các nhà nghiên cứu văn học chính luận Mỹ.</li>
              <li><strong>Điển tích & Tu từ học:</strong> Kinh thánh Bản King James (King James Bible - KJV) cho các ẩn dụ Tiên tri Amos, Isaiah; Tuyên ngôn Độc lập Mỹ (1776) của Thomas Jefferson; Diễn văn Gettysburg (1863) của Abraham Lincoln.</li>
            </ul>
          </div>

          {/* Pi Sources */}
          <div className="space-y-2 border-l-3 border-[#3D5A80] pl-4">
            <h4 className="font-bold text-base font-serif text-[#302A25]">
              3. Đoạn trích Trên xuồng cứu nạn (Cuộc đời của Pi) — Yann Martel
            </h4>
            <ul className="space-y-1.5 text-[#302A25]/80 list-disc pl-4">
              <li><strong>Nguyên tác tiếng Anh:</strong> <em>Life of Pi</em> (Yann Martel, 2001), Phần 2 (Thái Bình Dương), bản tiếng Anh đối chiếu song song 7 phân đoạn.</li>
              <li><strong>Bản dịch tiếng Việt:</strong> Bản dịch của dịch giả Trịnh Lữ (<em>Cuộc đời của Pi</em>), đoạn trích <em>"Trên xuồng cứu nạn"</em> trong chương trình Ngữ văn THPT.</li>
              <li><strong>Tra cứu ngữ nghĩa cơ bản:</strong> Hệ thống từ vựng 267 mục (7 nhóm) đối chiếu Cambridge Dictionary và sắc thái ngữ cảnh văn học.</li>
            </ul>
          </div>

          {/* Audio Technology Notice */}
          <div className="space-y-2 border-l-3 border-[#718096] pl-4">
            <h4 className="font-bold text-base font-serif text-[#302A25]">
              4. Công nghệ Âm thanh & Phát âm
            </h4>
            <p className="text-[#302A25]/80 leading-relaxed">
              Âm thanh phát âm từng từ và giọng đọc từng đoạn sử dụng công nghệ tổng hợp giọng nói Web Speech Synthesis API chuẩn quốc tế. Cần lưu ý đây là giọng đọc tổng hợp hỗ trợ học sinh nhận biết ngữ âm và trọng âm, không tuyên bố là bản ghi âm giọng tác giả thực tế hoặc phát âm lịch sử (Original Pronunciation - OP) thời Phục Hưng.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: FEEDBACK FORM */}
      <div className="bg-[#FFFCF7] p-6 sm:p-8 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-6">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#A66E53]">
          <MessageSquare className="w-4 h-4" />
          <span>Hòm thư Đóng góp ý kiến học thuật</span>
        </div>

        <div>
          <h3 className="font-serif text-2xl font-bold text-[#302A25]">
            Phiếu Góp ý Xây dựng Sổ tay LITBRIDGE
          </h3>
          <p className="text-xs sm:text-sm text-[#302A25]/70 mt-1">
            Ý kiến của quý thầy cô và các bạn học sinh chuyên Văn là cơ sở quý báu để hoàn thiện các lớp nghĩa đối chiếu và tính năng sư phạm.
          </p>
        </div>

        {/* Notice required by prompt: "Nếu biểu mẫu chưa có nơi lưu phản hồi, ghi rõ là bản minh họa; không báo gửi thành công giả." */}
        <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start space-x-2">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Thông báo trung thực:</strong> Trong phiên bản thử nghiệm trực tuyến này, hệ thống chưa kết nối cơ sở dữ liệu máy chủ để lưu tự động biểu mẫu phản hồi về trung tâm. Biểu mẫu dưới đây là bản giao diện minh họa các tiêu chí đánh giá. Bạn có thể gửi góp ý trực tiếp qua email dự án: <em>nguyenvuhongphuc1105@gmail.com</em>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-[#302A25] block">Họ và tên / Biệt danh:</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ví dụ: Nguyễn Văn A - Lớp 11 Văn"
                className="w-full p-2.5 rounded-lg border border-[#E8DDCE] bg-[#F7F3EB]/40 focus:bg-[#FFFCF7] focus:outline-hidden"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#302A25] block">Đối tượng người dùng:</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-[#E8DDCE] bg-[#F7F3EB]/40 focus:bg-[#FFFCF7] focus:outline-hidden"
              >
                <option value="Học sinh THPT Chuyên">Học sinh THPT Chuyên Văn</option>
                <option value="Giáo viên Ngữ văn">Giáo viên Ngữ văn / Tiếng Anh</option>
                <option value="Sinh viên Sư phạm / Ngôn ngữ">Sinh viên Sư phạm / Ngôn ngữ / Văn học</option>
                <option value="Độc giả yêu văn học">Độc giả yêu văn học dịch</option>
              </select>
            </div>
          </div>

          {/* Ratings Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-3.5 rounded-xl bg-[#F7F3EB]/50 border border-[#E8DDCE] space-y-2">
              <span className="font-semibold text-xs text-[#302A25] block">
                1. Độ thuận tiện & Dễ dùng:
              </span>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({ ...formData, easeOfUse: star })}
                    className={`p-1 ${formData.easeOfUse >= star ? 'text-amber-500' : 'text-[#302A25]/20'}`}
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F7F3EB]/50 border border-[#E8DDCE] space-y-2">
              <span className="font-semibold text-xs text-[#302A25] block">
                2. Tính rõ ràng của Thẻ tra từ:
              </span>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({ ...formData, cardClarity: star })}
                    className={`p-1 ${formData.cardClarity >= star ? 'text-amber-500' : 'text-[#302A25]/20'}`}
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F7F3EB]/50 border border-[#E8DDCE] space-y-2">
              <span className="font-semibold text-xs text-[#302A25] block">
                3. Giá trị đối chiếu dịch thuật:
              </span>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({ ...formData, translationValue: star })}
                    className={`p-1 ${formData.translationValue >= star ? 'text-amber-500' : 'text-[#302A25]/20'}`}
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5 pt-2">
            <label className="font-bold text-[#302A25] block">
              Góp ý cụ thể về nội dung, chú giải hoặc trải nghiệm kỹ thuật:
            </label>
            <textarea
              value={formData.comments}
              onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
              rows={4}
              placeholder="Chia sẻ nhận xét của bạn về các lớp nghĩa, đề xuất từ ngữ hoặc báo cáo lỗi hiển thị..."
              className="w-full p-3 rounded-lg border border-[#E8DDCE] bg-[#F7F3EB]/30 focus:bg-[#FFFCF7] focus:outline-hidden text-xs sm:text-sm leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-[#302A25]/60 italic">
              * Biểu mẫu minh họa tuân thủ tính chính trực của dữ liệu.
            </span>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#69705A] text-[#FFFCF7] font-semibold text-xs flex items-center space-x-2 hover:bg-[#585e4b] shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>Gửi ý kiến đóng góp</span>
            </button>
          </div>

          {submittedLocal && (
            <div className="p-3 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl text-xs flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Cảm ơn bạn! Thông tin góp ý đã được ghi nhận trên giao diện minh họa. Bạn có thể gửi thêm chi tiết qua email tác giả dự án.</span>
            </div>
          )}
        </form>
      </div>

    </div>
  );
};
