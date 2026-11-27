import re
import json

with open('tmp/hamlet_raw_234.txt', 'r', encoding='utf-8') as f:
    text = f.read()

lines = text.split('\n')
cur_group = 1
i = 0
stt_regex = re.compile(r'^\s*(\d+)\s*$')
items = []

while i < len(lines):
    line = lines[i].strip()
    gm = re.match(r'^Nhóm\s+(\d+)', line)
    if gm:
        cur_group = int(gm.group(1))
        i += 1
        continue
        
    sm = stt_regex.match(line)
    if sm and 1 <= int(sm.group(1)) <= 234:
        stt = int(sm.group(1))
        i += 1
        tokens = []
        curr_token = []
        
        while i < len(lines):
            l = lines[i]
            stripped = l.strip()
            if re.match(r'^Nhóm\s+(\d+)', stripped):
                break
            if stt_regex.match(stripped) and int(stt_regex.match(stripped).group(1)) == stt + 1:
                break
            if l.startswith('\t'):
                if curr_token:
                    tokens.append('\n'.join(curr_token).strip())
                    curr_token = []
                curr_token.append(l[1:].strip('\r'))
            else:
                curr_token.append(l.strip('\r'))
            i += 1
            
        if curr_token:
            tokens.append('\n'.join(curr_token).strip())
            
        tokens = [t for t in tokens if t]
        
        term_raw = tokens[0]
        term_lines = [tl.strip() for tl in term_raw.split('\n') if tl.strip()]
        term = term_lines[0]
        speaker = term_lines[1] if len(term_lines) > 1 else ""
        source = term_lines[2] if len(term_lines) > 2 else ""
        
        # In location:
        if speaker and source:
            location = f"{speaker} ({source})"
        elif speaker:
            location = speaker
        elif source:
            location = source
        else:
            location = "Act III, Scene 1"
            
        word_type = tokens[1]
        basic_meaning = tokens[2]
        context_meaning = tokens[3]
        sgk_translation = tokens[4]
        notes_and_sources = tokens[5]
        
        # Check line number in source for paragraph mapping
        line_num = None
        line_m = re.search(r'dòng\s*(\d+)', source)
        if line_m:
            line_num = int(line_m.group(1))
            
        para_id = None
        if line_num:
            if line_num <= 26:
                para_id = 'H-P01'
            elif line_num <= 48:
                para_id = 'H-P02'
            elif line_num <= 68:
                para_id = 'H-P03'
            elif line_num <= 89:
                para_id = 'H-P04'
            elif line_num <= 99:
                para_id = 'H-P05'
            elif line_num <= 104:
                para_id = 'H-P06'
            elif line_num <= 111:
                para_id = 'H-P07'
            elif line_num <= 117:
                para_id = 'H-P08'
            elif line_num <= 123:
                para_id = 'H-P09'
            elif line_num <= 125:
                para_id = 'H-P10'
            elif line_num <= 144:
                para_id = 'H-P11'
            elif line_num <= 172:
                para_id = 'H-P12'
            else:
                para_id = 'H-P13'
                
        is_supp = (cur_group == 1) or ('thuật ngữ bổ trợ' in location.lower())
        
        items.append({
            'stt': stt,
            'id': f"HAM-{stt}",
            'term': term,
            'speaker': speaker,
            'source': source,
            'location': location,
            'wordType': word_type,
            'basicMeaning': basic_meaning,
            'contextMeaning': context_meaning,
            'sgkTranslation': sgk_translation,
            'notesAndSources': notes_and_sources,
            'literaryAnalysis': notes_and_sources,
            'groupId': cur_group,
            'isSupplementaryTerm': is_supp,
            'paragraphId': para_id,
            'lineNum': line_num
        })
        continue
    i += 1

print(f"Total processed: {len(items)}")

# Check items without paragraphId
missing_para = [it for it in items if not it['paragraphId'] and not it['isSupplementaryTerm']]
print(f"Items missing paragraphId (non-supplementary): {len(missing_para)}")
for m in missing_para:
    print(f"STT {m['stt']}: {m['term']} - {m['location']}")

with open('tmp/hamlet_234_parsed.json', 'w', encoding='utf-8') as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print("Saved to tmp/hamlet_234_parsed.json")
