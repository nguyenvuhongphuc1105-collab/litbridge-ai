const fs = require('fs');

const dreamParsed = JSON.parse(fs.readFileSync('/tmp/dream_parsed.json', 'utf8'));
const hamletParsed = JSON.parse(fs.readFileSync('/tmp/hamlet_parsed.json', 'utf8'));

// Read existing dreamData and hamletData to preserve OVERVIEW, PARAGRAPHS, MINDMAP, QUIZ, REFLECTIONS
const oldDream = fs.readFileSync('src/data/dreamData.ts', 'utf8');
const oldHamlet = fs.readFileSync('src/data/hamletData.ts', 'utf8');

// Extract IPA map from existing data
const extractIpas = (content) => {
  const map = {};
  const regex = /id:\s*['"]([^'"]+)['"][\s\S]*?ipa:\s*['"]([^'"]+)['"]/g;
  let m;
  while ((m = regex.exec(content)) !== null) {
    map[m[1]] = m[2];
  }
  return map;
};

const dreamIpas = extractIpas(oldDream);
const hamletIpas = extractIpas(oldHamlet);

// Extract paragraph links from existing data
const extractParas = (content) => {
  const map = {};
  const regex = /id:\s*['"]([^'"]+)['"][\s\S]*?paragraphId:\s*['"]([^'"]+)['"]/g;
  let m;
  while ((m = regex.exec(content)) !== null) {
    map[m[1]] = m[2];
  }
  return map;
};

const dreamParas = extractParas(oldDream);
const hamletParas = extractParas(oldHamlet);

// Build DREAM_WORDS array
const dreamWords = dreamParsed.map((item, idx) => {
  const id = `D-${String(item.stt).padStart(2, '0')}`;
  const ipa = dreamIpas[id] || '';
  const paraId = dreamParas[id] || undefined;
  const isSupp = item.location.toLowerCase().includes('bổ trợ') || item.stt <= 8;

  return {
    id,
    term: item.term,
    ipa: ipa,
    location: item.location,
    wordType: item.wordType,
    basicMeaning: item.basicMeaning,
    contextMeaning: item.contextMeaning,
    sgkTranslation: item.sgkTranslation,
    notesAndSources: item.notesAndSources,
    literaryAnalysis: item.notesAndSources,
    groupId: item.groupId,
    isSupplementaryTerm: isSupp,
    paragraphId: paraId
  };
});

// Build HAMLET_WORDS array
const hamletWords = hamletParsed.map((item, idx) => {
  const oldId = `H-${String(item.stt).padStart(2, '0')}`;
  const hamId = `HAM-${item.stt}`;
  const ipa = hamletIpas[oldId] || hamletIpas[hamId] || '';
  const paraId = hamletParas[oldId] || undefined;
  const isSupp = item.location.toLowerCase().includes('bổ trợ') || item.location.toLowerCase().includes('thể loại') || item.stt <= 24;

  return {
    id: hamId,
    term: item.term,
    ipa: ipa,
    location: item.location,
    wordType: item.wordType,
    basicMeaning: item.basicMeaning,
    contextMeaning: item.contextMeaning,
    sgkTranslation: item.sgkTranslation,
    notesAndSources: item.notesAndSources,
    literaryAnalysis: item.notesAndSources,
    groupId: item.groupId,
    isSupplementaryTerm: isSupp,
    paragraphId: paraId
  };
});

console.log('Dream words built:', dreamWords.length);
console.log('Hamlet words built:', hamletWords.length);

// Generate new dreamData.ts
// Replace DREAM_WORDS section in oldDream
const dreamWordsStr = 'export const DREAM_WORDS: WordItem[] = ' + JSON.stringify(dreamWords, null, 2) + ';\n';
const newDream = oldDream.replace(/export const DREAM_WORDS: WordItem\[\] = [\s\S]*?;\n\nexport const DREAM_MINDMAP/m, dreamWordsStr + '\nexport const DREAM_MINDMAP');
fs.writeFileSync('src/data/dreamData.ts', newDream);

// Generate new hamletData.ts
// In hamlet text paragraphs and quiz, update H-01 -> HAM-1 references if needed or alias
const hamletWordsStr = 'export const HAMLET_WORDS: WordItem[] = ' + JSON.stringify(hamletWords, null, 2) + ';\n';
let newHamlet = oldHamlet.replace(/export const HAMLET_WORDS: WordItem\[\] = [\s\S]*?;\n\nexport const HAMLET_MINDMAP/m, hamletWordsStr + '\nexport const HAMLET_MINDMAP');

// Also update paragraph wordIds in Hamlet: 'H-01' -> 'HAM-1', 'H-10' -> 'HAM-10'
for (let i = 1; i <= 80; i++) {
  const oldH = `'H-${String(i).padStart(2, '0')}'`;
  const newH = `'HAM-${i}'`;
  newHamlet = newHamlet.split(oldH).join(newH);
}

fs.writeFileSync('src/data/hamletData.ts', newHamlet);
console.log('Updated dreamData.ts and hamletData.ts successfully!');
