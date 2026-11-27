export interface ParsedAnnotation {
  type: 'van_hoc' | 'ngon_ngu' | 'lich_su_van_hoa' | 'gia_tri_phan_tich' | 'nguon' | 'khac';
  label: string;
  content: string;
}

export const parseAnnotationLayers = (rawText?: string): ParsedAnnotation[] => {
  if (!rawText || !rawText.trim()) return [];

  const text = rawText.trim();
  // Regex to detect standard section prefixes in "Chú giải và nguồn"
  const prefixRegex = /(?:^|\n)(?:(Văn học|Ngôn ngữ|Lịch sử – văn hóa|Lịch sử - văn hóa|Lịch sử|Giá trị phân tích|Lưu ý|Nguồn)\s*:\s*|(Cambridge)\s*[–:]\s*|(https:\/\/dictionary\.cambridge\.org\/\S+))/g;
  
  const matches: { index: number; label: string; prefixLength: number; rawUrl?: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = prefixRegex.exec(text)) !== null) {
    const fullMatch = m[0];
    const hasLeadingNewline = fullMatch.startsWith('\n');
    const startIndex = m.index + (hasLeadingNewline ? 1 : 0);
    const label = m[1] || (m[2] ? 'Cambridge' : 'Cambridge');
    const rawUrl = m[3];
    matches.push({
      index: startIndex,
      label,
      prefixLength: rawUrl ? 0 : fullMatch.length - (hasLeadingNewline ? 1 : 0),
      rawUrl
    });
  }

  if (matches.length === 0) {
    return [{
      type: 'khac',
      label: 'Chú giải',
      content: text
    }];
  }

  const layers: ParsedAnnotation[] = [];

  // If there's text before the first prefix
  if (matches[0].index > 0) {
    const lead = text.substring(0, matches[0].index).trim();
    if (lead) {
      layers.push({
        type: 'khac',
        label: 'Chú giải bổ sung',
        content: lead
      });
    }
  }

  for (let i = 0; i < matches.length; i++) {
    const current = matches[i];
    const contentStart = current.index + current.prefixLength;
    const nextIndex = i + 1 < matches.length ? matches[i + 1].index : text.length;
    const content = text.substring(contentStart, nextIndex).trim();

    let type: ParsedAnnotation['type'] = 'khac';
    const norm = current.label.toLowerCase();
    if (norm.includes('văn học')) type = 'van_hoc';
    else if (norm.includes('ngôn ngữ')) type = 'ngon_ngu';
    else if (norm.includes('lịch sử')) type = 'lich_su_van_hoa';
    else if (norm.includes('giá trị')) type = 'gia_tri_phan_tich';
    else if (norm.includes('nguồn') || norm.includes('cambridge')) type = 'nguon';

    layers.push({
      type,
      label: current.label,
      content
    });
  }

  return layers;
};
