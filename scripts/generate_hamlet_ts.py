import json

with open('tmp/hamlet_234_parsed.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

cleaned_items = []
for it in items:
    cleaned = {
        'id': it['id'],
        'term': it['term'],
        'ipa': it.get('ipa', ''),
        'location': it['location'],
        'wordType': it['wordType'],
        'basicMeaning': it['basicMeaning'],
        'contextMeaning': it['contextMeaning'],
        'sgkTranslation': it['sgkTranslation'],
        'notesAndSources': it['notesAndSources'],
        'literaryAnalysis': it['literaryAnalysis'],
        'groupId': it['groupId'],
        'isSupplementaryTerm': it['isSupplementaryTerm'],
    }
    if it.get('paragraphId'):
        cleaned['paragraphId'] = it['paragraphId']
    if it.get('source'):
        cleaned['source'] = it['source']
    cleaned_items.append(cleaned)

ts_words_code = """import { WordItem } from '../types';

export const HAMLET_WORDS: WordItem[] = """

ts_words_code += json.dumps(cleaned_items, ensure_ascii=False, indent=2) + ";\n"

with open('src/data/hamletWords.ts', 'w', encoding='utf-8') as f:
    f.write(ts_words_code)

print("Regenerated src/data/hamletWords.ts cleanly without extra keys")
