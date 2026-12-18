"""Turn a LITBRIDGE vocabulary .docx (and optionally a bilingual text .docx) into a TypeScript data file.

Usage:
  python -I scripts/import_docx_work.py --const AI --prefix AI --vocab "docs/Từ vựng trí tuệ nhân tạo.docx" \
      [--text "docs/Trí thông minh nhân tạo.docx"] --out src/data/aiData.ts

Vocabulary docs: paragraphs "Nhóm N. <tên nhóm>" followed by a table per group. Two table layouts are supported:
  5 columns: STT | Từ/cụm từ | Từ loại và nghĩa cơ bản | Vị trí | Nghĩa trong ngữ cảnh · đối chiếu bản Việt và chú giải
  7 columns: STT | Từ/cụm từ – vị trí | Từ loại | Nghĩa cơ bản | Nghĩa trong ngữ cảnh | Đối chiếu bản Việt | Chú giải
Paragraphs after "Văn bản đối chiếu" are read as sources ("label · url").
Text docs: one table whose rows are [Vietnamese, English].
"""
import argparse
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

# Obvious scanning errors in the bilingual text, fixed so the text reads correctly and terms can be highlighted.
# Each one is confirmed by the vocabulary table (e.g. AI-30 'AT là lỗi nhập liệu', AI-50 'bin là lỗi nhập liệu').
# "dây đợ" is NOT a typo: AI-44 records it as the textbook's wording.
TEXT_FIXES_EN = [(re.compile(r'\bAl\b'), 'AI'), ("'Narrow AI)", "'Narrow AI')")]
TEXT_FIXES_VI = [
    ('"AT hẹp"', '"AI hẹp"'), ('dạy Các chuỗi', 'dạy các chuỗi'), ('trí thông mình', 'trí thông minh'),
    ('các ĩ thuật', 'các kĩ thuật'), ('hóá học', 'hoá học'), ('Hi vong', 'Hi vọng'),
    ('rất nhiều bin.', 'rất nhiều pin.'), ('Wikipedia(\')', 'Wikipedia'),
]


def para_text(p):
    out = []
    for node in p.iter():
        if node.tag == W + 't' and node.text:
            out.append(node.text)
        elif node.tag == W + 'tab':
            out.append(' ')
        elif node.tag in (W + 'br', W + 'cr'):
            out.append('\n')
    return ''.join(out)


def cell_lines(tc):
    """Non-empty lines of a table cell (paragraphs and line breaks both split)."""
    lines = []
    for p in tc.findall(W + 'p'):
        lines.extend(line.strip() for line in para_text(p).split('\n'))
    return [line for line in lines if line]


def body_items(path):
    with zipfile.ZipFile(path) as z:
        body = ET.fromstring(z.read('word/document.xml')).find(W + 'body')
    for el in body:
        if el.tag == W + 'p':
            text = para_text(el).strip()
            if text:
                yield 'p', text
        elif el.tag == W + 'tbl':
            yield 'tbl', [[cell_lines(tc) for tc in tr.findall(W + 'tc')] for tr in el.findall(W + 'tr')]


def clean(text):
    return re.sub(r'\s+', ' ', text).strip()


def parse_vocab(path, prefix):
    groups, words, sources = [], [], []
    group_id, group_name, in_sources = None, None, False
    for kind, item in body_items(path):
        if kind == 'p':
            m = re.match(r'^Nhóm\s+(\d+)\.\s*(.+)$', item)
            if m:
                group_id, group_name = int(m.group(1)), clean(m.group(2))
                groups.append({'id': group_id, 'name': group_name, 'items': []})
            elif item == 'Văn bản đối chiếu':
                in_sources = True
            elif in_sources:
                label, _, url = item.partition(' · http')
                sources.append({'label': clean(label), **({'url': 'http' + url.strip()} if url else {})})
            continue
        if group_id is None:
            continue  # tables before the first group (e.g. the poem itself) are not vocabulary
        header, *rows = item
        layout = len(header)
        if layout not in (5, 7):
            raise SystemExit(f'{path}: unexpected {layout}-column table in group {group_id}')
        for cells in rows:
            stt = int(cells[0][0])
            if layout == 5:
                term = clean(' '.join(cells[1]))
                type_and_meaning = cells[2]
                word_type = type_and_meaning[0]
                basic = '; '.join(type_and_meaning[1:])
                location = clean(' '.join(cells[3]))
                context = clean(' '.join(cells[4])).lstrip('—').strip()
                sgk, notes = '—', ''
            else:
                term = cells[1][0]
                location = clean(' '.join(cells[1][1:]))
                word_type = clean(' '.join(cells[2]))
                basic = clean(' '.join(cells[3]))
                context = clean(' '.join(cells[4]))
                sgk = clean(' '.join(cells[5])) or '—'
                notes = clean(' '.join(cells[6]))
            word = {
                'id': f'{prefix}-{stt}',
                'term': term,
                'location': location,
                'wordType': word_type,
                'basicMeaning': basic,
                'contextMeaning': context,
                'sgkTranslation': sgk,
                'literaryAnalysis': notes,
                'groupId': group_id,
            }
            if notes:
                word['notesAndSources'] = notes
            if location.startswith('Bổ trợ'):
                word['isSupplementaryTerm'] = True
            words.append(word)
            groups[-1]['items'].append(stt)
    numbers = [int(w['id'].split('-')[-1]) for w in words]
    if numbers != list(range(1, len(numbers) + 1)):
        raise SystemExit(f'{path}: entry numbers are not 1..{len(numbers)} in order')
    word_groups = []
    for g in groups:
        first, last = g['items'][0], g['items'][-1]
        word_groups.append({
            'id': g['id'],
            'name': f"Nhóm {ROMAN[g['id']]}: {g['name']} ({len(g['items'])} mục: {first} – {last})",
            'description': '',
        })
    return word_groups, words, sources


