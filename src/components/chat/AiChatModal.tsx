import React, { useRef, useEffect, useState } from 'react';
import { Sparkles, X, Send, RotateCcw, AlertCircle, BookOpen, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useAiChat } from '../../context/AiChatContext';
import { getWorkTitle } from '../../data';

export const AiChatModal: React.FC = () => {
  const {
    isOpen,
    messages,
    currentContext,
    isLoading,
    lastFailedQuestion,
    inputDraft,
    setInputDraft,
    openChat,
    closeChat,
    clearChat,
    removeContext,
    sendMessage,
    retryLastQuestion
  } = useAiChat();

  const [showPassageDetails, setShowPassageDetails] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen]);

  const handleSend = () => {
    if (!inputDraft.trim() || isLoading) return;
    const text = inputDraft;
    sendMessage(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputDraft(suggestion);
    inputRef.current?.focus();
  };

  // Determine suggestions based on context
  const getSuggestions = () => {
    if (currentContext?.paragraphText) {
      return [
        'Vì sao tác giả dùng cách diễn đạt này trong nguyên tác?',
        'Phân tích hình ảnh, biểu tượng và nghệ thuật trong đoạn này',
        'So sánh nguyên tác tiếng Anh với bản dịch tiếng Việt của đoạn này'
      ];
    }
    if (currentContext?.term) {
      return [
        'Giải thích từ này dễ hiểu hơn',
        'Vì sao bản dịch dùng cách diễn đạt này?',
        'Chi tiết này có ý nghĩa gì?'
      ];
    }
    return [
      'Giải thích từ này dễ hiểu hơn',
      'Vì sao bản dịch dùng cách diễn đạt này?',
      'Chi tiết này có ý nghĩa gì?'
    ];
  };

  const suggestions = getSuggestions();

  return (
    <>
      {/* Floating Action Button "✨ Hỏi AI" */}
      {!isOpen && (
        <button
          onClick={() => openChat()}
          className="fixed bottom-6 right-6 z-40 flex items-center space-x-2 px-4 py-3 rounded-full bg-[#69705A] text-[#FFFCF7] font-semibold text-sm shadow-lg hover:bg-[#585e4b] hover:shadow-xl transition-all duration-200 group border border-[#E8DDCE]/50 cursor-pointer"
          title="Mở trợ lý Hỏi AI LITBRIDGE"
          aria-label="Hỏi AI"
        >
          <Sparkles className="w-4 h-4 text-[#E8DDCE] animate-pulse" />
          <span>Hỏi AI</span>
          {(currentContext?.term || currentContext?.paragraphText) && (
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
          )}
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div 
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-[460px] h-[600px] max-h-[85vh] bg-[#FFFCF7] text-[#302A25] rounded-2xl border border-[#E8DDCE] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          role="dialog"
          aria-label="Khung trò chuyện Hỏi AI"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#F7F3EB] border-b border-[#E8DDCE] flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-[#69705A] text-[#FFFCF7] flex items-center justify-center shadow-xs">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-[#302A25] flex items-center gap-1.5">
                  <span>Hỏi AI LITBRIDGE</span>
                </h3>
                <p className="text-[11px] text-[#302A25]/70">
                  Trợ lý đối chiếu song ngữ & phân tích văn học
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={clearChat}
                className="p-1.5 rounded-lg text-[#302A25]/60 hover:text-[#302A25] hover:bg-[#E8DDCE]/50 transition-colors"
                title="Làm mới hội thoại"
                aria-label="Làm mới cuộc trò chuyện"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={closeChat}
                className="p-1.5 rounded-lg text-[#302A25]/60 hover:text-[#302A25] hover:bg-[#E8DDCE]/50 transition-colors cursor-pointer"
                title="Đóng khung chat"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Context Info Bar (if context attached) */}
          {currentContext && (
            <div className="bg-[#E8DDCE]/30 border-b border-[#E8DDCE] text-xs shrink-0 transition-all">
              <div className="px-4 py-2 flex items-center justify-between">
                <div className="flex items-center space-x-1.5 overflow-hidden pr-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#69705A] shrink-0" />
                  <span className="text-[#302A25]/70 shrink-0 font-medium">Ngữ cảnh:</span>
                  
                  {currentContext.paragraphText ? (
                    <span className="font-semibold text-[#302A25] truncate">
                      Đoạn {currentContext.paragraphText.paragraphId ? `[${currentContext.paragraphText.paragraphId}]` : ''}{' '}
                      {currentContext.workId ? getWorkTitle(currentContext.workId) : ''}
                      {currentContext.paragraphText.speaker ? ` • ${currentContext.paragraphText.speaker}` : ''}
                    </span>
                  ) : currentContext.term ? (
                    <span className="font-medium text-[#302A25] truncate">
                      "{currentContext.term}"
                    </span>
                  ) : (
                    <span className="font-medium text-[#302A25] truncate">
                      {currentContext.workId ? getWorkTitle(currentContext.workId) : ''}
                    </span>
                  )}

                  {currentContext.workId && !currentContext.paragraphText && (
                    <span className="text-[10px] uppercase font-bold px-1.5 py-0.2 rounded bg-[#69705A]/10 text-[#69705A] shrink-0">
                      {currentContext.workId === 'hamlet' ? 'Hamlet' : currentContext.workId === 'pi' ? 'Life of Pi' : 'Dream'}
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {currentContext.paragraphText && (
                    <button
                      onClick={() => setShowPassageDetails(!showPassageDetails)}
                      className="text-[11px] text-[#69705A] hover:underline font-medium flex items-center space-x-0.5 cursor-pointer"
                      title={showPassageDetails ? 'Thu gọn trích đoạn' : 'Xem trích đoạn'}
                    >
                      <span>{showPassageDetails ? 'Thu gọn' : 'Xem đoạn'}</span>
                      {showPassageDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>
                  )}
                  <button
                    onClick={() => {
                      removeContext();
                      setShowPassageDetails(false);
                    }}
                    className="text-[11px] text-[#A66E53] hover:underline font-medium cursor-pointer"
                    title="Xóa ngữ cảnh để hỏi câu hỏi chung"
                  >
                    ✕ Bỏ ngữ cảnh
                  </button>
                </div>
              </div>

              {/* Expandable Passage Excerpt Drawer */}
              {showPassageDetails && currentContext.paragraphText && (
                <div className="px-4 py-2.5 bg-[#FFFCF7] border-t border-[#E8DDCE] space-y-2 max-h-40 overflow-y-auto text-[11px] leading-relaxed animate-in fade-in duration-150">
                  {currentContext.paragraphText.enText && (
                    <div>
                      <span className="font-bold text-[#69705A] uppercase tracking-wider block text-[10px]">
                        Nguyên tác tiếng Anh:
                      </span>
                      <p className="font-serif italic text-[#302A25] bg-[#F7F3EB]/60 p-2 rounded border border-[#E8DDCE]/60">
                        {currentContext.paragraphText.enText}
                      </p>
                    </div>
                  )}
                  {currentContext.paragraphText.viText && (
                    <div>
                      <span className="font-bold text-[#A66E53] uppercase tracking-wider block text-[10px]">
                        Bản dịch tiếng Việt đối chiếu:
                      </span>
                      <p className="font-serif text-[#302A25] bg-[#F7F3EB]/60 p-2 rounded border border-[#E8DDCE]/60">
                        {currentContext.paragraphText.viText}
                      </p>
                    </div>
                  )}
                  {currentContext.paragraphText.hasTranslation === false && (
                    <p className="text-[10px] text-amber-700 italic">
                      * Đoạn này thuộc phần nguyên tác mở rộng, chưa có bản dịch trong SGK.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Message Thread */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id || index}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  {isUser ? (
                    <div className="bg-[#69705A] text-[#FFFCF7] text-sm rounded-2xl rounded-tr-xs px-3.5 py-2.5 max-w-[85%] shadow-xs leading-relaxed">
                      {msg.text}
                    </div>
                  ) : msg.isError ? (
                    <div className="bg-red-50 border border-red-200 text-red-800 text-sm rounded-2xl rounded-tl-xs p-3.5 max-w-[90%] space-y-2">
                      <div className="flex items-start space-x-2">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm">{msg.text}</span>
                      </div>
                      {lastFailedQuestion && (
                        <button
                          onClick={retryLastQuestion}
                          disabled={isLoading}
                          className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-red-100 hover:bg-red-200 text-red-800 text-xs font-medium transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Thử lại</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2 max-w-[90%]">
                      <div className="bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25] text-sm rounded-2xl rounded-tl-xs px-3.5 py-3 shadow-xs leading-relaxed whitespace-pre-wrap">
                        {msg.text}
                      </div>

                      {/* Display suggestion pills directly under first greeting */}
                      {index === 0 && messages.length === 1 && (
                        <div className="space-y-1.5 pt-1 pl-1">
                          <p className="text-[11px] text-[#302A25]/60 font-medium">Gợi ý câu hỏi:</p>
                          <div className="flex flex-col gap-1.5">
                            {suggestions.map((sug, i) => (
                              <button
                                key={i}
                                onClick={() => handleSuggestionClick(sug)}
                                className="text-left text-xs bg-[#FFFCF7] hover:bg-[#E8DDCE]/40 border border-[#E8DDCE] rounded-xl px-3 py-1.5 text-[#302A25]/85 transition-colors cursor-pointer"
                              >
                                💡 {sug}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Loading state indicator */}
            {isLoading && (
              <div className="flex items-center space-x-2 bg-[#F7F3EB] border border-[#E8DDCE] text-[#302A25]/80 text-xs sm:text-sm rounded-2xl rounded-tl-xs px-3.5 py-2.5 w-fit">
                <Sparkles className="w-3.5 h-3.5 text-[#69705A] animate-spin" />
                <span>Đang trả lời…</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-[#F7F3EB]/80 border-t border-[#E8DDCE] shrink-0 space-y-2">
            <div className="relative flex items-end gap-2 bg-[#FFFCF7] rounded-xl border border-[#E8DDCE] p-1.5 focus-within:ring-2 focus-within:ring-[#69705A]/30">
              <textarea
                ref={inputRef}
                value={inputDraft}
                onChange={(e) => setInputDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={currentContext?.paragraphText 
                  ? "Đặt câu hỏi về đoạn văn bản đang đọc..." 
                  : "Đặt câu hỏi về từ ngữ, bản dịch hoặc tác phẩm..."}
                rows={2}
                disabled={isLoading}
                className="flex-1 bg-transparent border-0 resize-none text-xs sm:text-sm p-1.5 text-[#302A25] placeholder:text-[#302A25]/40 focus:outline-hidden leading-relaxed"
              />
              <button
                onClick={handleSend}
                disabled={!inputDraft.trim() || isLoading}
                className={`p-2 rounded-lg font-medium text-xs flex items-center justify-center transition-all ${
                  inputDraft.trim() && !isLoading
                    ? 'bg-[#69705A] text-[#FFFCF7] hover:bg-[#585e4b] cursor-pointer shadow-xs'
                    : 'bg-[#E8DDCE]/60 text-[#302A25]/30 cursor-not-allowed'
                }`}
                title="Gửi câu hỏi (Enter)"
                aria-label="Gửi"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[10px] text-[#302A25]/50 px-1">
              <span>Nhấn Enter để gửi • Shift+Enter xuống dòng</span>
              <span>Trợ lý học thuật THPT Chuyên Văn</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
