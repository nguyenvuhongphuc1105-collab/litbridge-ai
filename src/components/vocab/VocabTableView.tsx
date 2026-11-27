import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, Volume2, VolumeX, Bookmark, BookmarkCheck, 
  ExternalLink, ChevronDown, ChevronUp, BookOpen, Sparkles, 
  Layers, Table, List, Info, Check, HelpCircle
} from 'lucide-react';
import { WordItem, WordGroup, WorkId } from '../../types';
import { useAudio } from '../../context/AudioContext';
import { useNotebook } from '../../context/NotebookContext';
import { parseAnnotationLayers } from '../../utils/annotationParser';
import { useAiChat } from '../../context/AiChatContext';
import { findParagraphById, getWorkTitle } from '../../data';

interface VocabTableViewProps {
  workId: WorkId;
  words: WordItem[];
  groups: WordGroup[];
  onJumpToParagraph: (paragraphId: string) => void;
}

export const VocabTableView: React.FC<VocabTableViewProps> = ({
  workId,
  words,
  groups,
  onJumpToParagraph
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState<number | 'all'>('all');
  const [termTypeFilter, setTermTypeFilter] = useState<'all' | 'text_words' | 'supplementary'>('all');
  const [viewMode, setViewMode] = useState<'grouped' | 'list' | 'table'>('grouped');
  const [expandedWordIds, setExpandedWordIds] = useState<Record<string, boolean>>({});
  const [showIpaGuide, setShowIpaGuide] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<number, boolean>>({});

  const { speakText, isPlaying, activeId, stopAudio } = useAudio();
  const { toggleSaveWord, isWordSaved } = useNotebook();
  const { openChat } = useAiChat();

  const toggleExpand = (id: string) => {
    setExpandedWordIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleGroupCollapse = (groupId: number) => {
    setCollapsedGroups(prev => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const handleAudio = (word: WordItem, rate: number = 1.0, type: 'std' | 'ipa' = 'std') => {
    const playId = `vocab-table-${word.id}-${type}`;
    if (isPlaying && activeId === playId) {
      stopAudio();
    } else {
      speakText(playId, word.term, 'en-US', rate);
    }
  };

  const handleAskAi = (word: WordItem) => {
    const para = word.paragraphId ? findParagraphById(word.paragraphId)?.paragraph : undefined;
    openChat({
      workId,
      term: word.term,
      location: word.location,
      basicMeaning: word.basicMeaning,
      contextMeaning: word.contextMeaning,
      sgkTranslation: word.sgkTranslation,
      notesAndSources: word.notesAndSources,
      paragraphText: para ? {
        speaker: para.speaker,
        enText: para.enText,
        viText: para.viText,
        hasTranslation: para.hasTranslation
      } : undefined
    }, `Giải thích từ "${word.term}" trong ngữ cảnh tác phẩm ${getWorkTitle(workId)}`);
  };

  // Filter words
  const filteredWords = useMemo(() => {
    return words.filter(word => {
      // Group filter
      if (selectedGroupId !== 'all' && word.groupId !== selectedGroupId) {
        return false;
      }

      // Term type filter
      if (termTypeFilter === 'text_words' && word.isSupplementaryTerm) {
        return false;
      }
      if (termTypeFilter === 'supplementary' && !word.isSupplementaryTerm) {
        return false;
      }

      // Search term filter (English, IPA or Vietnamese)
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesTerm = word.term.toLowerCase().includes(query);
        const matchesIpa = word.ipa ? word.ipa.toLowerCase().includes(query) : false;
        const matchesContext = word.contextMeaning.toLowerCase().includes(query);
        const matchesSgk = word.sgkTranslation.toLowerCase().includes(query);
        const matchesBasic = word.basicMeaning.toLowerCase().includes(query);
        const matchesAnalysis = word.literaryAnalysis.toLowerCase().includes(query);
        return matchesTerm || matchesIpa || matchesContext || matchesSgk || matchesBasic || matchesAnalysis;
      }

      return true;
    });
  }, [words, selectedGroupId, termTypeFilter, searchTerm]);

  // Group filtered words by groupId
  const wordsByGroup = useMemo(() => {
    const map = new Map<number, WordItem[]>();
    groups.forEach(g => map.set(g.id, []));
    filteredWords.forEach(w => {
      const list = map.get(w.groupId) || [];
      list.push(w);
      map.set(w.groupId, list);
    });
    return map;
  }, [filteredWords, groups]);

  const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

  return (
    <div className="space-y-6">
      
      {/* Search & Top Navigation Header */}
      <div className="bg-[#FFFCF7] p-4 sm:p-6 rounded-2xl border border-[#E8DDCE] shadow-xs space-y-4">
        
        {/* Search Bar & IPA Guide Toggle */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 transform -translate-y-1/2 text-[#69705A]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm theo từ, phiên âm IPA, nghĩa trong ngữ cảnh, bản dịch SGK..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E8DDCE] bg-[#F7F3EB]/60 focus:bg-[#FFFCF7] focus:outline-hidden focus:ring-2 focus:ring-[#69705A]/30 text-sm"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-xs text-[#302A25]/50 hover:text-[#302A25]"
              >
                Xóa
              </button>
            )}
          </div>

          <button
            onClick={() => setShowIpaGuide(!showIpaGuide)}
            className={`px-3 py-2.5 rounded-xl border text-xs font-medium flex items-center justify-center space-x-1.5 transition-colors shrink-0 ${
              showIpaGuide
                ? 'bg-[#69705A] text-[#FFFCF7] border-[#69705A]'
                : 'bg-[#F7F3EB] text-[#69705A] border-[#E8DDCE] hover:bg-[#E8DDCE]/50'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Ký hiệu đọc theo IPA</span>
          </button>
        </div>

        {/* Expandable IPA Guide Notice */}
        {showIpaGuide && (
          <div className="p-4 rounded-xl bg-[#F7F3EB] border border-[#E8DDCE] text-xs space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center space-x-2 font-bold text-[#69705A]">
              <Info className="w-4 h-4" />
              <span>Quy tắc đọc phiên âm quốc tế IPA (International Phonetic Alphabet)</span>
            </div>
            <p className="text-[#302A25]/90 leading-relaxed">
              Mỗi từ trong bảng ngữ liệu đều được bổ sung phiên âm IPA chuẩn xác cùng chức năng <strong>đọc chậm theo IPA (0.7x)</strong> giúp học sinh chuyên Văn rèn luyện ngữ âm và cảm thụ nhịp điệu văn học nguyên tác:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[11px]">
              <div className="bg-[#FFFCF7] p-2.5 rounded-lg border border-[#E8DDCE]">
                <span className="font-mono font-bold text-[#A66E53] text-sm">/ ˈ /</span>
                <p className="font-semibold text-[#302A25] mt-0.5">Trọng âm chính</p>
                <p className="text-[#302A25]/70">Đặt trước âm tiết cần nhấn mạnh cao độ và trường độ nhất trong từ.</p>
              </div>
              <div className="bg-[#FFFCF7] p-2.5 rounded-lg border border-[#E8DDCE]">
                <span className="font-mono font-bold text-[#69705A] text-sm">/ . /</span>
                <p className="font-semibold text-[#302A25] mt-0.5">Ranh giới âm tiết</p>
                <p className="text-[#302A25]/70">Dấu chấm tách bạch từng âm tiết để phát âm liền mạch không nuốt âm.</p>
              </div>
              <div className="bg-[#FFFCF7] p-2.5 rounded-lg border border-[#E8DDCE]">
                <span className="font-mono font-bold text-purple-700 text-sm">/ ˌ /</span>
                <p className="font-semibold text-[#302A25] mt-0.5">Trọng âm phụ</p>
                <p className="text-[#302A25]/70">Đặt trước âm tiết phụ có nhấn nhẹ hơn trọng âm chính (thường ở từ ghép hoặc từ dài).</p>
              </div>
            </div>
          </div>
        )}

        {/* 7 Group Quick Tabs / Filter Pills */}
        <div className="space-y-2 pt-1 border-t border-[#E8DDCE]/70">
          <div className="flex items-center justify-between text-xs font-semibold text-[#302A25]">
            <span className="flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-[#69705A]" />
              <span>Sắp xếp theo 7 Nhóm Ngữ liệu:</span>
            </span>
            <span className="text-[#302A25]/60 text-[11px]">
              {selectedGroupId === 'all' ? 'Đang xem toàn bộ 7 nhóm' : `Đang lọc Nhóm ${selectedGroupId}`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSelectedGroupId('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedGroupId === 'all'
                  ? 'bg-[#69705A] text-[#FFFCF7] shadow-xs font-semibold'
                  : 'bg-[#F7F3EB] text-[#302A25] hover:bg-[#E8DDCE]/60 border border-[#E8DDCE]'
              }`}
            >
              Tất cả 7 nhóm ({words.length} mục)
            </button>

            {groups.map((group, idx) => {
              const count = words.filter(w => w.groupId === group.id).length;
              const isSelected = selectedGroupId === group.id;
              const roman = romanNumerals[idx] || `${group.id}`;
              // Short title for tab
              const shortName = group.name.replace(/^(NHÓM|Nhóm)\s*[0-9IVXLCDM]+\.?\s*:?\s*/i, '').split('(')[0].trim();

              return (
                <button
                  key={group.id}
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center space-x-1 ${
                    isSelected
                      ? 'bg-[#A66E53] text-[#FFFCF7] shadow-xs font-semibold ring-2 ring-[#A66E53]/30'
                      : 'bg-[#F7F3EB] text-[#302A25]/90 hover:bg-[#E8DDCE]/60 border border-[#E8DDCE]'
                  }`}
                  title={group.name}
                >
                  <span className="font-bold">Nhóm {roman}:</span>
                  <span className="truncate max-w-[140px] sm:max-w-none">{shortName}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-[#E8DDCE] text-[#302A25]'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* View Mode & Type Filter Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs pt-2 border-t border-[#E8DDCE]/70">
          
          {/* Term Type Toggle */}
          <div className="flex items-center space-x-1 bg-[#F7F3EB] p-1 rounded-lg border border-[#E8DDCE] shrink-0 self-start sm:self-auto">
            <button
              onClick={() => setTermTypeFilter('all')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                termTypeFilter === 'all' ? 'bg-[#FFFCF7] text-[#302A25] shadow-xs font-semibold' : 'text-[#302A25]/70'
              }`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setTermTypeFilter('text_words')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                termTypeFilter === 'text_words' ? 'bg-[#FFFCF7] text-[#302A25] shadow-xs font-semibold' : 'text-[#302A25]/70'
              }`}
            >
              Mục từ nguyên tác
            </button>
            <button
              onClick={() => setTermTypeFilter('supplementary')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                termTypeFilter === 'supplementary' ? 'bg-[#FFFCF7] text-[#302A25] shadow-xs font-semibold' : 'text-[#302A25]/70'
              }`}
            >
              Thuật ngữ phân tích
            </button>
          </div>

          {/* View Mode Switcher: Grouped Sections / List / Table */}
          <div className="flex items-center space-x-1.5">
            <span className="text-[#302A25]/70 text-[11px] font-medium hidden sm:inline">Chế độ hiển thị:</span>
            <div className="flex items-center space-x-1 bg-[#F7F3EB] p-1 rounded-lg border border-[#E8DDCE]">
              <button
                onClick={() => setViewMode('grouped')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center space-x-1 transition-colors ${
                  viewMode === 'grouped' ? 'bg-[#FFFCF7] text-[#302A25] shadow-xs font-semibold' : 'text-[#302A25]/70'
                }`}
                title="Phân nhóm trực quan theo 7 Nhóm của tài liệu"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Theo từng nhóm</span>
              </button>

              <button
                onClick={() => setViewMode('list')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center space-x-1 transition-colors ${
                  viewMode === 'list' ? 'bg-[#FFFCF7] text-[#302A25] shadow-xs font-semibold' : 'text-[#302A25]/70'
                }`}
                title="Dạng danh sách thẻ liên tục"
              >
                <List className="w-3.5 h-3.5" />
                <span>Danh sách thẻ</span>
              </button>

              <button
                onClick={() => setViewMode('table')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center space-x-1 transition-colors ${
                  viewMode === 'table' ? 'bg-[#FFFCF7] text-[#302A25] shadow-xs font-semibold' : 'text-[#302A25]/70'
                }`}
                title="Bảng đối chiếu tổng hợp rút gọn"
              >
                <Table className="w-3.5 h-3.5" />
                <span>Bảng đối chiếu</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Results Count Banner */}
      <div className="flex items-center justify-between text-xs text-[#302A25]/70 px-1">
        <span>
          Đang hiển thị <strong>{filteredWords.length}</strong> / {words.length} mục từ
          {selectedGroupId !== 'all' && (
            <span className="ml-1 text-[#69705A] font-medium">
              (Nhóm {selectedGroupId}: {groups.find(g => g.id === selectedGroupId)?.name})
            </span>
          )}
        </span>
        {searchTerm && <span>Kết quả tìm kiếm cho: "{searchTerm}"</span>}
      </div>

      {/* Main Content Rendering Based on View Mode */}
      {filteredWords.length === 0 ? (
        <div className="p-12 text-center bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] text-[#302A25]/70 text-sm">
          Không tìm thấy mục từ nào khớp với bộ lọc hoặc từ khóa tìm kiếm.
        </div>
      ) : viewMode === 'table' ? (
        
        /* 1. COMPACT TABLE VIEW */
        <div className="bg-[#FFFCF7] rounded-2xl border border-[#E8DDCE] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F3EB] border-b border-[#E8DDCE] text-[#302A25] uppercase tracking-wider font-semibold">
                <tr>
                  <th className="py-3 px-3 w-16 text-center">STT / Mã</th>
                  <th className="py-3 px-4 min-w-[200px]">Từ/cụm từ – Vị trí xuất hiện</th>
                  <th className="py-3 px-3 min-w-[100px]">Từ loại</th>
                  <th className="py-3 px-4 min-w-[180px]">Nghĩa cơ bản</th>
                  <th className="py-3 px-4 min-w-[160px]">Cách dịch trong SGK</th>
                  <th className="py-3 px-4 min-w-[200px]">Nghĩa trong ngữ cảnh</th>
                  <th className="py-3 px-4 min-w-[280px]">Chú giải và nguồn</th>
                  <th className="py-3 px-3 w-20 text-center">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDCE]/60">
                {filteredWords.map((word) => {
                  const saved = isWordSaved(word.id);
                  const isStdPlaying = isPlaying && activeId === `vocab-table-${word.id}-std`;
                  const isSlowPlaying = isPlaying && activeId === `vocab-table-${word.id}-ipa`;
                  const layers = parseAnnotationLayers(word.notesAndSources || word.literaryAnalysis || '');

                  return (
                    <tr key={word.id} className="hover:bg-[#F7F3EB]/40 transition-colors align-top">
                      {/* 1. STT / Mã */}
                      <td className="py-3 px-3 font-mono font-bold text-[#69705A] text-center">
                        {word.id}
                      </td>

                      {/* 2. Từ/cụm từ – vị trí xuất hiện */}
                      <td className="py-3 px-4 space-y-1">
                        <div className="font-serif text-sm font-bold text-[#302A25]">
                          {word.term}
                        </div>
                        {word.ipa && (
                          <span className="inline-block font-mono text-[11px] text-[#69705A] bg-[#F7F3EB] px-1.5 py-0.5 rounded border border-[#E8DDCE]">
                            {word.ipa}
                          </span>
                        )}
                        <div className="text-[11px] text-[#302A25]/70 italic">
                          {word.location}
                        </div>
                        {/* Audio buttons inline */}
                        <div className="inline-flex items-center space-x-1 pt-0.5">
                          <button
                            onClick={() => handleAudio(word, 1.0, 'std')}
                            className={`p-1 rounded-md text-[11px] flex items-center space-x-1 border transition-colors ${
                              isStdPlaying 
                                ? 'bg-[#69705A] text-white border-[#69705A]' 
                                : 'bg-[#FFFCF7] text-[#69705A] border-[#E8DDCE] hover:bg-[#E8DDCE]'
                            }`}
                            title="Phát âm chuẩn (1.0x)"
                          >
                            {isStdPlaying ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                            <span>1.0x</span>
                          </button>
                          <button
                            onClick={() => handleAudio(word, 0.7, 'ipa')}
                            className={`px-1.5 py-1 rounded-md text-[10px] font-semibold border transition-colors ${
                              isSlowPlaying 
                                ? 'bg-[#A66E53] text-white border-[#A66E53]' 
                                : 'bg-[#FFFCF7] text-[#A66E53] border-[#E8DDCE] hover:bg-[#A66E53] hover:text-white'
                            }`}
                            title="Đọc chậm theo IPA (0.7x)"
                          >
                            0.7x
                          </button>
                          <button
                            onClick={() => handleAskAi(word)}
                            className="px-1.5 py-1 rounded-md text-[10px] font-semibold border border-[#69705A]/30 text-[#69705A] bg-[#FFFCF7] hover:bg-[#69705A]/10 transition-colors flex items-center space-x-0.5 cursor-pointer"
                            title="Hỏi AI về từ này"
                          >
                            <Sparkles className="w-2.5 h-2.5 text-[#69705A]" />
                            <span>AI</span>
                          </button>
                        </div>
                      </td>

                      {/* 3. Từ loại */}
                      <td className="py-3 px-3 text-[#302A25]/80 italic">
                        {word.wordType}
                      </td>

                      {/* 4. Nghĩa cơ bản */}
                      <td className="py-3 px-4 text-[#302A25]/90">
                        {word.basicMeaning}
                      </td>

                      {/* 5. Cách dịch trong SGK */}
                      <td className="py-3 px-4 font-serif italic text-[#302A25] leading-relaxed">
                        "{word.sgkTranslation}"
                      </td>

                      {/* 6. Nghĩa trong ngữ cảnh */}
                      <td className="py-3 px-4 text-[#302A25] font-medium leading-relaxed">
                        {word.contextMeaning}
                      </td>

                      {/* 7. Chú giải và nguồn (Đa tầng phân tách) */}
                      <td className="py-3 px-4 space-y-1.5">
                        {layers.map((layer, lIdx) => {
                          const badgeStyle = {
                            van_hoc: 'bg-[#69705A]/15 text-[#69705A] border-[#69705A]/30',
                            ngon_ngu: 'bg-[#4338CA]/15 text-[#4338CA] border-[#4338CA]/30',
                            lich_su_van_hoa: 'bg-[#A66E53]/15 text-[#A66E53] border-[#A66E53]/30',
                            gia_tri_phan_tich: 'bg-[#D97706]/15 text-[#B45309] border-[#D97706]/30',
                            nguon: 'bg-gray-100 text-gray-700 border-gray-300',
                            khac: 'bg-[#F7F3EB] text-[#302A25] border-[#E8DDCE]'
                          }[layer.type];

                          return (
                            <div key={lIdx} className="text-[11px] leading-relaxed">
                              <span className={`inline-block font-bold text-[9px] uppercase tracking-wider px-1.5 py-0.2 rounded mr-1.5 border ${badgeStyle}`}>
                                {layer.label}
                              </span>
                              <span className="text-[#302A25]/90">
                                {layer.content}
                              </span>
                            </div>
                          );
                        })}
                      </td>

                      {/* 8. Thao tác */}
                      <td className="py-3 px-3 text-center space-y-1">
                        <button
                          onClick={() => toggleSaveWord(word.id, workId)}
                          className={`p-1.5 rounded-md transition-colors ${
                            saved ? 'text-[#A66E53] bg-[#A66E53]/10' : 'text-[#302A25]/40 hover:text-[#302A25]'
                          }`}
                          title={saved ? 'Đã lưu trong Sổ tay' : 'Lưu vào Sổ tay'}
                        >
                          {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                        {word.paragraphId && (
                          <button
                            onClick={() => onJumpToParagraph(word.paragraphId!)}
                            className="block mx-auto text-[#69705A] hover:text-[#302A25] p-1"
                            title="Xem trong bài đọc"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      ) : viewMode === 'grouped' ? (

        /* 2. GROUPED BY SECTIONS VIEW (Organized Nhóm I -> VII) */
        <div className="space-y-8">
          {groups.map((group, groupIdx) => {
            const groupWords = wordsByGroup.get(group.id) || [];
            if (groupWords.length === 0) return null;

            const isCollapsed = collapsedGroups[group.id] ?? false;
            const roman = romanNumerals[groupIdx] || `${group.id}`;

            return (
              <section 
                key={group.id} 
                className="bg-[#FFFCF7] rounded-2xl border-2 border-[#E8DDCE] overflow-hidden shadow-xs"
              >
                {/* Group Header Banner */}
                <div 
                  onClick={() => toggleGroupCollapse(group.id)}
                  className="p-4 sm:p-5 bg-gradient-to-r from-[#F7F3EB] via-[#FFFCF7] to-[#F7F3EB] border-b border-[#E8DDCE] flex items-center justify-between cursor-pointer hover:bg-[#E8DDCE]/20 transition-colors select-none"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#69705A] text-[#FFFCF7] flex items-center justify-center font-bold text-xs shadow-2xs">
                        {roman}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#302A25] tracking-tight">
                        {group.name}
                      </h3>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#69705A]/15 text-[#69705A]">
                        {groupWords.length} mục
                      </span>
                    </div>
                    <p className="text-xs text-[#302A25]/80 pl-9.5">
                      {group.description}
                    </p>
                  </div>

                  <button className="p-2 rounded-lg text-[#302A25]/60 hover:text-[#302A25] transition-colors shrink-0">
                    {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                  </button>
                </div>

                {/* Group Items Container */}
                {!isCollapsed && (
                  <div className="p-4 sm:p-6 space-y-6 divide-y divide-[#E8DDCE]/50">
                    {groupWords.map((word) => (
                      <WordCard
                        key={word.id}
                        word={word}
                        workId={workId}
                        isExpanded={expandedWordIds[word.id] ?? true}
                        onToggleExpand={() => toggleExpand(word.id)}
                        onJumpToParagraph={onJumpToParagraph}
                        onAudio={handleAudio}
                        isPlaying={isPlaying}
                        activeId={activeId}
                        saved={isWordSaved(word.id)}
                        onToggleSave={() => toggleSaveWord(word.id, workId)}
                        onAskAi={handleAskAi}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>

      ) : (

        /* 3. CONTINUOUS FLAT LIST VIEW */
        <div className="space-y-4">
          {filteredWords.map((word) => (
            <div key={word.id} className="bg-[#FFFCF7] rounded-xl border border-[#E8DDCE] p-4 sm:p-5 shadow-xs">
              <WordCard
                word={word}
                workId={workId}
                isExpanded={expandedWordIds[word.id] ?? true}
                onToggleExpand={() => toggleExpand(word.id)}
                onJumpToParagraph={onJumpToParagraph}
                onAudio={handleAudio}
                isPlaying={isPlaying}
                activeId={activeId}
                saved={isWordSaved(word.id)}
                onToggleSave={() => toggleSaveWord(word.id, workId)}
                onAskAi={handleAskAi}
              />
            </div>
          ))}
        </div>

      )}

    </div>
  );
};

/* Individual Word Card Subcomponent */
interface WordCardProps {
  word: WordItem;
  workId: WorkId;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onJumpToParagraph: (paragraphId: string) => void;
  onAudio: (word: WordItem, rate?: number, type?: 'std' | 'ipa') => void;
  isPlaying: boolean;
  activeId: string | null;
  saved: boolean;
  onToggleSave: () => void;
  onAskAi: (word: WordItem) => void;
}

const WordCard: React.FC<WordCardProps> = ({
  word,
  workId,
  isExpanded,
  onToggleExpand,
  onJumpToParagraph,
  onAudio,
  isPlaying,
  activeId,
  saved,
  onToggleSave,
  onAskAi
}) => {
  const isStdPlaying = isPlaying && activeId === `vocab-table-${word.id}-std`;
  const isSlowPlaying = isPlaying && activeId === `vocab-table-${word.id}-ipa`;
  const layers = parseAnnotationLayers(word.notesAndSources || word.literaryAnalysis || '');

  return (
    <div className="pt-5 first:pt-0 space-y-3.5">
      {/* Header Row: ID, Term, IPA, Badges & Audio Controls */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        
        {/* Left Column: Term, IPA, Location & Word Type */}
        <div className="space-y-2 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#69705A] bg-[#F7F3EB] px-2 py-0.5 rounded border border-[#E8DDCE]">
              {word.id}
            </span>
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#302A25] tracking-tight">
              {word.term}
            </h4>

            {/* Prominent IPA Badge */}
            {word.ipa && (
              <div className="inline-flex items-center space-x-1">
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#69705A] px-2.5 py-0.5 rounded-md bg-[#F7F3EB] border border-[#E8DDCE]">
                  {word.ipa}
                </span>
                <span className="text-[10px] text-[#302A25]/50 uppercase font-mono">IPA</span>
              </div>
            )}

            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
              word.isSupplementaryTerm 
                ? 'bg-purple-100 text-purple-800' 
                : 'bg-[#69705A]/15 text-[#69705A]'
            }`}>
              {word.isSupplementaryTerm ? 'Thuật ngữ phân tích' : 'Mục từ nguyên tác'}
            </span>

            <span className="text-xs text-[#302A25]/70 italic font-medium">
              {word.wordType}
            </span>

            <span className="text-[11px] text-[#302A25]/60">
              • Vị trí: <span className="font-medium text-[#302A25]/80">{word.location}</span>
            </span>
          </div>

          {/* 3 Core Meaning Columns: Nghĩa cơ bản, Cách dịch trong SGK, Nghĩa trong ngữ cảnh */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3 rounded-lg bg-[#FFFCF7] border border-[#E8DDCE] text-xs space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#302A25]/70 block">
                Nghĩa cơ bản:
              </span>
              <p className="text-[#302A25] leading-snug">
                {word.basicMeaning}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#E8DDCE]/30 border border-[#E8DDCE] text-xs space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#69705A] block">
                Cách dịch trong SGK:
              </span>
              <p className="font-serif italic text-[#302A25] leading-snug">
                "{word.sgkTranslation}"
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#F7F3EB] border border-[#E8DDCE] text-xs space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#A66E53] block">
                Nghĩa trong ngữ cảnh:
              </span>
              <p className="font-medium text-[#302A25] leading-snug">
                {word.contextMeaning}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Audio Playback (Standard & Slow IPA), Save & Expand */}
        <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-[#E8DDCE]/50 shrink-0">
          
          {/* Dual Audio Buttons */}
          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => onAudio(word, 1.0, 'std')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1 shadow-2xs ${
                isStdPlaying
                  ? 'bg-[#69705A] text-[#FFFCF7] ring-2 ring-[#69705A]/30'
                  : 'bg-[#F7F3EB] text-[#302A25] hover:bg-[#E8DDCE] border border-[#E8DDCE]'
              }`}
              title="Phát âm chuẩn (1.0x)"
            >
              {isStdPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#69705A]" />}
              <span>1.0x</span>
            </button>

            <button
              onClick={() => onAudio(word, 0.7, 'ipa')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1 shadow-2xs ${
                isSlowPlaying
                  ? 'bg-[#A66E53] text-[#FFFCF7] ring-2 ring-[#A66E53]/30'
                  : 'bg-[#F7F3EB] text-[#A66E53] hover:bg-[#A66E53] hover:text-[#FFFCF7] border border-[#E8DDCE]'
              }`}
              title="Đọc chậm từng âm theo phiên âm IPA (0.7x)"
            >
              {isSlowPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#A66E53]" />}
              <span>IPA (0.7x)</span>
            </button>

            {/* Save to Notebook Button */}
            <button
              onClick={onToggleSave}
              className={`p-1.5 rounded-lg border transition-colors ${
                saved
                  ? 'bg-[#A66E53] text-[#FFFCF7] border-[#A66E53]'
                  : 'bg-[#FFFCF7] text-[#302A25]/70 border-[#E8DDCE] hover:bg-[#E8DDCE]'
              }`}
              title={saved ? 'Đã lưu trong Sổ tay' : 'Lưu vào Sổ tay'}
            >
              {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>
          </div>

          {/* Jump to Text paragraph if linked */}
          {word.paragraphId && (
            <button
              onClick={() => onJumpToParagraph(word.paragraphId!)}
              className="text-xs text-[#69705A] hover:underline flex items-center space-x-1 font-medium mt-1"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Xem trong bài đọc</span>
            </button>
          )}

          {/* Ask AI button */}
          <button
            onClick={() => onAskAi(word)}
            className="text-xs text-[#69705A] hover:bg-[#69705A]/10 px-2 py-1 rounded-md border border-[#69705A]/30 flex items-center space-x-1 font-semibold transition-colors cursor-pointer mt-1"
            title="Hỏi AI phân tích từ này"
          >
            <Sparkles className="w-3 h-3 text-[#69705A]" />
            <span>Hỏi AI về từ này</span>
          </button>

        </div>

      </div>

      {/* CHÚ GIẢI VÀ NGUỒN: Hiển thị các tầng phân tích theo đúng file tư liệu */}
      <div className="pt-2">
        <button
          onClick={onToggleExpand}
          className="text-xs font-semibold text-[#69705A] hover:text-[#302A25] flex items-center space-x-1 transition-colors"
        >
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          <span>{isExpanded ? 'Thu gọn phần Chú giải và Nguồn' : 'Xem chi tiết Chú giải và Nguồn theo các tầng phân tích'}</span>
        </button>

        {isExpanded && (
          <div className="mt-2.5 p-4 rounded-xl bg-[#F7F3EB]/70 border border-[#E8DDCE] space-y-2.5 text-xs animate-in fade-in duration-150">
            <span className="font-bold text-[#302A25] flex items-center space-x-1.5 uppercase text-[10px] tracking-wider">
              <Sparkles className="w-3 h-3 text-[#A66E53]" />
              <span>Chú giải và nguồn (Phân tách các phương diện học thuật):</span>
            </span>

            <div className="space-y-2">
              {layers.length === 0 ? (
                <p className="text-[#302A25]/80 bg-[#FFFCF7] p-2.5 rounded-lg border border-[#E8DDCE]">
                  {word.notesAndSources || word.literaryAnalysis || 'Chưa có chú giải bổ sung.'}
                </p>
              ) : (
                layers.map((layer, idx) => {
                  const styleMap = {
                    van_hoc: {
                      badge: 'bg-[#69705A] text-white',
                      bg: 'bg-[#69705A]/10 border-[#69705A]/30',
                      text: 'text-[#302A25]'
                    },
                    ngon_ngu: {
                      badge: 'bg-[#4338CA] text-white',
                      bg: 'bg-[#4338CA]/10 border-[#4338CA]/30',
                      text: 'text-[#302A25]'
                    },
                    lich_su_van_hoa: {
                      badge: 'bg-[#A66E53] text-white',
                      bg: 'bg-[#A66E53]/10 border-[#A66E53]/30',
                      text: 'text-[#302A25]'
                    },
                    gia_tri_phan_tich: {
                      badge: 'bg-[#D97706] text-white',
                      bg: 'bg-[#D97706]/10 border-[#D97706]/30',
                      text: 'text-[#302A25]'
                    },
                    nguon: {
                      badge: 'bg-[#4B5563] text-white',
                      bg: 'bg-[#FFFCF7] border-[#E8DDCE]',
                      text: 'text-[#302A25]/80 italic'
                    },
                    khac: {
                      badge: 'bg-[#302A25]/80 text-white',
                      bg: 'bg-[#FFFCF7] border-[#E8DDCE]',
                      text: 'text-[#302A25]'
                    }
                  }[layer.type];

                  return (
                    <div key={idx} className={`p-2.5 rounded-lg border ${styleMap.bg} space-y-1`}>
                      <span className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${styleMap.badge}`}>
                        {layer.label}
                      </span>
                      <p className={`text-xs leading-relaxed ${styleMap.text}`}>
                        {layer.content}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