# Einstein, "Cộng đồng và cá thể": copy errors listed in the teachers' review (LitBridge_Phan_hoi_ra_soat_va_bo_sung).
# "Tùỳ" is the same kind of slip and is fixed too. The text still has to be checked against the printed book.
TEXT_FIXES_CDCN_EN = [('others have grow,', 'others have grown,'), ('wuuld', 'would'), ('independence of spent', 'independence of spirit'), ('and be billed', 'and be killed')]
TEXT_FIXES_CDCN_VI = [('không hắn', 'không hẳn'), ('thỏả', 'thoả'), ('Tùỳ', 'Tuỳ')]


def apply_fixes(text, fixes):
    for old, new in fixes:
        text = old.sub(new, text) if hasattr(old, 'sub') else text.replace(old, new)
    return text


def is_header(row):
    first = clean(' '.join(row[0])).lower()
    return first.startswith(('english', 'tiếng anh', 'tiếng việt', 'tiếng việt'))


def parse_text(path, prefix, words, poem=False, order=None, merge_dialogue=False):
    tables = [item for kind, item in body_items(path) if kind == 'tbl']
    if not tables:
        raise SystemExit(f'{path}: no table found')
    if poem:
        tables = tables[:1]  # the poem is the first table; the rest are vocabulary
    order = order or ('en-vi' if poem else 'vi-en')
    rows = [r for t in tables for r in t if len(r) >= 2 and not is_header(r)]
    en_fix, vi_fix = [], []
    if prefix == 'AI':
        en_fix, vi_fix = TEXT_FIXES_EN, TEXT_FIXES_VI
    elif prefix == 'CDCN':
        en_fix, vi_fix = TEXT_FIXES_CDCN_EN, TEXT_FIXES_CDCN_VI
    pairs = []
    for row in rows:
        en_lines, vi_lines = (row[0], row[1]) if order == 'en-vi' else (row[1], row[0])
        if poem:
            join = lambda ls: '\n'.join(clean(x) for x in ls)
        else:
            join = lambda ls: clean(' '.join(ls))
        pairs.append((join(en_lines), join(vi_lines)))
    if merge_dialogue:
        grouped = []
        for en, vi in pairs:
            if grouped and en[:1] in '“"':
                grouped[-1] = (grouped[-1][0] + '\n' + en, grouped[-1][1] + '\n' + vi)
            else:
                grouped.append((en, vi))
        pairs = grouped
    paragraphs = []
    for n, (en, vi) in enumerate(pairs, 1):
        paragraphs.append({
            'id': f'{prefix}-P{n:02d}',
            'enText': apply_fixes(en, [] if poem else en_fix),
            'viText': apply_fixes(vi, [] if poem else vi_fix),
            'hasTranslation': True,
            'wordIds': [],
        })
    # Link each text word to the paragraphs where it appears verbatim (same rule the reader uses to highlight).
    for word in words:
        if word.get('isSupplementaryTerm'):
            continue
        variants = [v.strip() for v in word['term'].split(' / ') if v.strip()]
        pattern = re.compile(r'\b(' + '|'.join(re.escape(v).replace("'", "['’‘]") for v in variants) + r')\b', re.I)
        for para in paragraphs:
            if pattern.search(para['enText'].replace('’', "'").replace('‘', "'")):
                para['wordIds'].append(word['id'])
                word.setdefault('paragraphId', para['id'])
    return paragraphs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--const', required=True, help='constant prefix, e.g. AI -> AI_WORDS')
    ap.add_argument('--prefix', required=True, help='id prefix, e.g. AI -> AI-1, AI-P01')
    ap.add_argument('--vocab')
    ap.add_argument('--text-order', choices=['en-vi', 'vi-en'])
    ap.add_argument('--merge-dialogue', action='store_true', help='fold quoted dialogue rows into the paragraph before them')
    ap.add_argument('--text')
    ap.add_argument('--poem', action='store_true', help='--text is a poem table: header row, then English | Vietnamese')
    ap.add_argument('--out', required=True)
    args = ap.parse_args()

    groups, words, sources = parse_vocab(args.vocab, args.prefix) if args.vocab else ([], [], [])
    paragraphs = parse_text(args.text, args.prefix, words, args.poem, args.text_order, args.merge_dialogue) if args.text else []

    dump = lambda value: json.dumps(value, ensure_ascii=False, indent=2)
    c = args.const
    ts = (
        "// Generated by scripts/import_docx_work.py from the work's .docx files. Re-run the script instead of editing by hand.\n"
        "import { TextParagraph, WordGroup, WordItem, WorkSource } from '../types';\n\n"
        f"export const {c}_GROUPS: WordGroup[] = {dump(groups)};\n\n"
        f"export const {c}_PARAGRAPHS: TextParagraph[] = {dump(paragraphs)};\n\n"
        f"export const {c}_SOURCES: WorkSource[] = {dump(sources)};\n\n"
        f"export const {c}_WORDS: WordItem[] = {dump(words)};\n"
    )
    with open(args.out, 'w', encoding='utf-8', newline='\n') as f:
        f.write(ts)
    linked = sum(1 for w in words if 'paragraphId' in w)
    sys.stdout.reconfigure(encoding='utf-8')
    print(f'{args.out}: {len(words)} words in {len(groups)} groups, {len(paragraphs)} paragraphs, '
          f'{len(sources)} sources, {linked} words linked to the text')


if __name__ == '__main__':
    main()
